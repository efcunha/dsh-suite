/**
 * Serializador de valores: `json` (padrão, com dicas de tipo opcionais), `string` (texto puro) e
 * `raw` (binário sem transformação).
 *
 * @module dsh-redis/codec/value
 */
import { type ValueEncoding } from '../types.js';
/** Serializador de valores gravados no Redis. */
export interface ValueSerializer {
    readonly encoding: ValueEncoding;
    serialize(value: unknown): string | Buffer;
    deserialize<T = unknown>(raw: string | Buffer | null): T | null;
}
/** JSON reversível com dicas de tipo opcionais para Date / Map / Set / Buffer. */
export declare class JsonValueSerializer implements ValueSerializer {
    readonly encoding: "json";
    private readonly typeHint;
    constructor(typeHint?: boolean);
    serialize(value: unknown): string;
    deserialize<T>(raw: string | Buffer | null): T | null;
    private reviver;
}
/** Texto UTF-8 puro; não há parsing de JSON na leitura. */
export declare class StringValueSerializer implements ValueSerializer {
    readonly encoding: "string";
    serialize(value: unknown): string;
    deserialize<T>(raw: string | Buffer | null): T | null;
}
/** Binário sem transformação; aceita Buffer / Uint8Array / string. */
export declare class RawValueSerializer implements ValueSerializer {
    readonly encoding: "raw";
    serialize(value: unknown): Buffer;
    deserialize<T>(raw: string | Buffer | null): T | null;
}
/** Cria o serializador de valores correspondente à codificação configurada. */
export declare function createValueSerializer(encoding: ValueEncoding, typeHint?: boolean): ValueSerializer;
