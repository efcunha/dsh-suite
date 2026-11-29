import { RedisPluginError } from '../types.js';
/** Executor limitado, baseado em promessas, que comanda todas as operações Redis. */
export class TaskExecutor {
    cfg;
    active = 0;
    queue = [];
    disposed = false;
    counters = {
        active: 0,
        queued: 0,
        completed: 0,
        rejected: 0,
        timedOut: 0,
        retried: 0,
    };
    constructor(cfg) {
        this.cfg = cfg;
    }
    /** Enfileira uma tarefa sob o controle de admissão do executor. */
    submit(task, opts = {}) {
        if (this.disposed) {
            return Promise.reject(new RedisPluginError('O executor de tarefas já foi encerrado.'));
        }
        return new Promise((resolve, reject) => {
            const run = () => {
                this.active++;
                this.counters.active = this.active;
                const { result, done } = this.execute(task, opts);
                result.then(resolve, reject);
                // Libera a vaga de concorrência apenas quando a tarefa realmente terminou — não quando um
                // tempo limite a abandonou. Uma tarefa estourada continua rodando (esperando conexão ou
                // comando em voo); se a vaga fosse liberada no timeout, o executor admitiria tarefas
                // demais e empilharia órfãos sobre o pool de conexões.
                void done.then(() => {
                    this.active--;
                    this.counters.active = this.active;
                    this.counters.completed++;
                    this.pump();
                });
            };
            this.schedule({ run, reject });
        });
    }
    /** Executa várias tarefas com o mesmo controle de admissão; preserva a ordem. */
    async submitBatch(tasks, opts = {}) {
        return Promise.all(tasks.map((t) => this.submit(t, opts)));
    }
    /** Fotografia das métricas do executor. */
    metrics() {
        return { ...this.counters, queued: this.queue.length };
    }
    /** Para de admitir trabalho, recusa a fila e espera as tarefas em voo terminarem. */
    async dispose(graceMs = 5_000) {
        this.disposed = true;
        while (this.queue.length > 0) {
            const item = this.queue.shift();
            item?.reject(new RedisPluginError('O executor de tarefas foi encerrado antes da tarefa rodar.'));
        }
        const deadline = Date.now() + graceMs;
        while (this.active > 0 && Date.now() < deadline) {
            await sleep(20);
        }
    }
    schedule(item) {
        if (this.active < this.cfg.coreSize) {
            item.run();
            return;
        }
        if (this.queue.length < this.cfg.queueCapacity) {
            this.queue.push(item);
            this.counters.queued = this.queue.length;
            return;
        }
        if (this.active < this.cfg.maxSize) {
            item.run();
            return;
        }
        this.applyRejectPolicy(item);
    }
    applyRejectPolicy(item) {
        this.counters.rejected++;
        switch (this.cfg.rejectPolicy) {
            case 'discardOldest': {
                const oldest = this.queue.shift();
                oldest?.reject(new RedisPluginError('Tarefa recusada: fila saturada (discardOldest).'));
                this.queue.push(item);
                this.counters.queued = this.queue.length;
                return;
            }
            case 'callerRuns':
                // Contrapressão: executa no contexto do chamador, furando o limite.
                item.run();
                return;
            case 'abort':
            default:
                item.reject(new RedisPluginError('Tarefa recusada: a fila do executor está saturada.'));
                return;
        }
    }
    pump() {
        this.counters.queued = this.queue.length;
        while (this.queue.length > 0 && this.active < Math.max(this.cfg.coreSize, this.cfg.maxSize)) {
            if (this.active >= this.cfg.maxSize)
                break;
            const next = this.queue.shift();
            if (!next)
                break;
            this.counters.queued = this.queue.length;
            next.run();
        }
    }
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
    execute(task, opts) {
        const maxAttempts = opts.retryable ? (opts.maxAttempts ?? this.cfg.retry.maxAttempts) : 1;
        const timeoutMs = opts.timeoutMs ?? this.cfg.timeoutMs;
        const inflight = [];
        let lastErr;
        const result = (async () => {
            for (let attempt = 1; attempt <= maxAttempts; attempt++) {
                const controller = new AbortController();
                let timer;
                const taskPromise = task(controller.signal);
                // Acompanha a conclusão real de cada tentativa (erros engolidos aqui: a corrida abaixo é
                // dona do resultado) para que `done` espere as tentativas abandonadas.
                const settled = taskPromise.then(() => undefined, () => undefined);
                inflight.push(settled);
                try {
                    return await new Promise((resolve, reject) => {
                        if (timeoutMs > 0) {
                            timer = setTimeout(() => {
                                controller.abort();
                                reject(new RedisPluginError('A operação no Redis estourou o tempo limite de ' + timeoutMs + 'ms.'));
                            }, timeoutMs);
                            if (typeof timer.unref === 'function')
                                timer.unref();
                        }
                        taskPromise.then(resolve, reject);
                    });
                }
                catch (err) {
                    lastErr = err;
                    // Desarma o tempo limite antes de qualquer espera: durante a espera de nova tentativa,
                    // o temporizador da tentativa anterior ainda dispararia e abortaria um controlador já
                    // encerrado.
                    if (timer) {
                        clearTimeout(timer);
                        timer = undefined;
                    }
                    if (isTimeout(err))
                        this.counters.timedOut++;
                    const canRetry = attempt < maxAttempts && isRetryable(err);
                    if (!canRetry)
                        break;
                    this.counters.retried++;
                    // Espera a tentativa abandonada terminar antes de tentar de novo. O `abort()` do tempo
                    // limite só é um pedido: se a tarefa não o observa, ela continua rodando. Repetir em
                    // cima dela colocaria duas cópias do mesmo comando em voo ao mesmo tempo.
                    await settled;
                    await sleep(this.cfg.retry.backoffMs * Math.pow(2, attempt - 1));
                }
                finally {
                    if (timer)
                        clearTimeout(timer);
                }
            }
            throw lastErr instanceof Error ? lastErr : new RedisPluginError('A operação no Redis falhou.');
        })();
        const done = (async () => {
            await result.catch(() => void 0);
            await Promise.all(inflight);
        })();
        return { result, done };
    }
}
/** Indica se o erro foi causado pelo tempo limite do executor. */
function isTimeout(err) {
    return err instanceof RedisPluginError && err.message.includes('estourou o tempo limite');
}
/**
 * Condições transitórias e repetíveis: os próprios tempos limite, conexões fechadas e erros de
 * socket do tipo ECONNRESET / ETIMEDOUT.
 *
 * O padrão exige a forma do erro do driver ("connect ECONNREFUSED", "Connection is closed").
 * Uma palavra solta como "reconnect" casaria com mensagens de erro do servidor, que não são
 * necessariamente transitórias.
 */
export function isRetryable(err) {
    if (isTimeout(err))
        return true;
    const msg = err instanceof Error ? err.message : String(err);
    return /connection is closed|connect econnrefused|econnreset|etimedout|connection is ending|socket hang up/i.test(msg);
}
function sleep(ms) {
    return new Promise((r) => {
        const t = setTimeout(r, ms);
        if (typeof t.unref === 'function')
            t.unref();
    });
}
