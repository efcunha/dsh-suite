/**
 * Logs com limitação de frequência.
 *
 * O ioredis emite um evento `error` a cada tentativa de conexão falha. Sem limitação, uma
 * instância do Redis fora do ar transformaria o log do host em Thousands of identical lines —
 * o que esconde as mensagens que importam. Aqui, mensagens repetidas do mesmo tipo são
 * reported uma vez por janela de tempo.
 *
 * @module dsh-redis/logging
 */
/** Logger com a mesma forma do logger do pool e da rotina de renovação. */
export interface ThrottleableLogger {
    info(...args: unknown[]): void;
    warn(...args: unknown[]): void;
    error(...args: unknown[]): void;
}
/**
 * Envolve um logger e limita a frequência das mensagens repetidas.
 *
 * A chave da janela é o texto da mensagem: mensagens diferentes (por exemplo, conexões que
 * falham em instâncias diferentes) continuam aparecendo todas.
 */
export declare function createThrottledLogger(logger: ThrottleableLogger, intervalMs?: number): ThrottleableLogger;
