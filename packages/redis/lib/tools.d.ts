import type { ResolvedRedisConfig } from './config.js';
import type { RedisRegistry } from './registry.js';
/** Bloco de conteúdo visível para o modelo. */
export interface ContentBlock {
    type: 'text';
    text: string;
}
/** Definição bruta de ferramenta registrada em ctx.tools.register. */
export interface RedisToolDefinition {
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
    /**
     * Classificação da ferramenta para o gate de aprovação.
     *
     * A classificação fica na própria definição: o gate nunca classifica por listas paralelas, e a
     * consistência entre a definição e a lista é verificada na montagem (ver `buildRedisTools`).
     */
    kind: RedisToolKind;
}
/** Classificação das ferramentas, usada pelo gate de aprovação. */
export type RedisToolKind = 'read' | 'write' | 'destructive' | 'lock';
/**
 * Ferramentas que alteram dados e exigem confirmação.
 *
 * A classificação fica na própria definição da ferramenta (`kind`), e estes conjuntos são
 * derivados dela. Um conjunto escrito à mão poderia ficar desatualizado quando uma ferramenta nova
 * fosse adicionada — e a ferramenta nova cairia na classificação padrão, que é "escrita".
 */
export declare const REDIS_WRITE_TOOLS: ReadonlySet<string>;
/** Ferramentas que apagam chaves e só são registradas com `tools.allowDestructive` ligado. */
export declare const REDIS_DESTRUCTIVE_TOOLS: ReadonlySet<string>;
/** Primitivas de lock: bloqueadas no modo somente leitura, sem confirmação interativa. */
export declare const REDIS_LOCK_TOOLS: ReadonlySet<string>;
/** Nomes de todas as ferramentas registradas pelo plugin. */
export declare const REDIS_TOOL_NAMES: readonly string[];
/**
 * Indica se o nome pertence a uma ferramenta deste plugin.
 *
 * O gate só age sobre as ferramentas do dsh-redis: as de outras plugins atravessam sem alteração.
 */
export declare function isRedisTool(name: string): boolean;
/**
 * Classifica uma ferramenta de Redis.
 *
 * Falha de forma **fechada**: um nome conhecido do plugin mas não classificado é tratado como
 * escrita, nunca como leitura. Uma ferramenta nova que ninguém classificou deve parar e pedir
 * aprovação, e não passar direto.
 */
export declare function redisToolKind(name: string): RedisToolKind;
/** Converte um texto do modelo em JSON quando o conteúdo é JSON válido. */
export declare function parseToolValue(raw: string): unknown;
/**
 * Converte o erro bruto do driver em uma linha acionável de "próximo passo".
 * O texto original do erro é sempre preservado.
 */
export declare function redisErrorHint(message: string): string | undefined;
/** Acrescenta a linha de "próximo passo" ao erro; se não reconhecer, devolve o erro como está. */
export declare function annotateRedisError(error: unknown): Error;
/**
 * Monta as definições das ferramentas de Redis. O registro mantém os serviços por conexão e a
 * configuração é lida a cada execução, de modo que uma mudança salva no painel entre em vigor
 * imediatamente.
 */
export declare function buildRedisTools(registry: RedisRegistry, getConfig: () => ResolvedRedisConfig): RedisToolDefinition[];
