/**
 * Pool de conexões do dsh-redis.
 *
 * O pool separa o tráfego comum do tráfego bloqueante e pub/sub em segmentos independentes: um
 * `BLPOP` em andamento nunca bloqueia os comandos comuns nem outro `BLPOP`. Cada segmento faz
 * PING de saúde nas conexões ociosas e descarta o excedente que passou do tempo ocioso, para que o
 * número de clientes conectados no Redis não Cresça indefinidamente em um processo de longa duração.
 *
 * @module dsh-redis/connection/pool
 */
import type { RedisPoolConfig } from '../config.js';
import { type ConnKind, type PoolStats } from '../types.js';
import type { ConnectionFactory, RedisClient } from './factory.js';
/** Uma conexão emprestada, com a alça de devolução. */
export interface Lease {
    readonly client: RedisClient;
    readonly kind: ConnKind;
    /** Devolve a conexão ao pool para reuso. */
    release(): void;
    /**
     * Descarta a conexão à força. Usado quando um comando é abortado ou estoura o tempo limite:
     * a conexão é derrubada na hora (o comando em voo rejeita) e nunca volta ao pool, evitando que
     * uma conexão travada esgote o pool. Idempotente e seguro em concorrência com {@link release}.
     */
    destroy(): void;
}
/** Logger usado pelo pool; o host injeta o seu. */
export interface PoolLogger {
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
}
/** Pool de conexões do Redis, limitado por `min`/`max` e com teste de saúde periódico. */
export declare class ConnectionPool {
    private readonly factory;
    private readonly cfg;
    private readonly logger?;
    private readonly segments;
    private created;
    private destroyed;
    private closed;
    private healthTimer?;
    constructor(factory: ConnectionFactory, cfg: RedisPoolConfig, logger?: PoolLogger);
    /** Obtém (ou cria sob demanda) o segmento de um papel; os dedicados aquecem até 0. */
    private segment;
    /** Aquece o número mínimo de conexões e inicia as varreduras de saúde. */
    start(): Promise<void>;
    /**
     * Total de conexões vivas no pool inteiro (todos os segmentos).
     *
     * O teto `max` é do POOL, não de cada segmento: com os segmentos `default`, `blocking` e
     * `pubsub`, um limite por segmento abriria até três vezes o número de sockets documentado
     * contra a mesma instância do Redis.
     */
    private poolTotal;
    /** Empresta uma conexão do pool, criando uma nova quando ainda há folga no limite. */
    acquire(kind?: ConnKind, signal?: AbortSignal): Promise<Lease>;
    private makeLease;
    /**
     * Devolve uma conexão saudável ao pool: entrega direto a um waiter parado, senão a mantém
     * ociosa. Tanto o release() quanto a varredura de saúde usam este caminho, para que uma conexão
     * liberada enquanto alguém está na fila nunca fique presa em `idle` com o waiter esperando.
     *
     * A fila é procurada em **todos** os segmentos: com o teto valendo para o pool inteiro, uma
     * conexão liberada no segmento padrão tem de poder atender a fila de um segmento dedicado (por
     * exemplo, uma requisição bloqueante esperando enquanto o segmento padrão está cheio). A
     * conexão muda de segmento ao ser entregue: quem a recebe passa a ser o dono exclusivo dela,
     * para que um comando bloqueante nunca divida a conexão com um comando comum.
     */
    private returnToPool;
    private newClient;
    private destroy;
    /**
     * Descarta na hora uma conexão cujo comando foi abortado ou esgotou o tempo limite.
     * `disconnect()` (ao contrário de `quit()`) não espera o comando em voo: derruba o socket
     * imediatamente e rejeita as respostas pendentes.
     */
    private forceDestroy;
    /**
     * Descarta as conexões ociosas em excesso (em todos os segmentos) que ficaram paradas por mais
     * tempo que `idleTimeoutMs`, sem descer abaixo do `min` do segmento. Sem isso o pool só
     * cresceria: qualquer conexão criada durante um pico de carga ficaria aberta para sempre, e é
     * isso que empurra o `connected_clients` do Redis para cima em um processo de longa duração.
     */
    private evictIdle;
    /**
     * Executa uma passada de teste de saúde agora.
     *
     * O pool agenda essa rotina pelo timer; o método é público para que o diagnóstico (e os
     * testes) possam forçar uma passada sem esperar o intervalo.
     */
    healthCheckNow(): Promise<void>;
    /** Uma passada de teste de saúde: faz PING nas ociosas e descarta as que falharam. */
    private healthCheck;
    stats(): PoolStats;
    /** Fecha todas as conexões, recusa os waiters pendentes e para a varredura. */
    dispose(): Promise<void>;
}
