import { createCodec } from './codec/index.js';
import { createConnectionFactory } from './connection/factory.js';
import { ConnectionPool } from './connection/pool.js';
import { TaskExecutor } from './executor/task-executor.js';
import { createOperations } from './operations/index.js';
import { run } from './operations/context.js';
import { RedisLock } from './lock/redis-lock.js';
import { createThrottledLogger } from './logging.js';
/**
 * Monta um {@link RedisService} completo a partir de uma conexão e dos parâmetros de
 * governança. Não depende do Cordis: pode ser testado isoladamente e usado como biblioteca.
 */
export function createRedis(params, options = {}) {
    const { connection, pool: poolCfg, executor: executorCfg, codec: codecCfg, lock: lockCfg } = params;
    const codec = createCodec(codecCfg, connection.keyPrefix);
    const executor = new TaskExecutor(executorCfg);
    const throttled = options.logger ? createThrottledLogger(options.logger) : undefined;
    const factory = createConnectionFactory(connection, options.clientCtor, throttled);
    const pool = new ConnectionPool(factory, poolCfg, throttled);
    const opsCtx = { pool, codec, executor };
    const operations = createOperations(opsCtx);
    const lock = new RedisLock(opsCtx, lockCfg, options.logger);
    let started = false;
    const service = {
        ...operations,
        lock,
        connectionName: connection.name,
        /** Verifica que o Redis responde; usado pelo teste de conectividade. */
        async ping() {
            return run(opsCtx, (c) => c.ping(), { retryable: true });
        },
        async start() {
            if (started)
                return;
            started = true;
            await pool.start();
        },
        stats() {
            return { pool: pool.stats(), executor: executor.metrics() };
        },
        async dispose() {
            await lock.dispose();
            await executor.dispose();
            await pool.dispose();
        },
    };
    return service;
}
