import { toMillis } from '../types.js';
import { dv, ek, ev, run } from './context.js';
/** Operações de string do dsh-redis. */
export function stringOps(ctx) {
    function setArgs(opts) {
        const args = [];
        if (!opts)
            return args;
        if (opts.ex !== undefined)
            args.push('EX', opts.ex);
        else if (opts.px !== undefined)
            args.push('PX', opts.px);
        if (opts.nx)
            args.push('NX');
        if (opts.xx)
            args.push('XX');
        return args;
    }
    return {
        /** Lê o valor de uma chave, desserializado conforme o codec. */
        async get(key) {
            const k = ek(ctx, key);
            const raw = await run(ctx, (c) => c.get(k), { retryable: true });
            return dv(ctx, raw);
        },
        /** Grava uma chave; aceita TTL (ex/px) e as condições NX/XX. */
        async set(key, value, opts) {
            const k = ek(ctx, key);
            const v = ev(ctx, value);
            const extra = setArgs(opts);
            return run(ctx, (c) => c.set(k, v, ...extra), { retryable: extra.length === 0 || !opts?.nx });
        },
        /** Grava uma chave com TTL em milissegundos. */
        async setEx(key, value, ttl, unit = 's') {
            const k = ek(ctx, key);
            const v = ev(ctx, value);
            await run(ctx, (c) => c.psetex(k, toMillis(ttl, unit), v));
        },
        /** Grava somente se a chave ainda não existir; devolve true quando gravou. */
        async setIfAbsent(key, value, ttl, unit = 'ms') {
            const k = ek(ctx, key);
            const v = ev(ctx, value);
            const extra = ['NX'];
            if (ttl !== undefined)
                extra.push('PX', toMillis(ttl, unit));
            const res = await run(ctx, (c) => c.set(k, v, ...extra));
            return res === 'OK';
        },
        /** Troca o valor da chave e devolve o valor anterior. */
        async getAndSet(key, value) {
            const k = ek(ctx, key);
            const v = ev(ctx, value);
            const raw = await run(ctx, (c) => c.getset(k, v));
            return dv(ctx, raw);
        },
        /** Recorta um trecho do valor da chave. */
        async getRange(key, start, end) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.getrange(k, start, end), { retryable: true });
        },
        /** Sobrescreve um trecho do valor da chave a partir do deslocamento. */
        async setRange(key, value, offset) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.setrange(k, offset, value));
        },
        /** Tamanho do valor da chave em bytes. */
        async size(key) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.strlen(k), { retryable: true });
        },
        /** Concatena um texto ao valor da chave. */
        async append(key, value) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.append(k, value));
        },
        /** Incrementa um contador. Não é idempotente: nunca é repetido automaticamente. */
        async incrBy(key, increment = 1) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.incrby(k, increment));
        },
        /** Incrementa um contador de ponto flutuante. */
        async incrByFloat(key, increment) {
            const k = ek(ctx, key);
            const res = await run(ctx, (c) => c.incrbyfloat(k, increment));
            return Number(res);
        },
        /** Decrementa um contador. */
        async decrBy(key, decrement = 1) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.decrby(k, decrement));
        },
        /** Lê um bit do valor da chave. */
        async getBit(key, offset) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.getbit(k, offset), { retryable: true });
        },
        /** Grava um bit do valor da chave. */
        async setBit(key, offset, value) {
            const k = ek(ctx, key);
            return run(ctx, (c) => c.setbit(k, offset, value));
        },
        /** Lê várias chaves em uma única ida ao servidor. */
        async multiGet(keys) {
            const encoded = keys.map((k) => ek(ctx, k));
            if (encoded.length === 0)
                return [];
            const rows = await run(ctx, (c) => c.mget(...encoded), { retryable: true });
            return rows.map((r) => dv(ctx, r));
        },
        /** Grava várias chaves em uma única ida ao servidor. */
        async multiSet(map) {
            const flat = [];
            for (const [k, v] of Object.entries(map)) {
                flat.push(ek(ctx, k), ev(ctx, v));
            }
            if (flat.length === 0)
                return;
            await run(ctx, (c) => c.mset(...flat));
        },
        /** Grava várias chaves somente se nenhuma delas existir. */
        async multiSetIfAbsent(map) {
            const flat = [];
            for (const [k, v] of Object.entries(map)) {
                flat.push(ek(ctx, k), ev(ctx, v));
            }
            if (flat.length === 0)
                return true;
            const n = await run(ctx, (c) => c.msetnx(...flat));
            return n === 1;
        },
    };
}
