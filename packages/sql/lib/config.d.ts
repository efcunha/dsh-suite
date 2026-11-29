/**
 * Resolução de configuração do dsh-sql: definição de múltiplas conexões, limite de linhas,
 * modo somente leitura, política de aprovação de escrita e mascaramento de colunas sensíveis.
 *
 * @module dsh-sql/config
 */
/** Opções de TLS/SSL da conexão de banco de dados. */
export type SqlSslOption = boolean | 'disable' | 'allow' | 'prefer' | 'require' | 'verify-ca' | 'verify-full' | {
    rejectUnauthorized?: boolean;
    ca?: string;
};
/** Padrões internos de correspondência de colunas sensíveis usados com redactColumns: true (correspondência de substring sem diferenciar maiúsculas de minúsculas). */
export declare const DEFAULT_REDACT_COLUMN_PATTERNS: readonly string[];
/** Uma conexão de banco de dados (configuração em linha). */
export interface SqlConnectionConfig {
    name: string;
    engine: 'sqlite' | 'mysql' | 'postgres';
    file?: string;
    url?: string;
    host?: string;
    port?: number;
    user?: string;
    password?: string;
    database?: string;
    readOnly?: boolean;
    ssl?: SqlSslOption;
}
/** Referência de tabela resolvida (schema opcional + nome da tabela). */
export interface ParsedTableRef {
    schema?: string;
    table: string;
}
/** Configuração em linha do plugin. */
export interface SqlConfig {
    connections?: SqlConnectionConfig[];
    maxRows?: number;
    readOnly?: boolean;
    writeApproval?: boolean;
    queryTimeoutMs?: number;
    execTimeoutMs?: number;
    redactColumns?: boolean | string[];
}
/** Configuração resolvida. */
export interface ResolvedSqlConfig {
    connections: SqlConnectionConfig[];
    maxRows: number;
    readOnly: boolean;
    writeApproval: boolean;
    queryTimeoutMs: number;
    execTimeoutMs: number;
    redactColumns: string[];
    /** true quando connections não é configurado explicitamente (fallback automático para o SQLite interno :memory:). */
    implicitMemoryDefault?: boolean;
}
/**
 * Corresponde as colunas do resultado com a lista de padrões de mascaramento e retorna o conjunto
 * dos índices de coluna (base 0) que corresponderam. Aceita expressões regulares `/pattern/` e
 * `/pattern/flags` (flags `i` / `u`) e correspondência de substring sem diferenciar maiúsculas
 * de minúsculas.
 */
export declare function matchRedactedColumns(columns: readonly string[], patterns: readonly string[]): Set<number>;
/** Nome da variável de ambiente da senha da conexão: DSH_SQL_PASSWORD_<NAME em maiúsculas>. */
export declare function passwordEnvName(name: string): string;
/**
 * Resolve e valida a configuração; sem conexões, fornece uma conexão SQLite em memória como padrão.
 */
export declare function resolveConfig(config: SqlConfig | undefined | null, env?: NodeJS.ProcessEnv): ResolvedSqlConfig;
/** Valida nome de tabela/identificador para impedir injeção em instruções de schema. */
export declare function assertIdentifier(name: string, label: string): string;
/**
 * Resolve e valida uma referência de tabela (aceita `table`, `schema.table`, hífens, Unicode,
 * identificadores com aspas duplas e crases). Rejeita string vazia, NUL/caracteres de controle,
 * ponto e vírgula ou marcadores de comentário sem aspas, segmentos vazios e caminhos pontilhados
 * com mais de dois segmentos.
 */
export declare function parseTableRef(input: string, label?: string): ParsedTableRef;
