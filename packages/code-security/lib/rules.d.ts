/**
 * Biblioteca determinística de regras de segurança. Cada regra reporta apenas
 * padrões factuais, sem sugestões de correção.
 *
 * @module dsh-code-security/rules
 */
import type { Severity } from './config.js';
export type Language = 'javascript' | 'python' | 'go' | 'java' | 'ruby' | 'php' | 'shell' | 'yaml' | 'dockerfile' | 'json' | 'env' | 'any';
export interface SecurityRule {
    id: string;
    title: string;
    cwe: string;
    severity: Severity;
    confidence: 'high' | 'medium' | 'low';
    languages: Language[];
    patterns: RegExp[];
    message: string;
    fileLevel?: boolean;
}
export declare const RULES: readonly SecurityRule[];
/** Categorias de regra: usadas na agregação e na ordenação do relatório. */
export declare function ruleCategory(ruleId: string): string;
export declare function languageForFile(file: string): Language;
