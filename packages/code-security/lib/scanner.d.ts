/**
 * Varredura determinística de segurança: percorre arquivos, aplica as regras
 * por linguagem, detecta chaves por entropia e respeita as isenções em linha.
 *
 * @module dsh-code-security/scanner
 */
import { type Severity } from './config.js';
import { type SecurePolicy } from './policy.js';
export interface Finding {
    endLine?: number;
    fingerprint?: string;
    engine?: 'builtin' | 'betterleaks' | 'semgrep';
    evidence?: 'pattern' | 'dataflow';
    sources?: string[];
    id: string;
    ruleId: string;
    title: string;
    cwe: string;
    severity: Severity;
    confidence: 'high' | 'medium' | 'low';
    file: string;
    line: number;
    snippet: string;
    message: string;
}
export interface ScanResult {
    complete: boolean;
    warnings: string[];
    root: string;
    filesScanned: number;
    filesSkipped: number;
    findings: Finding[];
    durationMs: number;
}
export interface ScanOptions {
    onDocument?: (document: {
        file: string;
        text: string;
    }) => void;
    cwd: string;
    target?: string;
    maxFiles: number;
    maxFileBytes: number;
    policy: SecurePolicy;
    signal?: AbortSignal;
    /** Maximum directory entries visited, including files excluded by policy. */
    maxEntries?: number;
}
export interface LineEntry {
    line: number;
    text: string;
}
/** Aplica as regras às linhas de texto numeradas (compartilhado pela varredura completa e pela varredura incremental do git diff). */
export declare function scanLineSet(entries: LineEntry[], rel: string, policy: SecurePolicy, selectedLines?: ReadonlySet<number>, sanitized?: ReadonlySet<number>): Finding[];
/** Varre o conteúdo de um único arquivo, aplicando as regras por linguagem e por linha. */
export declare function scanText(content: string, file: string, rel: string, policy: SecurePolicy): Finding[];
/** Apply the same exclusions to full scans, directly selected files and diffs. */
export declare function isExcludedPath(rel: string, policy: SecurePolicy): boolean;
/** Varre um diretório ou um único arquivo. */
export declare function scanPath(options: ScanOptions): Promise<ScanResult>;
/** Peso de ordenação por severidade, para que a varredura remota reusar a mesma regra de ordenação. */
export declare function severityRank(severity: Severity): number;
