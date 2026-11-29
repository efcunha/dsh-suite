import type { ResolvedRedisConfig } from './config.js';
import { type CreateRedisOptions, type RedisService } from './service.js';
export interface RedisRegistryOptions extends CreateRedisOptions {
    /** Chamado quando um serviço termina de conectar; usado para o log do host. */
    onServiceReady?: (service: RedisService, error?: unknown) => void;
}
export declare class RedisRegistry {
    private readonly services;
    private readonly fingerprints;
    /** Paradas da rotina de renovação, uma por serviço vivo. */
    private readonly watchdogStops;
    private readonly options;
    constructor(options?: RedisRegistryOptions);
    /**
     * Sincroniza o registro com a configuração ativa: descarta os serviços de conexões removidas ou
     * renomeadas e recria os que tiveram algum parâmetro alterado.
     */
    sync(config: ResolvedRedisConfig): void;
    /** Obtém o serviço de uma conexão pelo nome; sem nome, devolve o da conexão padrão. */
    get(name?: string): RedisService;
    /** Serviço da conexão padrão (a primeira configurada). */
    defaultService(): RedisService;
    /** Nomes das conexões ativas, na ordem de configuração. */
    names(): string[];
    /** Mapa nome → serviço, para as plugins que quiserem acessar todas as conexões. */
    all(): Record<string, RedisService>;
    /** Fecha todos os serviços registrados. */
    dispose(): Promise<void>;
    private stopWatchdog;
}
