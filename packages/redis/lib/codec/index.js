import { PrefixedKeySerializer } from './key.js';
import { createValueSerializer } from './value.js';
export function createCodec(config, keyPrefix = '') {
    return {
        keys: new PrefixedKeySerializer(keyPrefix),
        values: createValueSerializer(config.value, config.typeHint),
    };
}
export * from './key.js';
export * from './value.js';
