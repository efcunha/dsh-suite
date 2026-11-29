import type mysql from 'mysql2/promise';
import type pg from 'pg';
import { type SqlConnectionConfig } from './config.js';
/** Resultado da consulta: nomes das colunas + linhas (array de valores, compatível com JSON sem perdas). */
export interface QueryResult {
    columns: string[];
    rows: unknown[][];
}
/** Informações das colunas da tabela. */
export interface ColumnInfo {
    name: string;
    type: string;
    notNull: boolean;
    primaryKey: boolean;
    defaultValue?: string | null;
    comment?: string | null;
    enumValues?: string[];
}
/** Metadados de índice. */
export interface IndexInfo {
    name: string;
    unique: boolean;
    columns: string[];
}
/** Metadados de chave estrangeira. */
export interface ForeignKeyInfo {
    column: string;
    refTable: string;
    refColumn: string;
}
/** Detalhes completos do esquema da tabela (colunas, índices, chaves estrangeiras e comentário da tabela). */
export interface TableSchemaDetail {
    table: string;
    schema?: string;
    comment?: string | null;
    columns: ColumnInfo[];
    indexes: IndexInfo[];
    foreignKeys: ForeignKeyInfo[];
}
/** Opções adicionais de consulta (vinculação de parâmetros, tempo limite no servidor e reutilização de cursor). */
export interface QueryOptions {
    params?: unknown[];
    timeoutMs?: number;
    useCursor?: boolean;
}
/** Opções adicionais de execução de escrita (vinculação de parâmetros e tempo limite). */
export interface ExecOptions {
    params?: unknown[];
    timeoutMs?: number;
}
/** Interface unificada do adaptador. */
export interface DatabaseAdapter {
    engine: 'sqlite' | 'mysql' | 'postgres';
    listTables(signal?: AbortSignal, schema?: string): Promise<string[]>;
    describeTable(table: string, signal?: AbortSignal): Promise<ColumnInfo[]>;
    describeTableDetail?(table: string, signal?: AbortSignal): Promise<TableSchemaDetail>;
    query(sql: string, limit?: number, signal?: AbortSignal, options?: QueryOptions): Promise<QueryResult>;
    exec(sql: string, signal?: AbortSignal, options?: ExecOptions): Promise<number>;
    ping(signal?: AbortSignal): Promise<void>;
    close(): Promise<void>;
}
/** Opções adicionais do adaptador: com readOnly, a restrição de somente leitura é aplicada no próprio banco de dados. */
export interface AdapterOptions {
    readOnly?: boolean;
}
/** Configuração do pool de conexões MySQL (exportada para asserções de teste, sem conexão). */
export declare function mysqlPoolConfig(connection: SqlConnectionConfig): mysql.PoolOptions;
/**
 * Configuração do pool de conexões PostgreSQL. Os parâmetros de inicialização servem apenas como padrão;
 * consultas do usuário ainda exigem uma transação somente leitura separada e não podem depender
 * de ajustes padrão de sessão que podem ser alterados por set_config.
 */
export declare function postgresPoolConfig(connection: SqlConnectionConfig, readOnly?: boolean): pg.PoolConfig;
/** Cria o adaptador conforme a configuração de conexão; readOnly é aplicado na restrição de somente leitura do próprio motor. */
export declare function createAdapter(connection: SqlConnectionConfig, options?: AdapterOptions): DatabaseAdapter;
