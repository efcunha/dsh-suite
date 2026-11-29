/**
 * Serializador de chaves: aplica o prefixo de namespace da conexão a todas as chaves de saída e o
 * remove das chaves devolvidas pelo Redis.
 *
 * @module dsh-redis/codec/key
 */
/** Serializador de chaves com prefixo de namespace (ex.: `cache:`). */
export class PrefixedKeySerializer {
    prefix;
    constructor(prefix = '') {
        this.prefix = prefix;
    }
    serialize(key) {
        return this.prefix ? this.prefix + key : key;
    }
    deserialize(raw) {
        return this.prefix && raw.startsWith(this.prefix) ? raw.slice(this.prefix.length) : raw;
    }
    serializePattern(pattern) {
        return this.prefix ? this.prefix + pattern : pattern;
    }
}
