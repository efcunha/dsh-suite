/**
 * Executor de tarefas do dsh-redis: controla o número de operações Redis em voo, aplica tempo
 * limite por comando e repete apenas comandos idempotentes.
 *
 * Como o JavaScript roda em um único thread, "pool" aqui significa limitar a quantidade de
 * operações assíncronas simultâneas, para proteger o pool de conexões e criar contrapressão.
 *
 * O escalonamento espelha o `java.util.concurrent.ThreadPoolExecutor`:
 *   1. ativas < coreSize          -> executa imediatamente
 *   2. fila com espaço            -> enfileira
 *   3. ativas < maxSize           -> executa imediatamente (cresce além do núcleo)
 *   4. caso contrário             -> aplica a política de rejeição
 *
 * @module dsh-redis/executor/task-executor
 */
import type { RedisExecutorConfig } from '../config.js';
import { type ExecutorMetrics } from '../types.js';
export interface SubmitOptions {
    /** Sobrescreve o tempo limite do executor para esta tarefa. */
    timeoutMs?: number;
    /**
     * Indica que a tarefa pode ser repetida em erros transitórios. Só comandos idempotentes
     * (GET/SET/HGET/EXISTS...) devem marcar isto; INCR/LPUSH não são idempotentes.
     */
    retryable?: boolean;
    /** Sobrescreve o número de tentativas desta tarefa. */
    maxAttempts?: number;
}
/** Executor limitado, baseado em promessas, que comanda todas as operações Redis. */
export declare class TaskExecutor {
    private readonly cfg;
    private active;
    private readonly queue;
    private disposed;
    private readonly counters;
    constructor(cfg: RedisExecutorConfig);
    /** Enfileira uma tarefa sob o controle de admissão do executor. */
    submit<T>(task: (signal: AbortSignal) => Promise<T>, opts?: SubmitOptions): Promise<T>;
    /** Executa várias tarefas com o mesmo controle de admissão; preserva a ordem. */
    submitBatch<T>(tasks: Array<(signal: AbortSignal) => Promise<T>>, opts?: SubmitOptions): Promise<T[]>;
    /** Fotografia das métricas do executor. */
    metrics(): ExecutorMetrics;
    /** Para de admitir trabalho, recusa a fila e espera as tarefas em voo terminarem. */
    dispose(graceMs?: number): Promise<void>;
    private schedule;
    private applyRejectPolicy;
    private pump;
    /**
     * Executa uma tarefa sob controle de tempo limite e repetição.
     *
     * Devolve duas promessas:
     *  - `result` settle no resultado visto pelo chamador (sucesso, ou o primeiro erro não
     *    repetível / o tempo limite estourado);
     *  - `done` settle só depois que TODA tentativa realmente terminou, inclusive a tentativa que
     *    um timeout abandonou e que ainda está rodando. O chamador usa `done` para segurar a vaga
     *    de concorrência pela vida real da tarefa, de modo que uma tarefa abandonada não provoque
     *    admissão em excesso.
     */
    private execute;
}
/**
 * Condições transitórias e repetíveis: os próprios tempos limite, conexões fechadas e erros de
 * socket do tipo ECONNRESET / ETIMEDOUT.
 *
 * O padrão exige a forma do erro do driver ("connect ECONNREFUSED", "Connection is closed").
 * Uma palavra solta como "reconnect" casaria com mensagens de erro do servidor, que não são
 * necessariamente transitórias.
 */
export declare function isRetryable(err: unknown): boolean;
