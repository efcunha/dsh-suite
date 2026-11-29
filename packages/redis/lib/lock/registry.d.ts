/**
 * Registro em memória dos locks retidos por este processo, usado pela rotina de renovação.
 *
 * @module dsh-redis/lock/registry
 */
import type { LockToken } from '../types.js';
/** Um lock retido por este processo. */
export interface LockEntry {
    /** Chave lógica (sem prefixo). */
    key: string;
    /** Chave codificada realmente gravada no Redis (com o prefixo aplicado). */
    encodedKey: string;
    token: LockToken;
    ttlMs: number;
    /** Instante (epoch ms) da próxima renovação. */
    nextRenewAt: number;
    /** Chamado quando a renovação detecta que o lock foi perdido. */
    onLost?: (key: string) => void;
}
/**
 * Registro de locks retidos, indexado pelo valor do token.
 *
 * A chave de indexação é o token único do lock, e não a thread: o Node não tem identidade de thread
 * para tarefas assíncronas, e o token é justamente a credencial de posse correta.
 */
export declare class LockRegistry {
    private readonly entries;
    add(entry: LockEntry): void;
    get(tokenValue: string): LockEntry | undefined;
    remove(tokenValue: string): boolean;
    /** Cópia de todos os locks retidos (segura para iterar enquanto o registro muda). */
    list(): LockEntry[];
    /** Esvazia o registro e devolve os locks que estavam retidos. */
    clear(): LockEntry[];
    get size(): number;
}
