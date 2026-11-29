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
function messageKey(args) {
    return args.map((arg) => (typeof arg === 'string' ? arg : String(arg))).join(' ');
}
/**
 * Envolve um logger e limita a frequência das mensagens repetidas.
 *
 * A chave da janela é o texto da mensagem: mensagens diferentes (por exemplo, conexões que
 * falham em instâncias diferentes) continuam aparecendo todas.
 */
export function createThrottledLogger(logger, intervalMs = 15_000) {
    const lastSeen = new Map();
    const throttled = (level, args) => {
        const key = level + '|' + messageKey(args);
        const now = Date.now();
        const previous = lastSeen.get(key);
        if (previous !== undefined && now - previous < intervalMs)
            return;
        lastSeen.set(key, now);
        logger[level](...args);
    };
    return {
        info: (...args) => throttled('info', args),
        warn: (...args) => throttled('warn', args),
        error: (...args) => throttled('error', args),
    };
}
