/**
 * Varredura incremental do git diff: apenas as linhas adicionadas do unified
 * diff são interpretadas e mapeadas para os números de linha do arquivo novo.
 *
 * @module dsh-code-security/diff
 */
import type { Finding } from './scanner.js';
import type { SecurePolicy } from './policy.js';
import type { ProcessRunner } from './runner.js';
export interface DiffLine {
    line: number;
    text: string;
}
export interface DiffFile {
    file: string;
    added: DiffLine[];
    context?: DiffLine[];
}
export interface DiffScanResult {
    base: string;
    filesChanged: number;
    filesScanned: number;
    filesSkipped: number;
    addedLines: number;
    findings: Finding[];
    diff: string;
}
/**
 * Neutraliza os hooks executáveis da configuração do próprio repositório.
 *
 * `-c core.fsmonitor=false`: caso contrário, `git diff` / `git ls-files --others`
 * executariam o comando fsmonitor definido em `.git/config` do repositório
 * varrido.
 */
export declare const GIT_SAFE_CONFIG_ARGS: readonly string[];
/** Executa o git diff (por padrão HEAD, ou seja, mudanças não commitadas do workspace). */
export declare function runGitDiff(runner: ProcessRunner, cwd: string, base: string, target?: string, timeoutMs?: number, staged?: boolean): Promise<string>;
/** Analisa o unified diff e devolve, por arquivo, as linhas adicionadas e seus novos números de linha. */
export declare function parseDiff(diff: string, cwd: string): DiffFile[];
/** Aplica as regras de varredura às linhas adicionadas do diff. */
export declare function scanDiff(diff: string, cwd: string, policy: SecurePolicy): DiffScanResult;
