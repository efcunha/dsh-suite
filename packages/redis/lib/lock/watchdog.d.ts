/**
 * Rotina periódica que renova os locks retidos por este processo.
 *
 * Sem ela, uma região crítica longa perderia o lock por expiração do TTL, permitindo a entrada de
 * um segundo dono e escritas concorrentes.
 *
 * @module dsh-redis/lock/watchdog
 */
import type { LockEntry, LockRegistry } from './registry.js';
/** Logger usado pela rotina de renovação. */
export interface WatchdogLogger {
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
}
export interface WatchdogOptions {
    registry: LockRegistry;
    /** Intervalo da varredura, em ms. */
    intervalMs: number;
    /** Renova o lock quando faltam menos de tanto tempo até a expiração. */
    renewAheadMs: number;
    /** Estende um lock; resolve true quando ainda é de fato do dono. */
    renew: (entry: LockEntry) => Promise<boolean>;
    logger?: WatchdogLogger;
}
/**
 * Laço de renovação. O timer é criado por {@link start}, que devolve um descartador para que o
 * plugin o registre como efeito reversível (limpo no unload/HMR).
 */
export declare class WatchdogScheduler {
    private readonly opts;
    private readonly log;
    private timer?;
    private ticking;
    constructor(opts: WatchdogOptions);
    /** Inicia o laço; devolve um descartador que o para. Idempotente. */
    start(): () => void;
    stop(): void;
    /** Uma passada de renovação. Exposta para testes determinísticos. */
    tick(now?: number): Promise<void>;
    /**
     * Quanto tempo falta para a próxima renovação.
     *
     * A renovação acontece quando o TTL está a menos de `renewAheadMs` do fim — mas nunca antes de
     * metade do TTL. Sem essa trava, um lock curto (TTL de 5 s) com `renewAheadMs` grande seria
     * renovado em toda passada e nunca expiraria, e a rotina passaria a disparar um comando no
     * Redis a cada segundo.
     */
    private renewDelayMs;
}
