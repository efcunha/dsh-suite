/**
 * Operações de lista: empilhamento, corte, ranges e bloqueio.
 *
 * @module dsh-redis/operations/list
 */
import { dv, ek, ev, run, runDedicated } from './context.js';
/** Operações de lista do dsh-redis. */
export function listOps(ctx) {
    return {
        /** Empilha valores no início da lista. */
        async lPush(key, ...values) {
            const k = ek(ctx, key);
            if (values.length === 0)
                return 0;
            const encoded = values.map((v) => ev(ctx, v));
            return run(ctx, (c) => c.lpush(k, ...encoded));
        },
        /** Empilha valores no fim da lista. */
        async rPush(key, ...values) {
            const k = ek(ctx, key);
            if (values.length === 0)
                return 0;
            const encoded = values.map((v) => ev(ctx, v));
            return run(ctx, (c) => c.rpush(k, ...encoded));
        },
        /** Remove e devolve o primeiro elemento da lista. */
        async lPop(key) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.lpop(k));
            return dv(ctx, raw);
        },
        /** Remove e devolve o último elemento da lista. */
        async rPop(key) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.rpop(k));
            return dv(ctx, raw);
        },
        /** Comprimento da lista. */
        async lLen(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.llen(k), { retryable: true });
        },
        /** Intervalo de elementos da lista. */
        async lRange(key, start, stop) {
            const k = ek(ctx, key);
            const rows = await run(ctx, (c) => c.lrange(k, start, stop), {
                retryable: true,
            });
            return rows.map((r) => dv(ctx, r));
        },
        /** Elemento da lista na posição informada. */
        async lIndex(key, index) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.lindex(k, index), {
                retryable: true,
            });
            return dv(ctx, raw);
        },
        /** Grava o elemento na posição informada. */
        async lSet(key, index, value) {
            const k = ek(ctx, key);
            await run(ctx, (c) => c.lset(k, index, ev(ctx, value)));
        },
        /** Remove ocorrências de um valor na lista. */
        async lRem(key, count, value) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.lrem(k, count, ev(ctx, value)));
        },
        /** Corta a lista para o intervalo informado. */
        async lTrim(key, start, stop) {
            const k = ek(ctx, key);
            await run(ctx, (c) => c.ltrim(k, start, stop));
        },
        /**
         * Espera por um elemento no início da lista, usando uma conexão dedicada para nunca bloquear
         * por head-of-line os comandos comuns. `timeoutSec` igual a 0 espera indefinidamente.
         */
        async blPop(key, timeoutSec = 0) {
            const k = ek(ctx, key);
            const res = await runDedicated(ctx, 'blocking', (c) => c.blpop(k, timeoutSec), { timeoutMs: timeoutSec > 0 ? (timeoutSec + 5) * 1000 : 0 });
            return res ? [res[0], dv(ctx, res[1])] : null;
        },
        /** Espera por um elemento no fim da lista, usando uma conexão dedicada. */
        async brPop(key, timeoutSec = 0) {
            const k = ek(ctx, key);
            const res = await runDedicated(ctx, 'blocking', (c) => c.brpop(k, timeoutSec), { timeoutMs: timeoutSec > 0 ? (timeoutSec + 5) * 1000 : 0 });
            return res ? [res[0], dv(ctx, res[1])] : null;
        },
    };
}
