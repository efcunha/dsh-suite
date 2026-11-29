/**
 * Análise de configuração do dsh-code-security: limites de varredura, limiar
 * do gate e diretório de estado.
 *
 * @module dsh-code-security/config
 */
import { type RemoteScanConfig } from './remote.js';
export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type SourceEngine = 'builtin' | 'betterleaks' | 'semgrep';
export interface SecureConfig {
    engines?: SourceEngine[];
    enginePaths?: Partial<Record<SourceEngine | 'osv', string>>;
    engineTimeoutMs?: number;
    osvDatabaseDir?: string;
    maxFiles?: number;
    maxFileBytes?: number;
    failOn?: Severity;
    stateDir?: string;
    /** Host remoto, no formato admin@86.48.21.112; depois de configurado, o secure_scan pode varrer o código de contêineres em um VPS. */
    remoteHost?: string;
    /** Nome de usuário remoto (usado quando remoteHost não contém @). */
    remoteUser?: string;
    /** Caminho da chave privada SSH; aceita a expansão de ~. */
    remoteKeyPath?: string;
    /** Porta SSH, por padrão 22. */
    remotePort?: number;
    /** Prefixo do comando remoto, por padrão sudo -n stackctl shell --. */
    remoteCommand?: string[];
    /** Caminho do cliente ssh, por padrão o OpenSSH do sistema. */
    remoteSshPath?: string;
    /** Opções extras do ssh -o. */
    remoteSshOptions?: string[];
    /** Nome de contêiner padrão da varredura remota. */
    remoteContainer?: string;
    /** Caminho padrão dentro do contêiner para a varredura remota. */
    remotePath?: string;
}
export interface ResolvedSecureConfig {
    engines: SourceEngine[];
    enginePaths: Partial<Record<SourceEngine | 'osv', string>>;
    engineTimeoutMs: number;
    osvDatabaseDir?: string;
    maxFiles: number;
    maxFileBytes: number;
    failOn: Severity;
    stateDir: string;
    stateDirRelative?: string;
    /** Configuração da varredura remota; fica undefined quando remoteHost não é configurado. */
    remote?: RemoteScanConfig;
}
export declare const DEFAULT_EXCLUDE_DIRS: string[];
/** Resolve a configuração da varredura remota; sem remoteHost o modo remoto não é ativado. */
export declare function resolveRemote(config: SecureConfig): RemoteScanConfig | undefined;
export declare function resolveConfig(config: SecureConfig | undefined | null, cwd?: string): ResolvedSecureConfig;
export declare function optionalString(args: Record<string, unknown>, key: string): string | undefined;
export declare function requiredString(args: Record<string, unknown>, key: string, label: string): string;
export declare function optionalInteger(args: Record<string, unknown>, key: string, label: string, lo: number, hi: number, fallback: number): number;
