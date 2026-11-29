import type { ProcessRunner } from './exec.js';
/** Configuração da conexão remota (já resolvida, sem defaults faltando). */
export interface RemoteConfig {
    /** Destino do ssh, no formato admin@86.48.21.112. */
    host: string;
    /** Executável do engine remoto, padrão podman. */
    binary: string;
    /** Prefixo do comando remoto, padrão sudo -n stackctl shell --. */
    command: string[];
    /** Caminho da chave privada (vazio usa a identidade padrão do ssh). */
    keyPath?: string;
    /** Porta do ssh, padrão 22. */
    port?: number;
    /** Caminho do cliente ssh. */
    sshPath: string;
    /** Opções extras do ssh -o. */
    sshOptions: string[];
}
/** Expande o prefixo ~ (no Windows usa USERPROFILE). */
export declare function expandHome(value: string): string;
/**
 * Escape POSIX de aspas simples: transforma qualquer string em uma única palavra que o shell remoto consegue restaurar com segurança.
 *
 * Aspas simples internas são tratadas como fechar-escapar-reabrir; string vazia usa '' para representar o argumento vazio.
 */
export declare function shellQuote(value: string): string;
/**
 * Monta a string de comando que o host remota vai executar.
 *
 * O item 0 de localArgv é o caminho do engine local (dockerPath no modo local); no modo remoto ele é
 * substituído pelo remoteBinary e os demais argumentos são mantidos como estão.
 */
export declare function buildRemoteCommand(remote: RemoteConfig, localArgv: readonly string[]): string;
/**
 * Monta o argv completo do ssh.
 *
 * A string do comando remoto vai inteira como último argumento entregue ao ssh: o OpenSSH a repassa ao shell
 * remoto como está, e como o escape de aspas já foi feito aqui, o lado remoto não expande nada de novo.
 */
export declare function buildSshArgv(remote: RemoteConfig, localArgv: readonly string[]): string[];
/**
 * Embrulha o runner local: reescreve os comandos de contêiner como chamada remota via ssh.
 *
 * A semântica da saída é preservada: no Podman os logs do contêiner vão para stderr, e a ferramenta docker_logs
 * já combina stdout/stderr, então não há tratamento duplicado aqui.
 */
export declare function createRemoteRunner(base: ProcessRunner, remote: RemoteConfig): ProcessRunner;
/** Cliente ssh padrão: no Windows prefere o OpenSSH que já vem com o sistema. */
export declare function defaultSshPath(): string;
