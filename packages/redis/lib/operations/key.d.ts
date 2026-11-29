/**
 * Operações de chave: expiração, renomeação e varredura por cursor.
 *
 * O comando `KEYS` não é exposto de propósito: em bancos com muitas chaves ele bloqueia o
 * servidor. Use `scan`/`scanKeys`, que percorrem o conjunto de chaves por cursor.
 *
 * @module dsh-redis/operations/key
 */
import type { ScanOptions, TimeUnit } from '../types.js';
import { type OpsContext } from './context.js';
/** Operações de chave do dsh-redis. */
export declare function keyOps(ctx: OpsContext): {
    /** Apaga uma ou mais chaves; devolve quantas foram removidas. */
    del(key: string | string[]): Promise<number>;
    /** Indica se a chave existe. */
    exists(key: string): Promise<boolean>;
    /** Define o prazo de expiração da chave. */
    expire(key: string, ttl: number, unit?: TimeUnit): Promise<boolean>;
    /** Define o prazo de expiração para um instante absoluto. */
    expireAt(key: string, date: Date): Promise<boolean>;
    /** Remove o prazo de expiração da chave. */
    persist(key: string): Promise<boolean>;
    /** Tempo restante de expiração; -1 sem expiração, -2 chave inexistente. */
    ttl(key: string, unit?: TimeUnit): Promise<number>;
    /** Tipo do dado armazenado na chave (string / list / set / zset / hash / none). */
    type(key: string): Promise<string>;
    /** Renomeia uma chave. */
    rename(oldKey: string, newKey: string): Promise<void>;
    /**
     * Renomeia uma chave somente se o novo nome ainda não existir.
     *
     * Não é repetível: se a primeira tentativa renomear e a resposta se perder, a segunda
     * encontraria a origem ausente e devolveria 0 — fazendo o chamador acreditar que a
     * renomeação não aconteceu, quando aconteceu.
     */
    renameIfAbsent(oldKey: string, newKey: string): Promise<boolean>;
    /** Sorteia uma chave existente. */
    randomKey(): Promise<string | null>;
    /** Varredura por cursor (substitui o `KEYS` obsoleto). */
    scan: (options?: ScanOptions | string) => AsyncIterableIterator<string>;
    /** Coleta todas as chaves que casam com o padrão. */
    scanKeys: (options?: ScanOptions | string) => Promise<string[]>;
    /**
     * Busca em lote os valores de todas as chaves com determinado prefixo, usando uma única ida ao
     * servidor. O prefixo casa com `*`.
     */
    batchSearch<T>(prefix: string): Promise<Record<string, T>>;
};
export type KeyOps = ReturnType<typeof keyOps>;
