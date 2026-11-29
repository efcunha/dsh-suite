/**
 * Backend HTTP do painel de configurações do dsh-redis: expõe a rota autenticada /api e a rota
 * legada de loopback /_dsh.
 *
 * Responsabilidades:
 * - Devolver um snapshot seguro da configuração ativa (nunca devolve senhas em texto claro nem a
 *   url original com credenciais);
 * - Suportar inclusão/alteração/exclusão de conexões, teste de conectividade somente leitura
 *   (serviço temporário + PING + tempo limite + descarte garantido) e salvamento das proteções;
 * - Persistir a configuração pelo serviço settings do host (mutate / update / replace); após a
 *   escrita, a referência ativa e o número de revisão entram em vigor imediatamente.
 *
 * @module dsh-redis/web
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { type RedisConfig, type RedisTlsOptions } from './config.js';
/** Rota de conexão autenticada do host DSH 0.2.2+. */
export declare const REDIS_API_ROUTE = "/api/dsh-redis/settings";
/** Rota de compatibilidade de loopback do webServer legado do host. */
export declare const REDIS_SETTINGS_ROUTE = "/_dsh/dsh-redis/settings";
/** Visão mascarada de uma conexão devolvida ao painel (nunca contém senha nem a url original). */
export interface RedisSettingsConnectionView {
    name: string;
    host: string;
    port: number;
    username: string;
    db: number;
    tls: boolean;
    keyPrefix: string;
    readOnly: boolean;
    hasPassword: boolean;
    passwordSource: 'config' | 'env' | 'none';
    passwordEnvVar: string;
}
/** Visão das proteções devolvida ao painel. */
export interface RedisSettingsGuardrailsView {
    readOnly: boolean;
    writeApproval: boolean;
    /** Interruptor geral: false desliga todas as ferramentas de Redis para o modelo. */
    toolsEnabled: boolean;
    allowDestructive: boolean;
    maxKeys: number;
    poolMin: number;
    poolMax: number;
    commandTimeoutMs: number;
}
/** Snapshot completo devolvido por GET / POST. */
export interface RedisSettingsSnapshot {
    revision: string;
    writable: boolean;
    implicitLocalDefault: boolean;
    connections: RedisSettingsConnectionView[];
    guardrails: RedisSettingsGuardrailsView;
}
/** Resultado de um teste de conectividade. */
export type RedisSettingsTestResult = {
    ok: true;
    durationMs: number;
} | {
    ok: false;
    durationMs: number;
    error: string;
};
/** Entrada de conexão em rascunho nos pedidos de salvamento/teste. */
export interface RedisSettingsConnectionInput {
    name?: string;
    url?: string;
    host?: string;
    port?: number | string | null;
    username?: string;
    password?: string;
    db?: number | string | null;
    tls?: boolean | RedisTlsOptions | null;
    keyPrefix?: string;
    readOnly?: boolean;
}
/** Operação única de settings.mutate do host. */
export interface RedisSettingsMutateOp {
    op: 'set';
    path: string[];
    value: unknown;
}
/** Descritor de uma linha devolvida por settings.describe() do host. */
export interface RedisHostSettingsDescriptor {
    ns?: string;
    revision?: number;
    user?: Record<string, unknown>;
    base?: Record<string, unknown>;
    value?: Record<string, unknown>;
}
/** Superfície mínima de duck typing do serviço settings do host. */
export interface RedisHostSettingsProvider {
    readonly writable?: boolean;
    describe?(): RedisHostSettingsDescriptor[] | undefined;
    mutate?(ns: string, ops: RedisSettingsMutateOp[], expectedRevision?: number): Promise<unknown>;
    update?(ns: string, patch: Record<string, unknown>, expectedRevision?: number): Promise<unknown>;
    replace?(ns: string, doc: Record<string, unknown>, expectedRevision?: number): Promise<unknown>;
    configure?(options: {
        auto?: boolean;
    }, fiber?: unknown): unknown;
}
/** Contexto mínimo de plugin exigido pelo backend de configurações. */
export interface RedisSettingsContext {
    get?(name: string): unknown;
    settings?: unknown;
    fiber?: {
        entry?: {
            options?: {
                id?: string;
            };
        };
    };
    inject?(deps: readonly string[], callback: (ctx: any) => void): unknown;
    effect?(effect: () => (() => unknown) | void, label?: string): unknown;
}
/** Sobrescritas opcionais ao criar o backend de configurações (para testes e extensão). */
export interface RedisSettingsBackendOptions {
    env?: NodeJS.ProcessEnv;
    entryId?: string;
    writable?: () => boolean;
    getProvider?: () => RedisHostSettingsProvider | undefined;
    testTimeoutMs?: number;
}
/** Exceção do backend de configurações com status HTTP e código de erro legível por máquina. */
export declare class RedisSettingsError extends Error {
    readonly status: number;
    readonly code: string;
    constructor(message: string, status?: number, code?: string);
}
/** Interface da instância do backend de configurações. */
export interface RedisSettingsBackend {
    snapshot(): RedisSettingsSnapshot;
    fetch(request: Request): Promise<Response>;
    handle(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
/**
 * Constrói o backend do painel de configurações do dsh-redis: expõe snapshot(), fetch(Request) e
 * handle(req, res).
 */
export declare function createRedisSettingsBackend(ctx: RedisSettingsContext | null | undefined, config?: RedisConfig | null | (() => RedisConfig | null | undefined), options?: RedisSettingsBackendOptions): RedisSettingsBackend;
/**
 * Monta as rotas de configurações na connection (/api/dsh-redis/settings) e no webServer
 * (/_dsh/dsh-redis/settings) do host. Devolve a função de limpeza que desmonta todas as rotas.
 */
export declare function installRedisSettingsWeb(ctx: {
    inject?: Function;
} | null | undefined, backend: RedisSettingsBackend): () => void;
