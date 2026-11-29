/**
 * Operações de hash: campos, valores, contadores por campo e leitura em lote.
 *
 * @module dsh-redis/operations/hash
 */
import { dv, ek, ev, run } from './context.js';
/** Operações de hash do dsh-redis. */
export function hashOps(ctx) {
    return {
        /** Lê um campo do hash. */
        async hGet(key, field) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.hget(k, field), { retryable: true });
            return dv(ctx, raw);
        },
        /** Grava um campo do hash; devolve 1 quando o campo foi criado, 0 quando já existia. */
        async hSet(key, field, value) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.hset(k, field, ev(ctx, value)));
        },
        /** Grava vários campos do hash de uma vez. */
        async hSetAll(key, map) {
            const k = ek(ctx, key);
            const flat = [];
            for (const [f, v] of Object.entries(map))
                flat.push(f, ev(ctx, v));
            if (flat.length === 0)
                return;
            await run(ctx, (c) => c.hset(k, ...flat));
        },
        /** Remove campos do hash; devolve quantos foram removidos. */
        async hDel(key, ...fields) {
            const k = ek(ctx, key);
            if (fields.length === 0)
                return 0;
            return run(ctx, (c) => c.hdel(k, ...fields));
        },
        /** Indica se o campo existe no hash. */
        async hExists(key, field) {
            const k = ek(ctx, key);
            const n = await run(ctx, (c) => c.hexists(k, field), { retryable: true });
            return n === 1;
        },
        /** Lista os campos do hash. */
        async hKeys(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.hkeys(k), { retryable: true });
        },
        /** Lista os valores do hash. */
        async hVals(key) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.hvals(k), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** Lê todos os pares campo/valor do hash. */
        async hGetAll(key) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.hgetall(k), {
                retryable: true,
            });
            const out = {};
            for (const [f, v] of Object.entries(raw)) {
                const parsed = dv(ctx, v);
                if (parsed !== null)
                    out[f] = parsed;
            }
            return out;
        },
        /** Quantidade de campos do hash. */
        async hLen(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.hlen(k), { retryable: true });
        },
        /** Lê vários campos do hash em uma única ida ao servidor. */
        async hMGet(key, ...fields) {
            const k = ek(ctx, key);
            if (fields.length === 0)
                return [];
            const rows = await run(ctx, (c) => c.hmget(k, ...fields), {
                retryable: true,
            });
            return rows.map((r) => dv(ctx, r));
        },
        /** Incrementa um contador de campo. */
        async hIncrBy(key, field, increment = 1) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.hincrby(k, field, increment));
        },
        /** Incrementa um contador de campo de ponto flutuante. */
        async hIncrByFloat(key, field, increment) {
            const k = ek(ctx, key);
            const res = await run(ctx, (c) => c.hincrbyfloat(k, field, increment));
            return Number(res);
        },
    };
}
