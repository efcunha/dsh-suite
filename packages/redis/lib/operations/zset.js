/**
 * Operações de conjunto ordenado: pontuações, rankings e consultas por faixa de pontuação.
 *
 * @module dsh-redis/operations/zset
 */
import { dv, ek, ev, run } from './context.js';
/** Operações de conjunto ordenado do dsh-redis. */
export function zsetOps(ctx) {
    function toScored(flat) {
        const out = [];
        for (let i = 0; i < flat.length; i += 2) {
            const raw = flat[i];
            const score = flat[i + 1];
            out.push({ value: dv(ctx, raw ?? null), score: Number(score ?? 0) });
        }
        return out;
    }
    return {
        /** Adiciona um ou mais membros `{ score, value }`. */
        async zAdd(key, ...items) {
            const k = ek(ctx, key);
            if (items.length === 0)
                return 0;
            const flat = [];
            for (const it of items)
                flat.push(it.score, ev(ctx, it.value));
            return run(ctx, (c) => c.zadd(k, ...flat));
        },
        /** Remove membros do conjunto ordenado. */
        async zRem(key, ...values) {
            const k = ek(ctx, key);
            if (values.length === 0)
                return 0;
            const encoded = values.map((v) => ev(ctx, v));
            return run(ctx, (c) => c.zrem(k, ...encoded));
        },
        /** Pontuação de um membro. */
        async zScore(key, value) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.zscore(k, ev(ctx, value)), {
                retryable: true,
            });
            return raw === null ? null : Number(raw);
        },
        /** Quantidade de membros do conjunto ordenado. */
        async zCard(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.zcard(k), { retryable: true });
        },
        /** Quantidade de membros na faixa de pontuação informada. */
        async zCount(key, min, max) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.zcount(k, min, max), { retryable: true });
        },
        /** Posição de um membro no ranking (0 é o primeiro). */
        async zRank(key, value) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.zrank(k, ev(ctx, value)), { retryable: true });
        },
        /** Incrementa a pontuação de um membro. */
        async zIncrBy(key, increment, value) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.zincrby(k, increment, ev(ctx, value)));
            return Number(raw);
        },
        /** Membros do intervalo, ordenados por pontuação. */
        async zRange(key, start, stop) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.zrange(k, start, stop), {
                retryable: true,
            });
            return rows.map((r) => dv(ctx, r));
        },
        /** Membros do intervalo com as respective pontuações. */
        async zRangeWithScores(key, start, stop) {
            const k = ek(ctx, key);
            const flat = await run(ctx, (c) => c.zrange(k, start, stop, 'WITHSCORES'), { retryable: true });
            return toScored(flat);
        },
        /** Membros dentro da faixa de pontuação informada. */
        async zRangeByScore(key, min, max) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.zrangebyscore(k, min, max), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** Membros do intervalo, do maior para o menor. */
        async zRevRange(key, start, stop) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.zrevrange(k, start, stop), {
                retryable: true,
            });
            return rows.map((r) => dv(ctx, r));
        },
    };
}
