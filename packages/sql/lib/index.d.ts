/**
 * dsh-sql — plugin de ferramentas de banco de dados de nível engenharia (metade node; a
 * configuração vem do cordis.patch.yml).
 *
 * O plugin exporta apply(ctx, config): registra seis ferramentas voltadas ao modelo (sql_list /
 * sql_query / sql_exec / sql_schema / sql_stats / sql_health), com suporte aos três motores
 * SQLite / MySQL / PostgreSQL e a múltiplas conexões.
 * sql_exec passa por padrão pelo gate de aprovação do host (alinhado à aprovação de envio do
 * dsh-email); o modo readOnly global ou por conexão pode desabilitar a escrita.
 *
 * @module dsh-sql
 */
import { type SqlConfig } from './config.js';
import { type SqlToolDefinition } from './tools.js';
import { type ApprovalContext } from './approval.js';
/** Injeção do serviço cordis: apply usa ctx.tools, por isso a declaração explícita é necessária. */
export declare const Config: import("./host-config.js").HostSchemaNode<SqlConfig>;
export declare const name = "sql";
export declare const inject: string[];
/** Resultado da decisão do `tools/pre-execute` do Harness. */
type SqlPreToolDecision = {
    kind: 'allow';
} | {
    kind: 'deny';
    reason: string;
} | {
    kind: 'ask';
    reason?: string;
};
/** Campos de execução de ferramenta do alpha.5 que a política de aprovação precisa ler. */
interface SqlToolExecution {
    readonly name: string;
    readonly arguments: unknown;
}
/** Listener waterfall de `tools/pre-execute` do Harness. */
type SqlPreExecuteListener = (exec: SqlToolExecution, next: () => Promise<SqlPreToolDecision>) => Promise<SqlPreToolDecision>;
/** Superfície mínima de ctx exigida pelo plugin. */
export interface SqlPluginContext extends ApprovalContext {
    tools: {
        register(definition: SqlToolDefinition): () => void;
    };
    fiber?: {
        entry?: {
            options?: {
                id?: string;
            };
        };
    };
    settings?: unknown;
    inject?(deps: readonly string[], callback: (ctx: any) => void): unknown;
    effect?(effect: () => (() => unknown) | void, label?: string): unknown;
    on(event: 'tools/pre-execute', listener: SqlPreExecuteListener): () => void;
    on(event: 'dispose', listener: () => void): () => void;
}
/**
 * Entrada do plugin: resolve a configuração, constrói as seis ferramentas e injeta o gate de
 * aprovação em sql_exec.
 */
export declare function apply(ctx: SqlPluginContext, config?: SqlConfig | null): void;
export * from './adapters.js';
export * from './config.js';
export { liveConfig, createVolatile, HostValidationError, type HostSchemaNode, type HostSchemaMeta, type VolatileRef } from './host-config.js';
export * from './tools.js';
export * from './web.js';
