/**
 * Camada de execução de subprocessos: roda o git diff pelo serviço oficial de
 * subprocess do DSH.
 *
 * @module dsh-code-security/runner
 */
export interface RunResult {
    exitCode: number | null;
    signal: string | null;
    stdout: string;
    stderr: string;
}
export interface ProcessRunner {
    run(argv: readonly string[], options?: {
        timeoutMs?: number;
        cwd?: string;
        signal?: AbortSignal;
        env?: Record<string, string>;
    }): Promise<RunResult>;
}
export interface SubprocessHandleLike {
    done: Promise<{
        exitCode: number | null;
        signal: string | null;
    }>;
    collected: {
        stdout?: {
            readFrom(offset: number): {
                text: string;
                lossy?: boolean;
            };
        };
        stderr?: {
            readFrom(offset: number): {
                text: string;
                lossy?: boolean;
            };
        };
    };
    terminate(): void;
}
export interface SubprocessSpawnLike {
    (spec: {
        argv: readonly string[];
        cwd: string;
        stdio: {
            stdin: 'ignore';
            stdout: {
                maxBytes: number;
            };
            stderr: {
                maxBytes: number;
            };
        };
        graceMs: number;
        signal?: AbortSignal;
        env?: Record<string, string>;
    }): SubprocessHandleLike;
}
export declare function createSubprocessRunner(spawn: SubprocessSpawnLike, graceMs: number, defaultTimeoutMs: number): ProcessRunner;
