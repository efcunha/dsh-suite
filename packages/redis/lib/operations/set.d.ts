/**
 * Operações de conjunto: membros, interseção, união e diferença.
 *
 * @module dsh-redis/operations/set
 */
import { type OpsContext } from './context.js';
/** Operações de conjunto do dsh-redis. */
export declare function setOps(ctx: OpsContext): {
    /** Adiciona membros ao conjunto; devolve quantos foram novos. */
    sAdd(key: string, ...values: unknown[]): Promise<number>;
    /** Remove membros do conjunto; devolve quantos foram removidos. */
    sRem(key: string, ...values: unknown[]): Promise<number>;
    /** Lista os membros do conjunto. */
    sMembers<T>(key: string): Promise<T[]>;
    /** Indica se o valor pertence ao conjunto. */
    sIsMember(key: string, value: unknown): Promise<boolean>;
    /** Quantidade de membros do conjunto. */
    sCard(key: string): Promise<number>;
    /** Remove e devolve um membro (ou vários) do conjunto. */
    sPop<T>(key: string, count?: number): Promise<T | T[] | null>;
    /** Sorteia um membro (ou vários) do conjunto. */
    sRandMember<T>(key: string, count?: number): Promise<T | T[] | null>;
    /** Interseção entre os conjuntos informados. */
    sInter<T>(...keys: string[]): Promise<T[]>;
    /** União dos conjuntos informados. */
    sUnion<T>(...keys: string[]): Promise<T[]>;
    /** Diferença entre os conjuntos informados. */
    sDiff<T>(...keys: string[]): Promise<T[]>;
};
export type SetOps = ReturnType<typeof setOps>;
