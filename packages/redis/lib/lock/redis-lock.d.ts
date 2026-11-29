import type { RedisLockConfig } from '../config.js';
import type { OpsContext } from '../operations/context.js';
import { type LockToken, type TimeUnit, type WithLockOptions } from '../types.js';
import { LockRegistry } from './registry.js';
import { type WatchdogLogger } from './watchdog.js';
/** Lock distribuído do dsh-redis. */
export declare class RedisLock {
    readonly registry: LockRegistry;
    private readonly watchdog;
    private readonly cfg;
    private readonly ctx;
    constructor(ctx: OpsContext, cfg: RedisLockConfig, logger?: WatchdogLogger);
    /** Tenta adquirir o lock uma vez; devolve o token (acompanhado pela rotina) ou null. */
    tryLock(key: string, ttl?: number, unit?: TimeUnit): Promise<LockToken | null>;
    /** Adquire o lock com retentativas enquanto ele estiver ocupado. */
    tryLockWithRetry(key: string, ttl: number, retryInterval: number, retryCount: number, unit?: TimeUnit): Promise<LockToken | null>;
    /**
     * Executa `fn` segurando o lock; sempre libera no `finally`.
     * A rotina de renovação mantém o lock vivo durante toda a execução de `fn`.
     */
    withLock<T>(key: string, fn: () => Promise<T>, opts?: WithLockOptions): Promise<T>;
    /**
     * Liberação atômica com conferência do token.
     *
     * A entrada sai do registro **antes** do script Lua: se saísse depois, a rotina de renovação
     * poderia tirar um retrato do registro enquanto a chave ainda existia, tentar renová-la depois
     * da liberação e concluir que o lock foi perdido — disparando `onLost` numa liberação que deu
     * certo.
     */
    unlock(key: string, token: LockToken): Promise<boolean>;
    /** Renovação atômica com conferência do token. */
    renew(key: string, token: LockToken, ttl?: number, unit?: TimeUnit): Promise<boolean>;
    /**
     * Indica se o lock continua sendo deste token.
     *
     * Sem `token`, verifica se o lock está sendo retido por **este processo** — isto é, se existe
     * uma entrada viva no registro para a chave e se o valor no Redis ainda é o token dela.
     */
    isHeldByMe(key: string, token?: LockToken): Promise<boolean>;
    /** Quantidade de locks retidos por este processo. */
    get heldCount(): number;
    /** Inicia a rotina de renovação; devolve um descartador (registre via ctx.effect). */
    startWatchdog(): () => void;
    stopWatchdog(): void;
    /**
     * Desligamento. Por padrão, apenas para de renovar e deixa o TTL expirar, para não apagar um lock
     * cuja região crítica ainda possa estar rodando. Com `releaseOnDispose`, os locks retidos são
     * liberados ativamente.
     */
    dispose(): Promise<void>;
    private renewRaw;
}
