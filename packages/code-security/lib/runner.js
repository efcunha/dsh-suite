/**
 * Camada de execução de subprocessos: roda o git diff pelo serviço oficial de
 * subprocess do DSH.
 *
 * @module dsh-code-security/runner
 */
const COLLECT_BYTES = 8 * 1024 * 1024;
export function createSubprocessRunner(spawn, graceMs, defaultTimeoutMs) {
    return {
        async run(argv, options) {
            const timeoutMs = options?.timeoutMs ?? defaultTimeoutMs;
            const controller = new AbortController();
            const signal = options?.signal ? AbortSignal.any([options.signal, controller.signal]) : controller.signal;
            signal.throwIfAborted();
            const timer = setTimeout(() => controller.abort(new Error('scanner subprocess timed out')), timeoutMs);
            try {
                const handle = spawn({
                    argv,
                    cwd: options?.cwd ?? process.cwd(),
                    stdio: { stdin: 'ignore', stdout: { maxBytes: COLLECT_BYTES }, stderr: { maxBytes: COLLECT_BYTES } },
                    graceMs,
                    signal,
                    ...(options?.env ? { env: options.env } : {}),
                });
                const outcome = await handle.done;
                signal.throwIfAborted();
                const stdout = handle.collected.stdout?.readFrom(0), stderr = handle.collected.stderr?.readFrom(0);
                if (stdout?.lossy || stderr?.lossy)
                    throw new Error('scanner subprocess output exceeded 8 MiB; this check is incomplete');
                return {
                    exitCode: outcome.exitCode,
                    signal: outcome.signal,
                    stdout: stdout?.text ?? '',
                    stderr: stderr?.text ?? '',
                };
            }
            finally {
                clearTimeout(timer);
            }
        },
    };
}
