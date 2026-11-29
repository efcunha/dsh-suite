/**
 * Resolução e validação da configuração do dsh-redis: múltiplas conexões, parâmetros do pool,
 * limites do executor, codec de valores, política de lock e proteções de escrita.
 *
 * Toda mensagem de erro é escrita em português do Brasil e explica o próximo passo, no mesmo
 * espírito das mensagens do dsh-sql.
 *
 * @module dsh-redis/config
 */
import type { RejectPolicy, ValueEncoding } from './types.js';
/** Opções de TLS da conexão Redis. */
export interface RedisTlsOptions {
    ca?: string;
    cert?: string;
    key?: string;
    rejectUnauthorized?: boolean;
    [k: string]: unknown;
}
/** Uma conexão Redis (configuração em linha). */
export interface RedisConnectionConfig {
    /** Nome da conexão; usado para trocar entre instâncias e como sufixo da variável de ambiente da senha. */
    name: string;
    /** URI de conexão completa (redis:// / rediss://); quando presente, tem precedência sobre host/port/db. */
    url?: string;
    host?: string;
    port?: number;
    username?: string;
    password?: string;
    /** Banco lógico do Redis (0–15 por padrão). */
    db?: number;
    /** TLS: true (com as opções padrão), false ou um objeto com ca/cert/key/rejectUnauthorized. */
    tls?: boolean | RedisTlsOptions;
    /** Prefixo de namespace aplicado a todas as chaves desta conexão. */
    keyPrefix?: string;
    /** Trava de somente leitura por conexão: bloqueia as ferramentas de escrita nesta conexão. */
    readOnly?: boolean;
}
/** Parâmetros do pool de conexões. */
export interface RedisPoolConfig {
    min: number;
    max: number;
    idleTimeoutMs: number;
    healthCheckMs: number;
}
/** Parâmetros do executor de tarefas (limite de operações em voo). */
export interface RedisExecutorConfig {
    coreSize: number;
    maxSize: number;
    queueCapacity: number;
    timeoutMs: number;
    rejectPolicy: RejectPolicy;
    retry: {
        maxAttempts: number;
        backoffMs: number;
    };
}
/** Codec de valores gravados no Redis. */
export interface RedisCodecConfig {
    value: ValueEncoding;
    /** Grava a dica de tipo (@type) para Date / Map / Set / Buffer, permitindo o round-trip. */
    typeHint: boolean;
}
/** Política do lock distribuído. */
export interface RedisLockConfig {
    defaultTtlMs: number;
    watchdogIntervalMs: number;
    renewAheadMs: number;
    /** Libera ativamente os locks retidos por este processo ao desligar. */
    releaseOnDispose: boolean;
}
/** Configuração das ferramentas visíveis ao modelo. */
export interface RedisToolsConfig {
    enabled: boolean;
    /** Libera as ferramentas destrutivas (redis_del). Desligado por padrão. */
    allowDestructive: boolean;
}
/** Configuração em linha do plugin (todos os blocos são opcionais). */
export interface RedisConfig {
    connections?: RedisConnectionConfig[];
    pool?: Partial<RedisPoolConfig>;
    executor?: Partial<Omit<RedisExecutorConfig, 'retry'>> & {
        retry?: Partial<RedisExecutorConfig['retry']>;
    };
    codec?: Partial<RedisCodecConfig>;
    lock?: Partial<RedisLockConfig>;
    tools?: Partial<RedisToolsConfig>;
    /** Trava global de somente leitura: desabilita todas as ferramentas de escrita. */
    readOnly?: boolean;
    /** Exige aprovação humana antes de cada escrita. */
    writeApproval?: boolean;
    /** Limite de chaves devolvidas pela varredura (redis_scan). */
    maxKeys?: number;
}
/** Configuração resolvida e validada. */
export interface ResolvedRedisConfig {
    connections: ResolvedRedisConnection[];
    pool: RedisPoolConfig;
    executor: RedisExecutorConfig;
    codec: RedisCodecConfig;
    lock: RedisLockConfig;
    tools: RedisToolsConfig;
    readOnly: boolean;
    writeApproval: boolean;
    maxKeys: number;
    /** true quando nenhuma conexão foi configurada (fallback automático para 127.0.0.1:6379/0). */
    implicitLocalDefault?: boolean;
}
/** Conexão após a resolução: todos os campos têm valor definitivo. */
export interface ResolvedRedisConnection {
    name: string;
    url?: string;
    host: string;
    port: number;
    username: string;
    password: string;
    db: number;
    tls: boolean | RedisTlsOptions;
    keyPrefix: string;
    readOnly: boolean;
    /** Origem da senha: 'config' (campo ou url), 'env' (variável de ambiente) ou 'none'. */
    passwordSource: 'config' | 'env' | 'none';
}
/** Padrões internos: uma linha só de configuração já produz um plugin utilizável. */
export declare const DEFAULT_POOL: RedisPoolConfig;
export declare const DEFAULT_EXECUTOR: RedisExecutorConfig;
export declare const DEFAULT_CODEC: RedisCodecConfig;
export declare const DEFAULT_LOCK: RedisLockConfig;
export declare const DEFAULT_TOOLS: RedisToolsConfig;
export declare const DEFAULT_MAX_KEYS = 500;
/** Nome da variável de ambiente da senha da conexão: DSH_REDIS_PASSWORD_<NOME em maiúsculas>. */
export declare function passwordEnvName(name: string): string;
interface ParsedRedisUrl {
    host: string;
    port: number;
    username: string;
    password: string;
    db: number;
    tls: boolean;
}
/**
 * Extrai host/porta/usuário/senha/db de uma URI Redis.
 * `redis://` usa texto claro e `rediss://` ativa TLS. O caminho indica o banco lógico
 * (ex.: `redis://host:6379/2`).
 */
export declare function parseRedisUrl(rawUrl: string, name: string): ParsedRedisUrl;
/**
 * Resolve e valida a configuração do plugin. Sem `connections`, é fornecida por padrão uma
 * conexão local (`127.0.0.1:6379`, banco 0, sem senha).
 */
export declare function resolveConfig(config: RedisConfig | undefined | null, env?: NodeJS.ProcessEnv): ResolvedRedisConfig;
/** Descrição curta do destino de uma conexão, sem credenciais (usada nos logs e no painel). */
export declare function describeTarget(connection: ResolvedRedisConnection): string;
export {};
