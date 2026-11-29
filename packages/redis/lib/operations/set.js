/**
 * Operações de conjunto: membros, interseção, união e diferença.
 *
 * @module dsh-redis/operations/set
 */
import { dv, ek, ev, run } from './context.js';
/** Operações de conjunto do dsh-redis. */
export function setOps(ctx) {
    return {
        /** Adiciona membros ao conjunto; devolve quantos foram novos. */
        async sAdd(key, ...values) {
            const k = ek(ctx, key);
            if (values.length === 0)
                return 0;
            const encoded = values.map((v) => ev(ctx, v));
            return run(ctx, (c) => c.sadd(k, ...encoded));
        },
        /** Remove membros do conjunto; devolve quantos foram removidos. */
        async sRem(key, ...values) {
            const k = ek(ctx, key);
            if (values.length === 0)
                return 0;
            const encoded = values.map((v) => ev(ctx, v));
            return run(ctx, (c) => c.srem(k, ...encoded));
        },
        /** Lista os membros do conjunto. */
        async sMembers(key) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.smembers(k), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** Indica se o valor pertence ao conjunto. */
        async sIsMember(key, value) {
            const k = ek(ctx, key);
            const n = await run(ctx, (c) => c.sismember(k, ev(ctx, value)), { retryable: true });
            return n === 1;
        },
        /** Quantidade de membros do conjunto. */
        async sCard(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.scard(k), { retryable: true });
        },
        /** Remove e devolve um membro (ou vários) do conjunto. */
        async sPop(key, count) {
            const k = ek(ctx, key);
            if (count === undefined) {
                const raw = await run(ctx, (c) => c.spop(k));
                return raw === null ? null : dv(ctx, raw);
            }
            const rows = await run(ctx, (c) => c.spop(k, count));
            return rows.map((r) => dv(ctx, r));
        },
        /** Sorteia um membro (ou vários) do conjunto. */
        async sRandMember(key, count) {
            const k = ek(ctx, key);
            if (count === undefined) {
                const raw = await run(ctx, (c) => c.srandmember(k), {
                    retryable: true,
                });
                return raw === null ? null : dv(ctx, raw);
            }
            const rows = await run(ctx, (c) => c.srandmember(k, count), {
                retryable: true,
            });
            return rows.map((r) => dv(ctx, r));
        },
        /** Interseção entre os conjuntos informados. */
        async sInter(...keys) {
            const encoded = keys.map((k) => ek(ctx, k));
            if (encoded.length === 0)
                return [];
            const rows = await run(ctx, (c) => c.sinter(...encoded), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** União dos conjuntos informados. */
        async sUnion(...keys) {
            const encoded = keys.map((k) => ek(ctx, k));
            if (encoded.length === 0)
                return [];
            const rows = await run(ctx, (c) => c.sunion(...encoded), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** Diferença entre os conjuntos informados. */
        async sDiff(...keys) {
            const encoded = keys.map((k) => ek(ctx, k));
            if (encoded.length === 0)
                return [];
            const rows = await run(ctx, (c) => c.sdiff(...encoded), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
    };
}
