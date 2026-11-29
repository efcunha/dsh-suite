/**
 * Dependências compartilhadas por todos os módulos de operação do dsh-redis.
 *
 * @module dsh-redis/operations/context
 */
import type { Codec } from '../codec/index.js';
import type { RedisClient } from '../connection/factory.js';
import type { ConnectionPool } from '../connection/pool.js';
import type { SubmitOptions, TaskExecutor } from '../executor/task-executor.js';
/** Dependências passadas a cada módulo de operação. */
export interface OpsContext {
    pool: ConnectionPool;
    codec: Codec;
    executor: TaskExecutor;
}
/**
 * Executa um comando Redis sob o controle de admissão do executor, tomando e devolvendo uma
 * conexão do pool. `retryable` só deve ser marcado para comandos idempotentes.
 *
 * O AbortSignal do executor (disparado no timeout) é ligado à alça: no abort a conexão é
 * destruída à força, para que o comando em voo rejeite e a conexão (possivelmente travada) nunca
 * volte ao pool. Sem isso, um comando estourado contra um Redis inalcançável vazaria a conexão e
 * acabaria esgotando o pool.
 */
export declare function run<T>(ctx: OpsContext, cmd: (client: RedisClient) => Promise<T>, opts?: SubmitOptions): Promise<T>;
/** Como {@link run}, mas toma uma conexão dedicada (tráfego bloqueante ou pub/sub). */
export declare function runDedicated<T>(ctx: OpsContext, kind: 'blocking' | 'pubsub', cmd: (client: RedisClient) => Promise<T>, opts?: SubmitOptions): Promise<T>;
/** Codifica uma chave de saída (aplica o prefixo de namespace). */
export declare function ek(ctx: OpsContext, key: string): string;
/** Decodifica uma chave de entrada (remove o prefixo de namespace). */
export declare function dk(ctx: OpsContext, raw: string): string;
/** Serializa um valor de saída. */
export declare function ev(ctx: OpsContext, value: unknown): string | Buffer;
/** Desserializa um valor de entrada. */
export declare function dv<T>(ctx: OpsContext, raw: string | Buffer | null): T | null;
