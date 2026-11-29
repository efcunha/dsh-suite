/**
 * Análise da saída do engine de contêineres: ps / images / inspect.
 *
 * Compatível com as duas formas:
 *   - Docker: `--format json` imprime um JSON por linha (JSON Lines).
 *   - Podman: `--format json` imprime um array JSON (um único objeto também é JSON válido).
 *
 * @module dsh-docker/parse
 */
/** Resumo do contêiner. */
export interface ContainerInfo {
    id: string;
    name: string;
    image: string;
    status: string;
    state: string;
}
/**
 * Analisa a saída JSON do engine de contêineres, compatível com JSON Lines (Docker) e array JSON (Podman).
 *
 * Tenta o parse completo primeiro: se der certo e for um array, pega os objetos um a um; se der certo e for um objeto, usa um único elemento; se falhar, cai para o parse linha a linha.
 * Assim a saída multilinha do Docker e o array do Podman seguem o mesmo caminho.
 */
export declare function parseJsonRecords(text: string, command: string): Record<string, unknown>[];
/** Analisa cada linha do docker ps --format json; qualquer linha ruim é tratada como resultado incompleto. */
export declare function parsePsJson(text: string): ContainerInfo[];
/** Resumo da imagem. */
export interface ImageInfo {
    id: string;
    repository: string;
    tag: string;
    size: string;
    createdSince: string;
}
/** Converte bytes em tamanho legível (no estilo HumanSize do Docker). */
export declare function formatBytes(bytes: number): string;
/** Converte timestamp no estilo "x minutos atrás" (igual ao CreatedSince do Docker). */
export declare function relativeTime(timestampMs: number, now?: number): string;
/** Analisa cada linha do docker images --format json; qualquer linha ruim é tratada como resultado incompleto. */
export declare function parseImagesJson(text: string): ImageInfo[];
/** Resumo JSON do docker inspect. */
export declare function parseInspectJson(text: string): Record<string, unknown>;
