/**
 * Serializador de valores: `json` (padrão, com dicas de tipo opcionais), `string` (texto puro) e
 * `raw` (binário sem transformação).
 *
 * @module dsh-redis/codec/value
 */
import { RedisPluginError } from '../types.js';
const TYPE_TAG = '@type';
/**
 * Replacer que marca os tipos especiais. Usa o holder (`this[key]`) para ler o valor bruto,
 * porque `JSON.stringify` chama `Date.toJSON()` antes do replacer: o argumento `val` já seria uma
 * string comum nesse ponto.
 */
function hintReplacer(key, val) {
    const raw = this[key];
    if (raw instanceof Date)
        return { [TYPE_TAG]: 'Date', value: raw.toISOString() };
    if (raw instanceof Map)
        return { [TYPE_TAG]: 'Map', value: [...raw.entries()] };
    if (raw instanceof Set)
        return { [TYPE_TAG]: 'Set', value: [...raw.values()] };
    if (Buffer.isBuffer(raw))
        return { [TYPE_TAG]: 'Buffer', value: raw.toString('base64') };
    if (raw instanceof Uint8Array)
        return { [TYPE_TAG]: 'Buffer', value: Buffer.from(raw).toString('base64') };
    return val;
}
/** JSON reversível com dicas de tipo opcionais para Date / Map / Set / Buffer. */
export class JsonValueSerializer {
    encoding = 'json';
    typeHint;
    constructor(typeHint = false) {
        this.typeHint = typeHint;
    }
    serialize(value) {
        if (value === undefined) {
            throw new RedisPluginError('Não é possível serializar `undefined`; use null para representar ausência.');
        }
        return JSON.stringify(value, this.typeHint ? hintReplacer : undefined);
    }
    deserialize(raw) {
        if (raw === null)
            return null;
        const text = typeof raw === 'string' ? raw : raw.toString('utf8');
        if (text === '')
            return null;
        try {
            return JSON.parse(text, this.typeHint ? this.reviver : undefined);
        }
        catch {
            // Devolve o texto bruto quando o conteúdo não é JSON válido.
            return text;
        }
    }
    reviver = (_key, val) => {
        if (val && typeof val === 'object' && TYPE_TAG in val) {
            const tagged = val;
            const inner = tagged.value;
            switch (tagged[TYPE_TAG]) {
                case 'Date':
                    return new Date(inner);
                case 'Map':
                    return new Map(inner);
                case 'Set':
                    return new Set(inner);
                case 'Buffer':
                    return Buffer.from(inner, 'base64');
                default:
                    return val;
            }
        }
        return val;
    };
}
/** Texto UTF-8 puro; não há parsing de JSON na leitura. */
export class StringValueSerializer {
    encoding = 'string';
    serialize(value) {
        if (value === null || value === undefined) {
            throw new RedisPluginError('Não é possível serializar null/undefined com o serializador de texto.');
        }
        return typeof value === 'string' ? value : String(value);
    }
    deserialize(raw) {
        if (raw === null)
            return null;
        return (typeof raw === 'string' ? raw : raw.toString('utf8'));
    }
}
/** Binário sem transformação; aceita Buffer / Uint8Array / string. */
export class RawValueSerializer {
    encoding = 'raw';
    serialize(value) {
        if (Buffer.isBuffer(value))
            return value;
        if (value instanceof Uint8Array)
            return Buffer.from(value);
        if (typeof value === 'string')
            return Buffer.from(value, 'utf8');
        throw new RedisPluginError('O serializador binário aceita apenas Buffer, Uint8Array ou string.');
    }
    deserialize(raw) {
        if (raw === null)
            return null;
        return (Buffer.isBuffer(raw) ? raw : Buffer.from(raw, 'utf8'));
    }
}
/** Cria o serializador de valores correspondente à codificação configurada. */
export function createValueSerializer(encoding, typeHint = false) {
    switch (encoding) {
        case 'json':
            return new JsonValueSerializer(typeHint);
        case 'string':
            return new StringValueSerializer();
        case 'raw':
            return new RawValueSerializer();
        default:
            throw new RedisPluginError('Codificação de valor desconhecida: ' + String(encoding));
    }
}
