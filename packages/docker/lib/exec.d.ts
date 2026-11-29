/**
 * Camada de execução de processo: empacota o serviço subprocess oficial do DSH em um ProcessRunner no estilo Promise (igual ao dsh-ffmpeg).
 * argv é sempre um array, sem interpretação de shell.
 *
 * @module dsh-docker/exec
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
        signal?: AbortSignal;
        cwd?: string;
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
    }): SubprocessHandleLike;
}
/** Constrói um ProcessRunner com o serviço subprocess do DSH. */
export declare function createSubprocessRunner(spawn: SubprocessSpawnLike, graceMs: number, defaultTimeoutMs: number): ProcessRunner;
