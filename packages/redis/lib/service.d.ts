/**
 * Serviço Redis do dsh-redis: a superfície pública entregue ao host e a outras plugins.
 *
 * @module dsh-redis/service
 */
import type { RedisCodecConfig, RedisExecutorConfig, RedisLockConfig, RedisPoolConfig, ResolvedRedisConnection } from './config.js';
import { type ClientCtor } from './connection/factory.js';
import { type PoolLogger } from './connection/pool.js';
import { type Operations } from './operations/index.js';
import { RedisLock } from './lock/redis-lock.js';
import type { WatchdogLogger } from './lock/watchdog.js';
import type { ExecutorMetrics, PoolStats } from './types.js';
/**
 * A fachada pública do Redis: a união de todas as famílias de operação mais o lock e a
 * governança (pool, executor, estatísticas e desligamento).
 */
export interface RedisService extends Operations {
    readonly lock: RedisLock;
    /** Nome da conexão que este serviço atende. */
    readonly connectionName: string;
    /** Verifica que o Redis responde (PING). */
    ping(): Promise<string>;
    /** Aquece o pool de conexões. Idempotente; pode ser chamado sem espera. */
    start(): Promise<void>;
    /** Telemetria do pool e do executor, para diagnóstico. */
    stats(): {
        pool: PoolStats;
        executor: ExecutorMetrics;
    };
    /** Desligamento: para a rotina de renovação, drena o executor e fecha as conexões. */
    dispose(): Promise<void>;
}
export interface CreateRedisOptions {
    /** Sobrescreve o construtor do ioredis (usado nos testes com o dublê em memória). */
    clientCtor?: ClientCtor;
    /** Logger repassado ao pool e à rotina de renovação. */
    logger?: PoolLogger & WatchdogLogger;
}
/** Parâmetros que definem a identidade de um serviço Redis (usados para rotacioná-los a quente). */
export interface RedisServiceParams {
    connection: ResolvedRedisConnection;
    pool: RedisPoolConfig;
    executor: RedisExecutorConfig;
    codec: RedisCodecConfig;
    lock: RedisLockConfig;
}
/**
 * Monta um {@link RedisService} completo a partir de uma conexão e dos parâmetros de
 * governança. Não depende do Cordis: pode ser testado isoladamente e usado como biblioteca.
 */
export declare function createRedis(params: RedisServiceParams, options?: CreateRedisOptions): RedisService;
