/**
 * Camada de adaptação do Config Schema do host e da referência viva liveConfig, sem dependências
 * externas (compatível com @deepseek-ai/schemastery 3.18+ e com o protocolo Volatile do
 * @deepseek-ai/cosmokit).
 *
 * A implementação genérica (o construtor `z`, o resolvedor de volatile e o `liveConfig`) é a mesma
 * usada pelo dsh-sql neste repositório: ela foi mantida em cópia de propósito, para que nenhum
 * plugin dependa do outro em tempo de execução e o pacote publicado continue autocontido.
 *
 * Função:
 *   1. Fazer o DSH nativo "Configurações → Plugins → Redis" renderizar automaticamente o formulário
 *      visual de conexões e proteções, habilitando o mascaramento da senha (role('secret'));
 *   2. Marcar os campos de configuração de nível superior com volatile(): depois que o usuário salva
 *      no painel de configurações, as mudanças passam a valer imediatamente pela referência viva,
 *      com rotação automática do pool das conexões alteradas, sem reiniciar o DSH;
 *   3. Não introduzir nenhuma dependência npm extra no package.json: o build offline é 100%
 *      autocontido.
 *
 * @module dsh-redis/host-config
 */
import type { RedisConfig } from './config.js';
declare const kCheckedVolatile: unique symbol;
export interface HostSchemaMeta {
    default?: unknown;
    required?: boolean;
    volatile?: boolean;
    disabled?: boolean;
    collapse?: boolean;
    hidden?: boolean;
    loose?: boolean;
    role?: string;
    extra?: unknown;
    link?: string;
    description?: string | Record<string, string>;
    comment?: string;
    pattern?: {
        source: string;
        flags?: string;
    };
    max?: number;
    min?: number;
    step?: number;
}
export interface HostSchemaOptions {
    autofix?: boolean;
    ignore?: (data: unknown, schema: HostSchemaNode) => boolean;
    path?: Array<string | number | symbol>;
    [kCheckedVolatile]?: boolean;
}
export interface VolatileRef<T = unknown> {
    get(): T;
}
export interface HostSchemaNode<T = unknown> {
    (data?: unknown, options?: HostSchemaOptions): T;
    readonly uid: number;
    type: string;
    meta: HostSchemaMeta;
    dict?: Record<string, HostSchemaNode>;
    inner?: HostSchemaNode;
    list?: HostSchemaNode[];
    value?: unknown;
    readonly '~standard': {
        version: 1;
        vendor: 'schemastery';
        validate: (value: unknown) => {
            value: unknown;
        } | {
            issues: Array<{
                message: string;
                path?: Array<string | number | symbol>;
            }>;
        };
    };
    toJSON(): unknown;
    toString(inline?: boolean): string;
    simplify(value?: unknown): unknown;
    i18n(messages: Record<string, unknown>): HostSchemaNode<T>;
    extra(key: keyof HostSchemaMeta, value: unknown): HostSchemaNode<T>;
    role(role: string, extra?: unknown): HostSchemaNode<T>;
    description(text: string | Record<string, string>): HostSchemaNode<T>;
    comment(text: string): HostSchemaNode<T>;
    link(url: string): HostSchemaNode<T>;
    default(value: unknown): HostSchemaNode<T>;
    min(value: number): HostSchemaNode<T>;
    max(value: number): HostSchemaNode<T>;
    step(value: number): HostSchemaNode<T>;
    pattern(regexp: RegExp): HostSchemaNode<T>;
    volatile(): HostSchemaNode<VolatileRef<T>>;
    required(value?: boolean): HostSchemaNode<T>;
    hidden(value?: boolean): HostSchemaNode<T>;
    disabled(value?: boolean): HostSchemaNode<T>;
    collapse(value?: boolean): HostSchemaNode<T>;
    loose(value?: boolean): HostSchemaNode<T>;
    set(key: string, value: HostSchemaNode): HostSchemaNode<T>;
    push(value: HostSchemaNode): HostSchemaNode<T>;
}
export declare class HostValidationError extends TypeError {
    readonly options: HostSchemaOptions;
    name: string;
    constructor(message: string, options?: HostSchemaOptions);
    static is(error: unknown): error is HostValidationError;
}
export declare function createVolatile<T>(value: T): VolatileRef<T>;
export declare const z: {
    string: () => HostSchemaNode<string>;
    number: () => HostSchemaNode<number>;
    boolean: () => HostSchemaNode<boolean>;
    const: <const V extends string | number | boolean>(value: V) => HostSchemaNode<V>;
    union: <T = unknown>(list: readonly unknown[]) => HostSchemaNode<T>;
    array: <T = unknown>(inner: HostSchemaNode<T>) => HostSchemaNode<T[]>;
    object: <T extends object = Record<string, unknown>>(dict: Record<string, HostSchemaNode>) => HostSchemaNode<T>;
    ValidationError: typeof HostValidationError;
};
export declare const Config: HostSchemaNode<RedisConfig>;
/**
 * Visão de referência viva: compatível tanto com a referência viva { get() } do DSH >=0.1.7 quanto
 * com objetos simples passados por hosts/testes antigos.
 */
export declare function liveConfig<T extends object>(config: T): T;
export {};
