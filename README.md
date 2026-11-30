<p align="center">
  <img src="assets/logo-cloudpilot.png" alt="CloudPilot" width="720">
</p>

<h1 align="center">dhs-suite</h1>

<p align="center">
  <img src="assets/plugins/sql.webp" width="72" alt="Plugin SQL">
  <img src="assets/plugins/redis.webp" width="72" alt="Plugin Redis">
  <img src="assets/plugins/docker.webp" width="72" alt="Plugin Docker">
  <img src="assets/plugins/code-security.webp" width="72" alt="Plugin Code Security">
</p>

<p align="center"><strong>Quatro plugins de infraestrutura como plugins locais do DeepSeek Harness.</strong></p>

Suíte de plugins do [DeepSeek Harness](https://github.com/DeepSeek-Harness) reunidos em um único repositório.

O repositório é um **umbrella**: cada pacote em `packages/` continua sendo um pacote npm independente, com
seu próprio versionamento, changelog, ciclo de release e lockfile. O `dsh-suite` existe para dar um único
lugar de trabalho, revisão e cópia de segurança para os quatro plugins.

## Layout

```
dsh-suite/
├── packages/
│   ├── code-security/   dsh-code-security          v0.10.5   segurança de código, SAST, secrets, deps
│   ├── docker/          @stardustlc/dsh-docker    v0.5.25   operação de contêineres
│   ├── redis/           dsh-redis                 v0.1.0    cache, datastore e locks distribuídos
│   └── sql/             dsh-sql                   v0.9.6    acesso a PostgreSQL/MySQL/SQLite
├── brand/               a marca E F Cunha, fonte de todas as imagens
├── scripts/             geradores de ícones, capas, banners e diagramas
├── package.json         orquestrador de build/test
└── .gitignore
```

## Origem dos pacotes

Os três projetos que compõem a suíte vieram de repositórios independentes, preservados como referência
upstream no campo `repository` de cada `package.json`:

| | Plugin | Ferramentas |
| :-- | :-- | :-- |
| <img src="assets/plugins/sql.webp" width="36" alt="SQL"> | **SQL** | `sql_list`, `sql_query`, `sql_exec`, `sql_schema`, `sql_stats`, `sql_health` |
| <img src="assets/plugins/redis.webp" width="36" alt="Redis"> | **Redis** | 13 ferramentas de cache, datastore e lock distribuído |
| <img src="assets/plugins/docker.webp" width="36" alt="Docker"> | **Docker** | `docker_ps`, `docker_logs`, `docker_images`, `docker_inspect`, `docker_exec`, `docker_manage`, `docker_health` |
| <img src="assets/plugins/code-security.webp" width="36" alt="Code Security"> | **Code Security** | 10 ferramentas de varredura, diff, dependências e política |

> O repositório `dsh-suite` mantinha `packages/sql` na raiz e `packages/redis` como subpacote. Ao consolidar
> na suíte, os dois viraram pacotes irmãos — o campo `repository.directory` de `packages/redis` ainda aponta
> para `packages/redis` do upstream, que é a referência correta do código de origem.

## Instalação no DSH (desktop e web)

Cada plugin da suíte instala no perfil **desktop** (aplicativo local) ou no perfil **web** (DSH web). Os
perfis são independentes: instalar em um não instala no outro.

| Plugin | Pacote no npm | Pasta na suíte |
| --- | --- | --- |
| SQL | `dsh-sql` | `packages/sql` |
| Redis | `dsh-redis` | `packages/redis` |
| Segurança de código | `dsh-code-security` | `packages/code-security` |
| Docker | `@stardustlc/dsh-docker` | `packages/docker` |

```bash
# Perfil desktop
dsh plugin --profile desktop add dsh-sql
# Perfil web
dsh plugin --profile web add dsh-sql
```

O mesmo vale para `dsh-redis`, `dsh-code-security` e `@stardustlc/dsh-docker`. Pelo painel, o caminho
equivalente é **Plugins → Adicionar plugin**. **Reinicie o DSH depois de instalar** — a composição do
perfil é montada no boot.

`dsh-sql` e `dsh-redis` estão no repositório à frente do npm: instalar pelo npm entrega uma versão mais
antiga. Para rodar o código daqui, instale a pasta local por `link:`:

```bash
dsh plugin --profile desktop add link:D:/Projetos/dsh-suite/packages/sql
```

O guia completo — matriz de pacotes, instalação local, remoção, atualização e verificação — está em
**[`docs/INSTALL.md`](docs/INSTALL.md)**.

## Desenvolvimento: instalar as dependências

Cada pacote é instalado **na sua própria pasta**. Não há lockfile único: cada um carrega o seu, para que
atualizações de dependência de um plugin não quebrem o release de outro.

| Pacote | Gerenciador | Lockfile |
| --- | --- | --- |
| `packages/code-security` | pnpm 11.7.0 | `pnpm-lock.yaml` |
| `packages/docker` | pnpm 11.7.0 | `pnpm-lock.yaml` |
| `packages/redis` | npm | `package-lock.json` |
| `packages/sql` | pnpm 11.7.0 | `pnpm-lock.yaml` (há um `package-lock.json` residual de uma instalação npm avulsa) |

```bash
# PowerShell / bash, por pacote
cd packages/code-security && pnpm install
cd packages/docker       && pnpm install
cd packages/sql         && pnpm install
cd packages/redis       && npm install
```

## Build e testes

Os scripts da raiz delegam para cada pacote (`npm --prefix` funciona com qualquer gerenciador, porque o
`node_modules/.bin` do próprio pacote entra no `PATH` da execução):

```bash
npm run build       # compila os quatro pacotes
npm run typecheck   # tsc --noEmit nos quatro
npm run test        # suíte de testes dos quatro
```

Ou por pacote: `npm --prefix packages/sql test`.

## Consumo pelo DSH (desenvolvimento local)

Para trabalhar nos plugins sem publicar nada, aponte o perfil DSH para as pastas da suíte via dependências
`link:` — alterações no código são vistas pelo plugin sem republicar no npm:

```jsonc
// C:\Users\ECUNHA\.dsh\profiles\desktop\package.json
"@stardustlc/dsh-docker": "link:D:/Projetos/dsh-suite/packages/docker",
"dsh-code-security":      "link:D:/Projetos/dsh-suite/packages/code-security",
"dsh-redis":              "link:D:/Projetos/dsh-suite/packages/redis",
"dsh-sql":                "link:D:/Projetos/dsh-suite/packages/sql"
```

O mesmo vale para o perfil `web`. Depois de mudar os caminhos, recreie os links e reinicie o DSH:

```powershell
$nm = "$env:USERPROFILE\.dsh\profiles\desktop\node_modules"
Remove-Item "$nm\dsh-sql" -Force
New-Item -ItemType SymbolicLink -Path "$nm\dsh-sql" -Target "D:\Projetos\dsh-suite\packages\sql"
```

`lib/` é versionado de propósito: o `main` de cada plugin aponta para `lib/index.js`, e o `link:` do perfil
precisa de um pacote já compilado para carregar.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [`docs/INSTALL.md`](docs/INSTALL.md) | **Instalação no DSH (desktop e web)**, remoção, atualização e verificação |
| `packages/sql/docs/USAGE.md` | Como usar o SQL |
| `packages/redis/docs/USAGE.md` | Como usar o Redis |
| `packages/code-security/docs/USAGE.md` | Como usar a segurança de código |
| `packages/docker/docs/USAGE.md` | Como usar o Docker |

Cada pacote também traz `README` em português (BR) e em inglês, e `docs/REFERENCE.*.md` com a
referência de configuração.

## Marca

A identidade visual da suíte é a **E F Cunha Soft House**: o cubo isométrico com as letras E e F e as
trilhas de circuito, no gradiente azul da casa. O arquivo-fonte vive em `brand/`, e todo o resto das
imagens da suíte é gerado a partir dele — não edite os PNG, SVG e WebP das capas, dos ícones e dos
diagramas na mão.

```bash
# Ícones dos plugins, capas, banners e cartão da suíte
python scripts/make-brand.py

# Diagramas de workflow dos READMEs (claro, escuro e móvel, em pt-BR e en)
python scripts/make-workflows.py
```

| Arquivo | O que é |
| --- | --- |
| `brand/efcunha-logo.png` | O logo completo da casa: cubo e wordmark |
| `brand/efcunha-mark.png` | A marca: o cubo sozinho, em PNG com transparência |
| `brand/efcunha-wordmark.png` | O texto "E F Cunha Soft House", sem o cubo |
| `brand/efcunha-banner.png` | O banner oficial da casa, fonte da linguagem visual dos diagramas |
| `brand/efcunha-rocket.png` | O foguete do banner, extraído para os diagramas |
| `brand/efcunha-rocket-light.png` | O mesmo foguete na variante clara, para o tema escuro |
| `scripts/make-brand.py` | Gera os ícones (um por plugin), as capas, os banners e o cartão da suíte |
| `scripts/make-workflows.py` | Gera os diagramas de workflow na linguagem visual do banner da casa |

O ícone de cada plugin é o cubo da casa com o emblema da função do plugin num disco sobreposto
(cilindro de banco de dados, pilha de barras, caixa em isométrico e escudo). O `assets/plugin-icon.source.json`
de cada pacote registra como o arquivo foi produzido.

Os diagramas de workflow são desenhados do zero pelo script, a partir das medidas do banner
oficial: fundo com grade de pontos, hexágonos em contorno, a curva de crescimento com o foguete
e o cubo da casa como marca. Cada pacote publica quatro variantes (claro, escuro e as duas
móveis) em português do Brasil e em inglês.

## Release

Publicação continua **por pacote**, no ritmo de cada um. O fluxo não muda:

1. Trabalhar em `packages/<pacote>` e atualizar o `CHANGELOG.md` e a versão do `package.json` daquele pacote.
2. Rodar `npm --prefix packages/<pacote> test`.
3. Publicar aquele pacote (`npm publish` no diretório do pacote).

Um PR que toque em vários pacotes é válido, desde que a versão e o changelog de **cada** pacote afetado sejam
atualizados separadamente.

## Regras de contribuição

- Não cruzar fronteiras de pacote: um plugin não importa código de outro.
- `lib/` é gerado por `npm run build` e versionado junto com `src/`.
- Cada pacote mantém seu próprio `.gitignore`, `README` por idioma e `docs/`.
- O `README.md` da raiz descreve a suíte; os READMEs de cada pacote descrevem o plugin.
