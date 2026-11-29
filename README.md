# dsh-suite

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
├── package.json         orquestrador de build/test
└── .gitignore
```

## Origem dos pacotes

Os três projetos que compõem a suíte vieram de repositórios independentes, preservados como referência
upstream no campo `repository` de cada `package.json`:

| Repositório upstream | Pacote nesta suíte | Perfis que consomem |
| --- | --- | --- |
| [efcunha/dsh-database](https://github.com/efcunha/dsh-database) | `packages/sql` (raiz do repo) e `packages/redis` (subpacote) | `dsh-sql`, `dsh-redis` |
| [STARDUSTLC666/dsh-docker](https://github.com/STARDUSTLC666/dsh-docker) | `packages/docker` | `@stardustlc/dsh-docker` |
| [STARDUSTLC666/dsh-code-security](https://github.com/STARDUSTLC666/dsh-code-security) | `packages/code-security` | `dsh-code-security` |

> O repositório `dsh-database` mantinha `packages/sql` na raiz e `packages/redis` como subpacote. Ao consolidar
> na suíte, os dois viraram pacotes irmãos — o campo `repository.directory` de `packages/redis` ainda aponta
> para `packages/redis` do upstream, que é a referência correta do código de origem.

## Instalação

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

## Consumo pelo DSH

O perfil DSH aponta para as pastas da suíte via dependências `link:`, então alterações no código são
vistas pelo plugin sem republicar no npm:

```jsonc
// C:\Users\ECUNHA\.dsh\profiles\desktop\package.json
"@stardustlc/dsh-docker": "link:D:/Projetos/dsh-suite/packages/docker",
"dsh-code-security":      "link:D:/Projetos/dsh-suite/packages/code-security",
"dsh-redis":              "link:D:/Projetos/dsh-suite/packages/redis",
"dsh-sql":                "link:D:/Projetos/dsh-suite/packages/sql"
```

Depois de mudar os caminhos, recreie os links e reinicie o DSH:

```powershell
$nm = "$env:USERPROFILE\.dsh\profiles\desktop\node_modules"
Remove-Item "$nm\dsh-sql" -Force
New-Item -ItemType SymbolicLink -Path "$nm\dsh-sql" -Target "D:\Projetos\dsh-suite\packages\sql"
```

`lib/` é versionado de propósito: o `main` de cada plugin aponta para `lib/index.js`, e o `link:` do perfil
precisa de um pacote já compilado para carregar.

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
