/**
 * Tipos compartilhados do dsh-redis: unidade de tempo, topologias, codificadores, métricas e
 * o token opaco de posse de um lock distribuído.
 *
 * @module dsh-redis/types
 */
export class RedisPluginError extends Error {
    constructor(message, options) {
        super(message);
        this.name = 'RedisPluginError';
        if (options?.cause !== undefined) {
            ;
            this.cause = options.cause;
        }
    }
}
/** Milissegundos por unidade de {@link TimeUnit}. */
const UNIT_MS = {
    ms: 1,
    s: 1_000,
    m: 60_000,
    h: 3_600_000,
    d: 86_400_000,
};
/** Normaliza uma duração para milissegundos. */
export function toMillis(duration, unit = 'ms') {
    const factor = UNIT_MS[unit];
    return Math.round(duration * factor);
}
