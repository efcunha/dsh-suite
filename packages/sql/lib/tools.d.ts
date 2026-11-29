import { type DatabaseAdapter } from './adapters.js';
import { type ResolvedSqlConfig } from './config.js';
export { analyzeWriteRisks, assertReadQuery, isCursorEligibleQuery, summarizeWriteScript, splitSqlStatements, stripSqlNoise, type SqlEngine, type WriteRiskKind, type WriteRiskWarning, } from './sql-lexer.js';
/** Bloco de conteúdo visível para o modelo. */
export interface ContentBlock {
    type: 'text';
    text: string;
}
/** Definição bruta de ferramenta registrada em ctx.tools.register. */
export interface SqlToolDefinition {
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
 * Converte o erro bruto do driver/conexão em uma linha acionável de "próximo passo".
 *
 * Antes, sql_list / sql_health / sql_query entregavam o texto original do driver
 * (ECONNREFUSED, ER_ACCESS_DENIED_ERROR, SQLITE_CANTOPEN…) ao usuário: quem sabia
 * corrigir entendia, quem não sabia apenas tentava repetidamente. Aqui acrescentamos
 * só uma linha de dica; o texto original do erro é sempre preservado.
 */
export declare function connectionErrorHint(message: string): string | undefined;
/** Acrescenta uma linha de "próximo passo" ao erro; se não reconhecer, devolve como está para não transformar erro de asserção em problema de conexão. */
export declare function annotateError(error: unknown): Error;
/** Converte o resultado da consulta em tabela Markdown no estilo GitHub. */
export declare function toMarkdownTable(columns: string[], rows: unknown[][], maxCellLen?: number): string;
/** Converte o resultado da consulta em texto CSV (escape no estilo RFC 4180). */
export declare function toCsv(columns: string[], rows: unknown[][]): string;
/** Superfície mínima do contexto de execução para aprovação. */
export interface SqlExecGateContext {
    agent?: unknown;
    name?: unknown;
    callId?: unknown;
    signal?: unknown;
}
/** Monta as seis definições de ferramenta; os adapters são criados sob demanda e cacheados pelo nome da conexão em minúsculas, aceitando configuração estática ou getter de referência viva. */
export declare function buildSqlTools(config: ResolvedSqlConfig | (() => ResolvedSqlConfig), policyOf?: (execution: unknown) => 'ask' | 'never' | 'unknown'): {
    tools: SqlToolDefinition[];
    adapters: Map<string, DatabaseAdapter>;
};
