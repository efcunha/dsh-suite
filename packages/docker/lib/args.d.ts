/**
 * Construtor de argv para a docker CLI: funções puras, array de argv, sem shell.
 *
 * @module dsh-docker/args
 */
/** Lista contêineres (formato JSON, todos ou filtrados por nome). */
export declare function psArgs(docker: string, all: boolean, filter?: string): string[];
/** Verifica os logs (tail limitado). */
export declare function logsArgs(docker: string, container: string, tail: number, follow: boolean): string[];
/** Lista imagens (formato JSON; dangling=true lista só as imagens pendentes). */
export declare function imagesArgs(docker: string, dangling?: boolean): string[];
/** Verifica os detalhes (JSON nativo do docker inspect). */
export declare function inspectArgs(docker: string, container: string): string[];
/** Executa um comando dentro do contêiner. */
export declare function execArgs(docker: string, container: string, command: string[]): string[];
/** Gerenciamento do ciclo de vida: start/stop/restart/rm. */
export declare function manageArgs(docker: string, action: 'start' | 'stop' | 'restart' | 'rm', container: string): string[];
/** Divide a string de comando do exec (por espaços em branco, com suporte a aspas). */
export declare function splitCommand(command: string): string[];
