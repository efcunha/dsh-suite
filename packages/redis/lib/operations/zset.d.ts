/**
 * Operações de conjunto ordenado: pontuações, rankings e consultas por faixa de pontuação.
 *
 * @module dsh-redis/operations/zset
 */
import { type OpsContext } from './context.js';
/** Membro de um conjunto ordenado com a sua pontuação. */
export interface ScoredValue<T> {
    value: T;
    score: number;
}
/** Operações de conjunto ordenado do dsh-redis. */
export declare function zsetOps(ctx: OpsContext): {
    /** Adiciona um ou mais membros `{ score, value }`. */
    zAdd(key: string, ...items: Array<{
        score: number;
        value: unknown;
    }>): Promise<number>;
    /** Remove membros do conjunto ordenado. */
    zRem(key: string, ...values: unknown[]): Promise<number>;
    /** Pontuação de um membro. */
    zScore(key: string, value: unknown): Promise<number | null>;
    /** Quantidade de membros do conjunto ordenado. */
    zCard(key: string): Promise<number>;
    /** Quantidade de membros na faixa de pontuação informada. */
    zCount(key: string, min: number | string, max: number | string): Promise<number>;
    /** Posição de um membro no ranking (0 é o primeiro). */
    zRank(key: string, value: unknown): Promise<number | null>;
    /** Incrementa a pontuação de um membro. */
    zIncrBy(key: string, increment: number, value: unknown): Promise<number>;
    /** Membros do intervalo, ordenados por pontuação. */
    zRange<T>(key: string, start: number, stop: number): Promise<T[]>;
    /** Membros do intervalo com as respective pontuações. */
    zRangeWithScores<T>(key: string, start: number, stop: number): Promise<ScoredValue<T>[]>;
    /** Membros dentro da faixa de pontuação informada. */
    zRangeByScore<T>(key: string, min: number | string, max: number | string): Promise<T[]>;
    /** Membros do intervalo, do maior para o menor. */
    zRevRange<T>(key: string, start: number, stop: number): Promise<T[]>;
};
export type ZSetOps = ReturnType<typeof zsetOps>;
