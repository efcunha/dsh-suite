/**
 * Operações de hash: campos, valores, contadores por campo e leitura em lote.
 *
 * @module dsh-redis/operations/hash
 */
import { type OpsContext } from './context.js';
/** Operações de hash do dsh-redis. */
export declare function hashOps(ctx: OpsContext): {
    /** Lê um campo do hash. */
    hGet<T>(key: string, field: string): Promise<T | null>;
    /** Grava um campo do hash; devolve 1 quando o campo foi criado, 0 quando já existia. */
    hSet(key: string, field: string, value: unknown): Promise<number>;
    /** Grava vários campos do hash de uma vez. */
    hSetAll(key: string, map: Record<string, unknown>): Promise<void>;
    /** Remove campos do hash; devolve quantos foram removidos. */
    hDel(key: string, ...fields: string[]): Promise<number>;
    /** Indica se o campo existe no hash. */
    hExists(key: string, field: string): Promise<boolean>;
    /** Lista os campos do hash. */
    hKeys(key: string): Promise<string[]>;
    /** Lista os valores do hash. */
    hVals<T>(key: string): Promise<T[]>;
    /** Lê todos os pares campo/valor do hash. */
    hGetAll<T>(key: string): Promise<Record<string, T>>;
    /** Quantidade de campos do hash. */
    hLen(key: string): Promise<number>;
    /** Lê vários campos do hash em uma única ida ao servidor. */
    hMGet<T>(key: string, ...fields: string[]): Promise<Array<T | null>>;
    /** Incrementa um contador de campo. */
    hIncrBy(key: string, field: string, increment?: number): Promise<number>;
    /** Incrementa um contador de campo de ponto flutuante. */
    hIncrByFloat(key: string, field: string, increment: number): Promise<number>;
};
export type HashOps = ReturnType<typeof hashOps>;
