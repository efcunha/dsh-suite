/**
 * Fábrica de conexões: transforma uma conexão resolvida em um cliente ioredis pronto para uso.
 *
 * @module dsh-redis/connection/factory
 */
import { Redis, type RedisOptions } from 'ioredis';
import type { ResolvedRedisConnection } from '../config.js';
import { type Topology } from '../types.js';
/** O tipo concreto de cliente usado em todo o plugin. */
export type RedisClient = Redis;
/** Fábrica que cria conexões cruas para uma topologia. */
export interface ConnectionFactory {
    readonly topology: Topology;
    /** Cria um cliente (e já inicia a conexão). */
    create(): RedisClient;
}
/** Construtor de cliente opcional — usado pelos testes (ioredis-mock ou dublê em memória). */
export type ClientCtor = new (options: RedisOptions | string) => RedisClient;
/**
 * Monta as opções do ioredis para a conexão resolvida.
 *
 * As opções são SEMPRE montadas a partir dos campos já resolvidos (host, porta, banco, usuário,
 * senha, TLS). A URI original não é repassada ao ioredis: a precedência documentada é "os campos
 * explícitos têm prioridade sobre a URI", e devolver a URI crua faria o cliente ignorar a senha
 * explícita, a senha da variável de ambiente e o `tls: false` — conectando de um jeito diferente
 * do que a configuração (e o painel) dizem.
 */
export declare function buildClientOptions(connection: ResolvedRedisConnection): RedisOptions;
/**
 * Cria a fábrica de conexões para a configuração resolvida.
 *
 * `errorIntervalMs` limita a frequência com que a mesma falha de conexão é registrada: o ioredis
 * emite um `error` a cada tentativa, e uma instância fora do ar geraria uma linha a cada poucos
 * segundos, escondendo as mensagens que importam.
 */
export declare function createConnectionFactory(connection: ResolvedRedisConnection, ctor?: ClientCtor, logger?: {
    error(...args: unknown[]): void;
}, errorIntervalMs?: number): ConnectionFactory;
/**
 * Valida a topologia pedida. Somente `standalone` existe nesta versão; `sentinel` e `cluster` são
 * pontos de extensão reservados e falham de forma explícita em vez de conectarem errado.
 */
export declare function assertTopology(topology: Topology): void;
