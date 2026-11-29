import { ek, ev, run } from './context.js';
/**
 * Enfileira comandos e os envia em uma única ida ao servidor. `begin` escolhe o encadeador
 * subjacente: `pipeline()` para um lote simples, `multi()` para uma transação atômica.
 */
function buildChainable(ctx, begin) {
    const queue = [];
    const api = {
        get(key) {
            queue.push((p) => p.get(ek(ctx, key)));
            return api;
        },
        set(key, value, opts) {
            const args = [ek(ctx, key), ev(ctx, value)];
            if (opts?.ex !== undefined)
                args.push('EX', opts.ex);
            else if (opts?.px !== undefined)
                args.push('PX', opts.px);
            if (opts?.nx)
                args.push('NX');
            if (opts?.xx)
                args.push('XX');
            queue.push((p) => p.set(...args));
            return api;
        },
        del(key) {
            const keys = (Array.isArray(key) ? key : [key]).map((k) => ek(ctx, k));
            queue.push((p) => p.del(...keys));
            return api;
        },
        async exec() {
            return run(ctx, async (c) => {
                const p = begin(c);
                for (const enqueue of queue)
                    enqueue(p);
                const results = await p.exec();
                if (!results)
                    return [];
                return results.map(([err, val]) => {
                    if (err)
                        throw err;
                    return val;
                });
            });
        },
    };
    return api;
}
/** Lote de comandos executado em uma única ida ao servidor. */
export function createPipeline(ctx) {
    return buildChainable(ctx, (c) => c.pipeline());
}
/** Transação atômica MULTI/EXEC: os comandos são aplicados sem que outro cliente intercale. */
export function createTransaction(ctx) {
    return buildChainable(ctx, (c) => c.multi());
}
/**
 * Executa um script Lua de forma atômica (usado na liberação e na renovação do lock).
 * `numKeys` corresponde ao `EVAL script numkeys key... arg...` do Redis.
 */
export function evalScript(ctx, script, keys, args) {
    return run(ctx, (c) => c.eval(script, keys.length, ...keys, ...args), { retryable: false });
}
