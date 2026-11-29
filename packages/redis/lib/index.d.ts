/**
 * dsh-redis — plugin de cache e datastore Redis para o DeepSeek Harness.
 *
 * O plugin expõe o serviço `ctx.redis` (superfície plana de operações + lock distribuído) e
 * registra treze ferramentas voltadas ao modelo. As escritas são protegidas por três camadas
 * independentes: o modo somente leitura (global e por conexão), a aprovação de escrita e o
 * bloqueio das ferramentas destrutivas.
 *
 * A configuração vem do cordis.patch.yml e é marcada como volatile no host: salvar no painel de
 * configurações passa a valer imediatamente, com rotação do pool apenas das conexões que mudaram.
 *
 * @module dsh-redis
 */
import { type RedisConfig } from './config.js';
import { type RedisToolDefinition } from './tools.js';
import { type ApprovalContext } from './approval.js';
/** Injeção do serviço de ferramentas do host. */
export declare const inject: string[];
/** Nome do plugin no registro do host (diagnóstico). */
export declare const name = "redis";
/** Esquema de configuração do host (usado por "Configurações → Plugins → Redis"). */
export declare const Config: import("./host-config.js").HostSchemaNode<RedisConfig>;
/** Decisão do waterfall `tools/pre-execute` do host. */
type RedisPreToolDecision = {
    kind: 'allow';
} | {
    kind: 'deny';
    reason: string;
} | {
    kind: 'ask';
    reason?: string;
};
/** Campos de execução de ferramenta lidos pela política de aprovação. */
interface RedisToolExecution {
    readonly name: string;
    readonly arguments: unknown;
}
/** Listener waterfall de `tools/pre-execute` do host. */
type RedisPreExecuteListener = (exec: RedisToolExecution, next: () => Promise<RedisPreToolDecision>) => Promise<RedisPreToolDecision>;
/** Superfície mínima de ctx exigida pelo plugin. */
export interface RedisPluginContext extends ApprovalContext {
    tools: {
        register(definition: RedisToolDefinition): () => void;
        /**
         * Guard monotônico do host: uma negação aqui não pode ser revertida por nenhum listener
         * registrado depois. Ausente em hosts mais antigos — nesse caso, as mesmas negações ficam no
         * `tools/pre-execute`.
         */
        guard?(guard: (execution: unknown) => string | undefined): (() => void) | void;
    };
    fiber?: {
        entry?: {
            options?: {
                id?: string;
            };
        };
    };
    provide?<T>(key: string, value: T): () => void;
    settings?: unknown;
    inject?(deps: readonly string[], callback: (ctx: any) => void): unknown;
    effect?(effect: () => (() => unknown) | void, label?: string): unknown;
    on(event: 'tools/pre-execute', listener: RedisPreExecuteListener): () => void;
    on(event: 'dispose', listener: () => void): () => void;
}
/**
 * Entrada do plugin: resolve a configuração, monta os serviços por conexão, registra as
 * ferramentas e instala o gate de aprovação das escritas.
 */
export declare function apply(ctx: RedisPluginContext, config?: RedisConfig | null): void;
export * from './config.js';
export * from './types.js';
export * from './service.js';
export * from './registry.js';
export * from './tools.js';
export * from './web.js';
export { liveConfig, createVolatile, HostValidationError, type HostSchemaNode, type HostSchemaMeta, type VolatileRef } from './host-config.js';
