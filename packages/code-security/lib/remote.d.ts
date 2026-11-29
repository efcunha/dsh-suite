/** Configuração da varredura remota (já resolvida). */
export interface RemoteScanConfig {
    /** Destino ssh, no formato admin@86.48.21.112. */
    host: string;
    /** Caminho da chave privada (vazio usa a identidade padrão do ssh). */
    keyPath?: string;
    /** Porta ssh, por padrão 22. */
    port?: number;
    /** Caminho do cliente ssh. */
    sshPath: string;
    /** Prefixo do comando remoto, por padrão sudo -n stackctl shell --. */
    command: string[];
    /** Nome de contêiner padrão. */
    container: string;
    /** Caminho padrão dentro do contêiner. */
    path: string;
    /** Opções extras do ssh -o. */
    sshOptions: string[];
}
/** Escape de aspas simples POSIX: transforma qualquer string em uma única palavra que o shell remoto pode restaurar com segurança. */
export declare function shellQuote(value: string): string;
/** Expande o prefixo ~. */
export declare function expandHome(value: string): string;
/** Cliente ssh padrão: no Windows, prefere o OpenSSH que já vem com o sistema. */
export declare function defaultSshPath(): string;
/**
 * Script de coleta executado dentro do contêiner.
 *
 * Usa apenas a biblioteca padrão: percorre diretórios, ignora links
 * simbólicos e binários, limita o tamanho de cada arquivo e a quantidade de
 * arquivos e, por fim, imprime um manifesto JSON. O script é transmitido em
 * base64, evitando qualquer problema de escape de aspas.
 */
export declare const REMOTE_SCAN_SCRIPT: string;
/** Manifesto remoto: conteúdo dos arquivos coletados dentro do contêiner. */
export interface RemoteManifest {
    files: Array<{
        path: string;
        text: string;
    }>;
    skipped: number;
    truncated: boolean;
}
/**
 * Monta o argv completo do ssh.
 *
 * O comando remoto tem esta forma:
 *   sudo -n stackctl shell -- podman exec <container> python3 -c '<script base64>' <root> <maxFiles> <maxBytes> <skip>
 */
export declare function buildRemoteScanArgv(remote: RemoteScanConfig, options: {
    container: string;
    path: string;
    maxFiles: number;
    maxBytes: number;
    skip: string[];
}): string[];
/** Analisa o manifesto JSON devolvido pelo script dentro do contêiner. */
export declare function parseRemoteManifest(text: string): RemoteManifest;
