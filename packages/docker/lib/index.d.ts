/**
 * dsh-docker —— plugin de ferramentas de gerenciamento de contêineres (node, configuração via cordis.patch.yml).
 *
 * O plugin exporta apply(ctx, config): registra sete ferramentas voltadas ao modelo (docker_ps / docker_logs /
 * docker_images / docker_inspect / docker_exec / docker_manage / docker_health). A execução de processos usa o serviço subprocess oficial do DSH
 * (argv em array, sem shell), e docker_exec e o docker_manage destrutivo passam por padrão pela porta de aprovação do host. Zero dependências de runtime.
 *
 * @module dsh-docker
 */
import { type DockerConfig } from './config.js';
import { type SubprocessSpawnLike } from './exec.js';
import { type DockerToolDefinition } from './tools.js';
import { type DockerApprovalService } from './approval.js';
/** Injeção de serviços do cordis: o apply usa ctx.subprocess e ctx.tools. */
export declare const name = "docker";
export declare const inject: string[];
/** Resultado da decisão do `tools/pre-execute` do Harness. */
type DockerPreToolDecision = {
    kind: 'allow';
} | {
    kind: 'deny';
    reason: string;
} | {
    kind: 'ask';
    reason?: string;
};
/** Campos da execução da ferramenta que a política de aprovação precisa ler. */
interface DockerToolExecution {
    readonly name: string;
    readonly arguments: unknown;
}
/** Listener do waterfall `tools/pre-execute` do Harness. */
type DockerPreExecuteListener = (exec: DockerToolExecution, next: () => Promise<DockerPreToolDecision>) => Promise<DockerPreToolDecision>;
/** Superfície mínima de ctx que o plugin precisa. */
export interface DockerPluginContext {
    approval?: DockerApprovalService;
    get?(name: string): unknown;
    subprocess: {
        spawn: SubprocessSpawnLike;
    };
    tools: {
        register(definition: DockerToolDefinition): () => void;
    };
    effect?(effect: () => () => void, label?: string): unknown;
    on(event: 'tools/pre-execute', listener: DockerPreExecuteListener): () => void;
    on(event: 'dispose', listener: () => void): () => void;
}
/**
 * Entrada do plugin: resolve a configuração, encapsula os executores e registra as sete ferramentas; injeta a porta de aprovação no docker_exec e no docker_manage destrutivo.
 */
export declare function apply(ctx: DockerPluginContext, config?: DockerConfig | null): void;
export * from './args.js';
export * from './config.js';
export * from './exec.js';
export * from './parse.js';
export * from './remote.js';
export * from './tools.js';
export * from './approval.js';
