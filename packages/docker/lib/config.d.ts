/**
 * Resolução de configuração do dsh-docker: caminho do engine, tempos limites, política de aprovação do exec e conexão remota (SSH).
 *
 * @module dsh-docker/config
 */
import { type RemoteConfig } from './remote.js';
/** Configuração da linha do plugin (seção config do cordis.patch.yml, pode faltar). */
export interface DockerConfig {
    dockerPath?: string;
    timeoutMs?: number;
    graceMs?: number;
    execApproval?: boolean;
    manageApproval?: boolean;
    /** Ativa o modo remoto: os comandos de contêiner passam a rodar via SSH na host remota em vez do engine local. */
    remote?: boolean;
    /** Host remota, no formato admin@86.48.21.112; usada junto com remoteUser. */
    remoteHost?: string;
    /** Nome de usuário remoto (usado quando remoteHost não tem @). */
    remoteUser?: string;
    /** Caminho da chave privada SSH, com expansão de ~ suportada. */
    remoteKeyPath?: string;
    /** Porta SSH, padrão 22. */
    remotePort?: number;
    /** Engine de contêiner remoto, padrão podman. */
    remoteBinary?: string;
    /** Prefixo do comando remoto, padrão sudo -n stackctl shell --. */
    remoteCommand?: string[];
    /** Caminho do cliente ssh, padrão o OpenSSH do sistema. */
    remoteSshPath?: string;
    /** Opções extras do ssh -o. */
    remoteSshOptions?: string[];
}
/** Configuração já resolvida. */
export interface ResolvedDockerConfig {
    dockerPath: string;
    timeoutMs: number;
    graceMs: number;
    execApproval: boolean;
    manageApproval: boolean;
    /** Configuração do modo remoto; no modo local é undefined. */
    remote?: RemoteConfig;
}
/**
 * Resolve a configuração da conexão remota.
 *
 * Critério do modo remoto: remote=true explícito, ou remoteHost informado (sem remote=false explícito).
 * Host, chave, engine e prefixo de comando aceitam fallback por variável de ambiente, para o profile não precisar expor caminhos sensíveis.
 */
export declare function resolveRemote(config: DockerConfig, env: NodeJS.ProcessEnv): RemoteConfig | undefined;
/**
 * Resolve e valida a configuração.
 */
export declare function resolveConfig(config: DockerConfig | undefined | null, env?: NodeJS.ProcessEnv): ResolvedDockerConfig;
/** Valida nome/ID de contêiner, evitando injeção de argumentos (rejeita tudo fora de letras, dígitos e _-.:/). */
export declare function assertContainerRef(value: string): string;
