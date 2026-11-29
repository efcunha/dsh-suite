/**
 * Ferramentas extras: secure_baseline (aceitação de linha de base) e
 * secure_deps (SBOM-lite).
 *
 * @module dsh-code-security/extra
 */
import { type ResolvedSecureConfig } from './config.js';
import type { SecureToolDefinition } from './tools.js';
import type { ProcessRunner } from './runner.js';
export declare function buildExtraTools(cfg: ResolvedSecureConfig, cwd: string, signal?: AbortSignal, runner?: ProcessRunner): SecureToolDefinition[];
