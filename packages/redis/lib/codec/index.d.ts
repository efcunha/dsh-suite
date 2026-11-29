/**
 * Codec do dsh-redis: agrupa o serializador de chaves e o de valores, como o `RedisTemplate`
 * agrupa `keySerializer` / `valueSerializer`.
 *
 * @module dsh-redis/codec
 */
import type { RedisCodecConfig } from '../config.js';
import { type KeySerializer } from './key.js';
import { type ValueSerializer } from './value.js';
/** Codec completo usado por todas as operações. */
export interface Codec {
    readonly keys: KeySerializer;
    readonly values: ValueSerializer;
}
export declare function createCodec(config: RedisCodecConfig, keyPrefix?: string): Codec;
export * from './key.js';
export * from './value.js';
