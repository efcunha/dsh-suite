/**
 * Backend HTTP do painel de configurações do dsh-sql: expõe a rota autenticada /api e a rota legada de loopback /_dsh.
 *
 * Responsabilidades:
 * - Devolver um snapshot seguro da configuração ativa (nunca retorna senhas em texto claro nem credenciais da URL original);
 * - Suportar inclusão/alteração/exclusão de conexões, teste de conectividade somente leitura (adaptador temporário + tempo limite de 8s + close garantido) e salvamento das proteções;
 * - Persistir a configuração pelo serviço settings do host (mutate / update / replace); após a escrita, a referência ativa e o número de revisão entram em vigor imediatamente.
 *
 * @module dsh-sql/web
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { type AdapterOptions, type DatabaseAdapter } from './adapters.js';
import { type SqlConfig, type SqlConnectionConfig, type SqlSslOption } from './config.js';
/** Rota de conexão autenticada do host DSH 0.2.2+. */
export declare const SQL_API_ROUTE = "/api/dsh-sql/settings";
/** Rota de compatibilidade de loopback do webServer legado do host. */
export declare const SQL_SETTINGS_ROUTE = "/_dsh/dsh-sql/settings";
/** Visão mascarada de uma conexão retornada pelo painel de configurações (nunca contém senha em texto claro nem a url original). */
export interface SqlSettingsConnectionView {
    name: string;
    engine: 'sqlite' | 'mysql' | 'postgres';
    file?: string;
    host?: string;
    port?: number;
    user?: string;
    database?: string;
    readOnly: boolean;
    ssl?: SqlSslOption;
    hasPassword: boolean;
    passwordSource: 'config' | 'env' | 'none';
    passwordEnvVar: string;
}
/** Visão das proteções de segurança retornada pelo painel de configurações. */
export interface SqlSettingsGuardrailsView {
    maxRows: number;
    readOnly: boolean;
    writeApproval: boolean;
    queryTimeoutMs: number;
    execTimeoutMs: number;
    redactMode: 'off' | 'builtin' | 'custom';
    redactColumns: string[];
}
/** Snapshot completo das configurações retornado por GET / POST. */
export interface SqlSettingsSnapshot {
    revision: string;
    writable: boolean;
    implicitMemoryDefault: boolean;
    connections: SqlSettingsConnectionView[];
    guardrails: SqlSettingsGuardrailsView;
}
/** Resultado de um teste de conectividade. */
export type SqlSettingsTestResult = {
    ok: true;
    durationMs: number;
    tableCount?: number;
} | {
    ok: false;
    durationMs: number;
    error: string;
};
/** Entrada de conexão em rascunho nos pedidos de salvamento/teste de conexão. */
export interface SqlSettingsConnectionInput {
    name?: string;
    engine?: 'sqlite' | 'mysql' | 'postgres' | string;
    file?: string;
    url?: string;
    host?: string;
    port?: number | string | null;
    user?: string;
    password?: string;
    database?: string;
    readOnly?: boolean;
    ssl?: SqlSslOption | null | '';
}
/** Operação única de settings.mutate do host. */
export interface SqlSettingsMutateOp {
    op: 'set';
    path: string[];
    value: unknown;
}
/** Descritor de uma linha retornado por settings.describe() do host. */
export interface SqlHostSettingsDescriptor {
    ns?: string;
    revision?: number;
    user?: Record<string, unknown>;
    base?: Record<string, unknown>;
    value?: Record<string, unknown>;
}
/** Superfície mínima de duck typing do serviço settings do host. */
export interface SqlHostSettingsProvider {
    readonly writable?: boolean;
    describe?(): SqlHostSettingsDescriptor[] | undefined;
    mutate?(ns: string, ops: SqlSettingsMutateOp[], expectedRevision?: number): Promise<unknown>;
    update?(ns: string, patch: Record<string, unknown>, expectedRevision?: number): Promise<unknown>;
    replace?(ns: string, doc: Record<string, unknown>, expectedRevision?: number): Promise<unknown>;
    configure?(options: {
        auto?: boolean;
    }, fiber?: unknown): unknown;
}
/** Contexto mínimo de plugin exigido pelo backend de configurações. */
export interface SqlSettingsContext {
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
/** Sobrescritas opcionais de dependências ao criar o backend de configurações (para testes e extensão). */
export interface SqlSettingsBackendOptions {
    env?: NodeJS.ProcessEnv;
    entryId?: string;
    writable?: () => boolean;
    getProvider?: () => SqlHostSettingsProvider | undefined;
    testTimeoutMs?: number;
    createAdapter?: (connection: SqlConnectionConfig, options?: AdapterOptions) => DatabaseAdapter;
}
/** Exceção do backend de configurações com status HTTP e código de erro legível por máquina. */
export declare class SqlSettingsError extends Error {
    readonly status: number;
    readonly code: string;
    constructor(message: string, status?: number, code?: string);
}
/** Interface da instância do backend de configurações. */
export interface SqlSettingsBackend {
    snapshot(): SqlSettingsSnapshot;
    fetch(request: Request): Promise<Response>;
    handle(req: IncomingMessage, res: ServerResponse): Promise<void>;
}
/**
 * Constrói o backend do painel de configurações do dsh-sql: expõe snapshot(), fetch(Request) e handle(req, res).
 */
export declare function createSqlSettingsBackend(ctx: SqlSettingsContext | null | undefined, config?: SqlConfig | null | (() => SqlConfig | null | undefined), options?: SqlSettingsBackendOptions): SqlSettingsBackend;
/**
 * Monta as rotas de configurações no connection (/api/dsh-sql/settings) e no webServer (/_dsh/dsh-sql/settings) do host.
 * Retorna a função de limpeza que desmonta todas as rotas.
 */
export declare function installSqlSettingsWeb(ctx: {
    inject?: Function;
} | null | undefined, backend: SqlSettingsBackend): () => void;
