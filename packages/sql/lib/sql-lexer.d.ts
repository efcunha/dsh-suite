/**
 * Remoção de ruído léxico de SQL, divisão de instruções, asserção de somente leitura
 * e resumo de scripts de escrita.
 *
 * Percorre comentários, strings, identificadores entre aspas e separadores de ponto e vírgula
 * conforme as regras léxicas reais dos engines SQLite / MySQL / PostgreSQL, evitando que
 * concatenação de comentários ou escapes de aspas desalinhados escondam instruções seguintes.
 *
 * @module dsh-sql/sql-lexer
 */
/** Os três engines que a validação léxica precisa distinguir. */
export type SqlEngine = 'sqlite' | 'mysql' | 'postgres';
/** Tipo de risco crítico de operação de escrita. */
export type WriteRiskKind = 'drop' | 'truncate' | 'delete_without_where' | 'update_without_where';
/** Aviso de risco crítico correspondente a uma única instrução de escrita. */
export interface WriteRiskWarning {
    statementIndex: number;
    kind: WriteRiskKind;
    message: string;
}
/**
 * Remove strings, identificadores entre aspas e comentários, preservando as palavras-chave SQL reais e os pontos e vírgulas.
 * Os trechos removidos sempre são substituídos por espaço em branco, evitando que tokens adjacentes se colem.
 */
export declare function stripSqlNoise(sql: string, engine?: SqlEngine): string;
/**
 * Divide o script SQL nos pontos e vírgulas de nível superior conforme a léxica do engine e retorna
 * a lista de instruções originais sem espaços nas pontas (segmentos vazios e de puro comentário
 * são ignorados automaticamente).
 */
export declare function splitSqlStatements(sql: string, engine?: SqlEngine): string[];
/**
 * Valida uma consulta somente leitura: início na allowlist após a remoção de ruído léxico,
 * varredura de palavras-chave de escrita, instrução única e allowlist de PRAGMA.
 *
 * `engine` define as regras de dialeto para barra invertida, comentários e aspas; quando omitido,
 * a validação usa a semântica mais conservadora. No engine MySQL, como não é possível prever se a
 * sessão habilitou `ANSI_QUOTES`, trechos entre aspas duplas que contenham `\"` são validados nos
 * dois modos; se qualquer modo detectar múltiplas instruções ou palavra-chave de escrita, a consulta é recusada.
 */
export declare function assertReadQuery(sql: string, engine?: SqlEngine): string;
/**
 * Indica se uma consulta somente leitura é elegível à paginação por cursor/subconsulta
 * (`SELECT` / `WITH` / `VALUES` / `TABLE`).
 *
 * Retorna `true` apenas para uma única consulta de conjunto de resultados somente leitura; para
 * `EXPLAIN` / `SHOW` / `DESCRIBE` / `DESC` / `PRAGMA`, string vazia, múltiplas instruções e qualquer
 * SQL que contenha palavra-chave de escrita, `INTO` ou cláusula de bloqueio de linha, retorna `false` por precaução.
 */
export declare function isCursorEligibleQuery(sql: string, engine?: SqlEngine): boolean;
/**
 * Varre instruções de alto risco em um script de escrita: `DROP`, `TRUNCATE` e `DELETE` / `UPDATE`
 * sem condição `WHERE` de nível superior.
 *
 * Primeiro divide as instruções conforme o dialeto e remove comentários, strings e identificadores
 * entre aspas; em seguida colapsa os blocos de parênteses de nível superior, evitando que comentários,
 * literais forjados ou um `WHERE` dentro de CTE/subconsulta mascarem uma alteração ou exclusão da tabela inteira.
 */
export declare function analyzeWriteRisks(sql: string, engine?: SqlEngine): WriteRiskWarning[];
/**
 * Condensa um script de escrita em um resumo legível para o cartão de aprovação.
 *
 * Ponto-chave: depois de dividir conforme o dialeto, lista cada instrução individualmente e destaca
 * no início os avisos de risco crítico e a contagem por tipo de instrução. Mesmo que o corpo do
 * script seja omitido, um DROP / DELETE na segunda instrução ou na enésima não desaparece do texto de aprovação.
 */
export declare function summarizeWriteScript(sql: string, engine?: SqlEngine): string;
