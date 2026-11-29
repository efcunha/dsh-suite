/**
 * Dez ferramentas de revisão de segurança orientadas a modelos:
 * secure_scan / secure_diff / secure_fix_verify / secure_report / secure_export /
 * secure_baseline / secure_deps / secure_policy_show / secure_policy_set / secure_health。
 *
 * @module dsh-code-security/tools
 */
import { type ResolvedSecureConfig } from './config.js';
import type { ProcessRunner } from './runner.js';
export interface ContentBlock {
    type: 'text';
    text: string;
}
export interface SecureToolDefinition {
    name: string;
    description: string;
    parameters: {
        type: 'object';
        properties: Record<string, unknown>;
        required?: string[];
        additionalProperties?: boolean;
    };
    output: {
        schema: Record<string, unknown>;
        render(args: unknown, value: unknown): ContentBlock[];
    };
    execute(args: unknown, exec: unknown): Promise<unknown>;
    timeoutMs?: number;
}
/** Reject ambiguous scopes before reading files, running git, or replacing scan state. */
export declare function scanArguments(raw: unknown, allowed?: readonly string[]): Record<string, unknown>;
/**
 * Resolve o escopo da varredura remota: { container, path }; por padrão usa
 * remoteContainer / remotePath da configuração do plugin.
 *
 * O nome do contêiner e o caminho são levados para a linha de comando remota,
 * por isso o formato é validado antes: o nome do contêiner usa um conjunto de
 * caracteres restrito e o caminho deve ser absoluto dentro do contêiner, sem
 * .. nem NUL.
 */
export declare function remoteScope(raw: unknown, cfg: ResolvedSecureConfig): {
    container: string;
    path: string;
} | undefined;
export declare function buildSecureTools(cfg: ResolvedSecureConfig, cwd: string, runner: ProcessRunner): SecureToolDefinition[];
