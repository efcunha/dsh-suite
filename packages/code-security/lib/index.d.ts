/**
 * dsh-code-security —— plugin de revisão de segurança de código por IA (node,
 * configuração via cordis.patch.yml).
 *
 * O plugin exporta apply(ctx, config): registra as dez ferramentas
 * secure_scan / secure_diff / secure_fix_verify / secure_report / secure_export /
 * secure_baseline / secure_deps / secure_policy_show / secure_policy_set /
 * secure_health. As regras embutidas e os motores locais opcionais compartilham
 * a mesma redação, o mesmo estado de cobertura e a mesma linha de base; os
 * subprocessos rodam pelo serviço oficial, e o painel de configurações e a
 * verificação automática são montados sob demanda.
 *
 * @module dsh-code-security
 */
import { type SecureConfig } from './config.js';
import { type SubprocessSpawnLike } from './runner.js';
import { type SecureToolDefinition } from './tools.js';
export declare const name = "code-security";
export declare const inject: string[];
export interface SecurePluginContext {
    subprocess: {
        spawn: SubprocessSpawnLike;
    };
    tools: {
        register(definition: SecureToolDefinition): () => void;
    };
    effect?(fn: () => (() => unknown) | void): unknown;
    on?(event: string, listener: (...args: any[]) => unknown, options?: {
        prepend?: boolean;
    }): (() => void) | void;
    inject?(services: string[], callback: (ctx: any) => void): unknown;
}
export declare function apply(ctx: SecurePluginContext, config?: SecureConfig | null): void;
export * from './config.js';
export * from './deps.js';
export * from './diff.js';
export * from './policy.js';
export * from './remote.js';
export * from './rules.js';
export * from './runner.js';
export * from './scanner.js';
export * from './state.js';
export * from './extra.js';
export * from './tools.js';
export * from './engines.js';
export * from './audit.js';
export * from './privacy.js';
export * from './workbench.js';
export * from './automatic.js';
