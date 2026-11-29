# Instalação no DSH (desktop e web)

Guia canônico de instalação dos plugins da suíte no DeepSeek Harness. Cada pacote da suíte é um plugin
independente: instale o que quiser, no perfil que quiser.

## Qual perfil usar

| Perfil | Onde roda | Quem o usa |
| --- | --- | --- |
| `desktop` | Aplicativo DSH instalado nesta máquina | Desenvolvimento local, plugins em `link:` para a pasta do repositório |
| `web` | DSH web (perfil `web` do DSH) | Execução no navegador, plugins publicados no npm |

Os dois perfis são diretórios independentes em `%USERPROFILE%\.dsh\profiles\<perfil>`, cada um com o seu
`package.json` e os seus plugins. Instalar em um **não** instala no outro: repita o comando no perfil que
precisar.

## Os quatro plugins

| Plugin | Pacote no npm | Pasta na suíte | Publicado no npm |
| --- | --- | --- | --- |
| SQL | `dsh-sql` | `packages/sql` | `0.9.5` (repositório: `0.9.6-ptbr.1`) |
| Redis | `dsh-redis` | `packages/redis` | `0.0.1` (repositório: `0.1.0`) |
| Segurança de código | `dsh-code-security` | `packages/code-security` | `0.10.5` (igual ao repositório) |
| Docker | `@stardustlc/dsh-docker` | `packages/docker` | `0.5.25` (igual ao repositório) |

> **Atenção:** `dsh-sql` e `dsh-redis` estão no repositório **à frente** do npm — o código mais recente
> (incluindo a localização pt-BR do SQL e as ferramentas de cache/lock do Redis) só existe aqui. Instalar pelo npm
> entrega uma versão mais antiga. Para o código do repositório, use a instalação local abaixo.

## Instalação pelo npm

O `dsh plugin` encaminha os argumentos para o `pnpm` do perfil indicado:

```bash
# Perfil desktop
dsh plugin --profile desktop add dsh-sql
dsh plugin --profile desktop add dsh-redis
dsh plugin --profile desktop add dsh-code-security
dsh plugin --profile desktop add @stardustlc/dsh-docker

# Perfil web
dsh plugin --profile web add dsh-sql
dsh plugin --profile web add dsh-redis
dsh plugin --profile web add dsh-code-security
dsh plugin --profile web add @stardustlc/dsh-docker
```

Pelo painel, o caminho equivalente é **Plugins → Adicionar plugin**, informando o nome do pacote.

**Reinicie o DSH depois de instalar.** A composição do perfil é montada no boot; sem reiniciar, o plugin
instalado não entra na sessão.

## Instalação local (código deste repositório)

Para rodar exatamente o código da pasta — sem publicar nada e sem esperar build — instale por `link:`.
O `pnpm` cria um link simbólico para a pasta, e o plugin carrega o código de lá:

```bash
# Perfil desktop
dsh plugin --profile desktop add link:D:/Projetos/dsh-suite/packages/sql
dsh plugin --profile desktop add link:D:/Projetos/dsh-suite/packages/redis
dsh plugin --profile desktop add link:D:/Projetos/dsh-suite/packages/code-security
dsh plugin --profile desktop add link:D:/Projetos/dsh-suite/packages/docker

# Perfil web
dsh plugin --profile web add link:D:/Projetos/dsh-suite/packages/sql
dsh plugin --profile web add link:D:/Projetos/dsh-suite/packages/redis
dsh plugin --profile web add link:D:/Projetos/dsh-suite/packages/code-security
dsh plugin --profile web add link:D:/Projetos/dsh-suite/packages/docker
```

Troque `D:/Projetos/dsh-suite` pelo caminho real do clone. Um `link:` **não** instala as dependências do
pacote no perfil: rode `pnpm install` (ou `npm install`, no `dsh-redis`) **dentro da pasta do pacote** antes.
Feito isso, as dependências são resolvidas a partir do próprio pacote, e o perfil não precisa tê-las.

O `link:` também registra o plugin na lista de bundles do perfil: o `dsh plugin … add` acrescenta a entrada
correspondente em `dsh.profile.bundles` no `package.json` do perfil.

> O `dsh-docker` é publicado com escopo (`@stardustlc/dsh-docker`) e o `link:` mantém o escopo do pacote —
> não troque `@stardustlc/dsh-docker` por `dsh-docker` em nenhum dos comandos.

## Remoção

```bash
dsh plugin --profile desktop remove dsh-sql
dsh plugin --profile web    remove dsh-sql
```

Idem para `dsh-redis`, `dsh-code-security` e `@stardustlc/dsh-docker`. Reinicie o DSH depois de remover.

## Atualização

```bash
dsh plugin --profile desktop update dsh-sql
```

Verifique as versões publicadas com `npm view <pacote> version` e compare com a `version` do `package.json`
da pasta correspondente.

## Requisitos

Todos os quatro plugins exigem **DSH `>=0.2.2-rc.3`** (campo `engines.dsh` de cada `package.json`).

## Verificação

```bash
dsh --profile desktop --dump-config
```

A saída deve mostrar as linhas dos plugins instalados com o `config` do `cordis.patch.yml` aplicado. Para
conferir que o plugin carregou de fato, subia o perfil e olhe o log: o `dsh-redis`, por exemplo, registra
`[dsh-redis] conectando ao Redis...` ao abrir a conexão.

## Documentação de cada plugin

| Plugin | Como usar | Referência |
| --- | --- | --- |
| SQL | [`packages/sql/docs/USAGE.md`](../packages/sql/docs/USAGE.md) | [`REFERENCE.pt-BR.md`](../packages/sql/docs/REFERENCE.pt-BR.md) |
| Redis | [`packages/redis/docs/USAGE.md`](../packages/redis/docs/USAGE.md) | [`REFERENCE.pt-BR.md`](../packages/redis/docs/REFERENCE.pt-BR.md) |
| Segurança de código | [`packages/code-security/docs/USAGE.md`](../packages/code-security/docs/USAGE.md) | [`REFERENCE.pt.md`](../packages/code-security/docs/REFERENCE.pt.md) |
| Docker | [`packages/docker/docs/USAGE.md`](../packages/docker/docs/USAGE.md) | [`REFERENCE.pt.md`](../packages/docker/docs/REFERENCE.pt.md) |
