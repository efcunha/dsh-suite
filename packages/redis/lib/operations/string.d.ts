/**
 * Operações de string: leitura, escrita com TTL, contadores e operações em lote.
 *
 * @module dsh-redis/operations/string
 */
import type { SetOptions, TimeUnit } from '../types.js';
import { type OpsContext } from './context.js';
/** Operações de string do dsh-redis. */
export declare function stringOps(ctx: OpsContext): {
    /** Lê o valor de uma chave, desserializado conforme o codec. */
    get<T>(key: string): Promise<T | null>;
    /** Grava uma chave; aceita TTL (ex/px) e as condições NX/XX. */
    set(key: string, value: unknown, opts?: SetOptions): Promise<"OK" | null>;
    /** Grava uma chave com TTL em milissegundos. */
    setEx(key: string, value: unknown, ttl: number, unit?: TimeUnit): Promise<void>;
    /** Grava somente se a chave ainda não existir; devolve true quando gravou. */
    setIfAbsent(key: string, value: unknown, ttl?: number, unit?: TimeUnit): Promise<boolean>;
    /** Troca o valor da chave e devolve o valor anterior. */
    getAndSet<T>(key: string, value: unknown): Promise<T | null>;
    /** Recorta um trecho do valor da chave. */
    getRange(key: string, start: number, end: number): Promise<string>;
    /** Sobrescreve um trecho do valor da chave a partir do deslocamento. */
    setRange(key: string, value: string, offset: number): Promise<number>;
    /** Tamanho do valor da chave em bytes. */
    size(key: string): Promise<number>;
    /** Concatena um texto ao valor da chave. */
    append(key: string, value: string): Promise<number>;
    /** Incrementa um contador. Não é idempotente: nunca é repetido automaticamente. */
    incrBy(key: string, increment?: number): Promise<number>;
    /** Incrementa um contador de ponto flutuante. */
    incrByFloat(key: string, increment: number): Promise<number>;
    /** Decrementa um contador. */
    decrBy(key: string, decrement?: number): Promise<number>;
    /** Lê um bit do valor da chave. */
    getBit(key: string, offset: number): Promise<number>;
    /** Grava um bit do valor da chave. */
    setBit(key: string, offset: number, value: 0 | 1): Promise<number>;
    /** Lê várias chaves em uma única ida ao servidor. */
    multiGet<T>(keys: string[]): Promise<Array<T | null>>;
    /** Grava várias chaves em uma única ida ao servidor. */
    multiSet(map: Record<string, unknown>): Promise<void>;
    /** Grava várias chaves somente se nenhuma delas existir. */
    multiSetIfAbsent(map: Record<string, unknown>): Promise<boolean>;
};
export type StringOps = ReturnType<typeof stringOps>;
