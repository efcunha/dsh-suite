/**
 * Operações de lista: empilhamento, corte, ranges e bloqueio.
 *
 * @module dsh-redis/operations/list
 */
import { type OpsContext } from './context.js';
/** Operações de lista do dsh-redis. */
export declare function listOps(ctx: OpsContext): {
    /** Empilha valores no início da lista. */
    lPush(key: string, ...values: unknown[]): Promise<number>;
    /** Empilha valores no fim da lista. */
    rPush(key: string, ...values: unknown[]): Promise<number>;
    /** Remove e devolve o primeiro elemento da lista. */
    lPop<T>(key: string): Promise<T | null>;
    /** Remove e devolve o último elemento da lista. */
    rPop<T>(key: string): Promise<T | null>;
    /** Comprimento da lista. */
    lLen(key: string): Promise<number>;
    /** Intervalo de elementos da lista. */
    lRange<T>(key: string, start: number, stop: number): Promise<T[]>;
    /** Elemento da lista na posição informada. */
    lIndex<T>(key: string, index: number): Promise<T | null>;
    /** Grava o elemento na posição informada. */
    lSet(key: string, index: number, value: unknown): Promise<void>;
    /** Remove ocorrências de um valor na lista. */
    lRem(key: string, count: number, value: unknown): Promise<number>;
    /** Corta a lista para o intervalo informado. */
    lTrim(key: string, start: number, stop: number): Promise<void>;
    /**
     * Espera por um elemento no início da lista, usando uma conexão dedicada para nunca bloquear
     * por head-of-line os comandos comuns. `timeoutSec` igual a 0 espera indefinidamente.
     */
    blPop<T>(key: string, timeoutSec?: number): Promise<[string, T] | null>;
    /** Espera por um elemento no fim da lista, usando uma conexão dedicada. */
    brPop<T>(key: string, timeoutSec?: number): Promise<[string, T] | null>;
};
export type ListOps = ReturnType<typeof listOps>;
