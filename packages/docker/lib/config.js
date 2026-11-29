/**
 * Resolução de configuração do dsh-docker: caminho do engine, tempos limites, política de aprovação do exec e conexão remota (SSH).
 *
 * @module dsh-docker/config
 */
import { defaultSshPath, expandHome } from './remote.js';
const DEFAULT_REMOTE_COMMAND = ['sudo', '-n', 'stackctl', 'shell', '--'];
function optionalText(value) {
    return typeof value === 'string' ? value.trim() : '';
}
/**
 * Resolve a configuração da conexão remota.
 *
 * Critério do modo remoto: remote=true explícito, ou remoteHost informado (sem remote=false explícito).
 * Host, chave, engine e prefixo de comando aceitam fallback por variável de ambiente, para o profile não precisar expor caminhos sensíveis.
 */
export function resolveRemote(config, env) {
    const hostRaw = optionalText(config.remoteHost) || optionalText(env.DSH_DOCKER_REMOTE_HOST);
    const enabled = config.remote === true || (config.remote !== false && hostRaw !== '');
    if (!enabled)
        return undefined;
    if (hostRaw === '')
        throw new Error('Ao ativar o modo remoto é obrigatório configurar remoteHost (no formato admin@86.48.21.112, ou junto com remoteUser).');
    const user = optionalText(config.remoteUser) || optionalText(env.DSH_DOCKER_REMOTE_USER);
    const host = hostRaw.includes('@') ? hostRaw : user !== '' ? user + '@' + hostRaw : hostRaw;
    const keyRaw = optionalText(config.remoteKeyPath) || optionalText(env.DSH_DOCKER_REMOTE_KEY);
    const keyPath = keyRaw !== '' ? expandHome(keyRaw) : '';
    const binary = optionalText(config.remoteBinary) || optionalText(env.DSH_DOCKER_REMOTE_BINARY) || 'podman';
    let command;
    if (config.remoteCommand !== undefined) {
        if (!Array.isArray(config.remoteCommand) || config.remoteCommand.some((part) => typeof part !== 'string' || part.trim() === '')) {
            throw new Error('remoteCommand deve ser um array de strings não vazias.');
        }
        command = config.remoteCommand.map((part) => part.trim());
    }
    else {
        const fromEnv = optionalText(env.DSH_DOCKER_REMOTE_COMMAND);
        command = fromEnv !== '' ? fromEnv.split(/\s+/).filter(Boolean) : [...DEFAULT_REMOTE_COMMAND];
    }
    let port = 22;
    if (config.remotePort !== undefined) {
        if (typeof config.remotePort !== 'number' || !Number.isInteger(config.remotePort) || config.remotePort < 1 || config.remotePort > 65535) {
            throw new Error('remotePort deve ser um inteiro entre 1 e 65535.');
        }
        port = config.remotePort;
    }
    const sshPath = optionalText(config.remoteSshPath) || optionalText(env.DSH_DOCKER_SSH_PATH) || defaultSshPath();
    const sshOptions = Array.isArray(config.remoteSshOptions)
        ? config.remoteSshOptions.filter((option) => typeof option === 'string' && option.trim() !== '')
        : [];
    return { host, binary, command, keyPath, port, sshPath, sshOptions };
}
/**
 * Resolve e valida a configuração.
 */
export function resolveConfig(config, env = process.env) {
    const cfg = config ?? {};
    const dockerPath = typeof cfg.dockerPath === 'string' && cfg.dockerPath.trim() !== '' ? cfg.dockerPath.trim() : (env.DSH_DOCKER_PATH?.trim() || 'docker');
    let timeoutMs = 60000;
    if (cfg.timeoutMs !== undefined) {
        if (typeof cfg.timeoutMs !== 'number' || !Number.isFinite(cfg.timeoutMs) || cfg.timeoutMs <= 0)
            throw new Error('timeoutMs deve ser um número maior que 0 (milissegundos).');
        timeoutMs = Math.min(10 * 60 * 1000, Math.max(5000, Math.round(cfg.timeoutMs)));
    }
    let graceMs = 15000;
    if (cfg.graceMs !== undefined) {
        if (typeof cfg.graceMs !== 'number' || !Number.isFinite(cfg.graceMs) || cfg.graceMs <= 0)
            throw new Error('graceMs deve ser um número maior que 0 (milissegundos).');
        graceMs = Math.min(120000, Math.max(1000, Math.round(cfg.graceMs)));
    }
    const execApproval = cfg.execApproval !== false;
    const manageApproval = cfg.manageApproval !== false;
    const remote = resolveRemote(cfg, env);
    return { dockerPath, timeoutMs, graceMs, execApproval, manageApproval, ...(remote ? { remote } : {}) };
}
/** Valida nome/ID de contêiner, evitando injeção de argumentos (rejeita tudo fora de letras, dígitos e _-.:/). */
export function assertContainerRef(value) {
    const trimmed = value.trim();
    if (!/^[A-Za-z0-9][A-Za-z0-9_.:-]*$/.test(trimmed)) {
        throw new Error('Nome/ID de contêiner inválido (precisa começar com letra ou dígito; depois pode conter _ . : -): ' + value);
    }
    return trimmed;
}
