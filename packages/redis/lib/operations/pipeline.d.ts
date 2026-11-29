import type { RedisPipeline, RedisTransaction } from '../types.js';
import { type OpsContext } from './context.js';
/** Lote de comandos executado em uma única ida ao servidor. */
export declare function createPipeline(ctx: OpsContext): RedisPipeline;
/** Transação atômica MULTI/EXEC: os comandos são aplicados sem que outro cliente intercale. */
export declare function createTransaction(ctx: OpsContext): RedisTransaction;
/**
 * Executa um script Lua de forma atômica (usado na liberação e na renovação do lock).
 * `numKeys` corresponde ao `EVAL script numkeys key... arg...` do Redis.
 */
export declare function evalScript<T>(ctx: OpsContext, script: string, keys: string[], args: Array<string | number>): Promise<T>;
