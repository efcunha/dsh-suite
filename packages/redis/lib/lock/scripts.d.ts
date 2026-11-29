/**
 * Scripts Lua do lock distribuído.
 *
 * O script de liberação compara o valor guardado na chave com o token do dono antes de apagar, e o
 * de renovação faz o mesmo antes de estender o TTL. Assim, um dono nunca apaga nem estende um lock
 * que já foi adquirido por outra pessoa.
 *
 * @module dsh-redis/lock/scripts
 */
/** KEYS[1] = chave do lock, ARGV[1] = token. Devolve 1 em caso de sucesso, 0 caso contrário. */
export declare const UNLOCK_SCRIPT = "if redis.call(\"get\", KEYS[1]) == ARGV[1]\nthen\n  return redis.call(\"del\", KEYS[1])\nelse\n  return 0\nend";
/** KEYS[1] = chave do lock, ARGV[1] = token, ARGV[2] = ttl em ms. Devolve 1 ou 0. */
export declare const RENEW_SCRIPT = "if redis.call(\"get\", KEYS[1]) == ARGV[1]\nthen\n  return redis.call(\"pexpire\", KEYS[1], ARGV[2])\nelse\n  return 0\nend";
