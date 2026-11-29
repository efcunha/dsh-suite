import { type ResolvedDockerConfig } from './config.js';
import { type ProcessRunner } from './exec.js';
import { type DockerApprovalPolicy } from './approval.js';
export interface ContentBlock {
    type: 'text';
    text: string;
}
export interface DockerToolDefinition {
    name: string;
    description: string;
    parameters: {
        type: 'object';
        properties: Record<string, unknown>;
        required?: string[];
    };
    output: {
        schema: Record<string, unknown>;
        render(args: unknown, value: unknown): ContentBlock[];
    };
    isConcurrencySafe?(args?: unknown): boolean;
    execute(args: unknown, exec: unknown): Promise<unknown>;
    timeoutMs?: number;
}
/**
 * Traduz o stderr original do docker em uma linha de «próximo passo» executável.
 *
 * Antes, uma saída não zero só avisava «confirme se o docker está disponível (docker version)»: daemon parado,
 * permissão insuficiente, nome de contêiner errado e porta em conflito ficavam idênticos, e o usuário só podia tentar de novo.
 * A saída original é preservada; aqui acrescentamos apenas a causa e a ação mais prováveis.
 */
export declare function dockerErrorHint(text: string): string | undefined;
/** Monta as sete definições de ferramenta. */
export declare function buildDockerTools(config: ResolvedDockerConfig, runner: ProcessRunner, policyOf?: (execution: unknown) => DockerApprovalPolicy): DockerToolDefinition[];
