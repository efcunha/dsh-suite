**Português (BR)** · [简体中文](README.zh.md) · [English](README.en.md)

# Docker

> **No DeepSeek Harness, faça inspeção somente leitura de contêineres e logs, e só aplique mudanças depois da aprovação.**

DeepSeek Harness (`>=0.2.2-rc.3`) plugin de gerenciamento de Docker: inspeção do estado de contêineres e imagens, diagnóstico por logs e `exec` sob aprovação do host, além de operações de ciclo de vida protegidas por gate de aprovação, com suporte a hot reload do Cordis.

[![npm](https://img.shields.io/npm/v/@stardustlc/dsh-docker)](https://www.npmjs.com/package/@stardustlc/dsh-docker) [![downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-docker-downloads.svg)](https://www.npmjs.com/package/@stardustlc/dsh-docker) [![total downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-docker-total-downloads.svg)](https://www.npmjs.com/package/@stardustlc/dsh-docker)

**[Principais recursos](#principais-recursos) · [Instalação](#instalação) · [Como usar](#como-usar) · [Referência completa](https://github.com/STARDUSTLC666/dsh-docker/blob/master/docs/REFERENCE.pt.md)**

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 640px)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-docker/master/docs/assets/intro/workflow-zh-mobile-dark.svg">
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-docker/master/docs/assets/intro/workflow-zh-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/STARDUSTLC666/dsh-docker/master/docs/assets/intro/workflow-zh-dark.svg">
  <img src="https://raw.githubusercontent.com/STARDUSTLC666/dsh-docker/master/docs/assets/intro/workflow-zh-light.svg" alt="No DSH, veja o estado dos contêineres, leia logs e resolva problemas. · Fluxo ilustrado" width="100%">
</picture>

## Principais recursos

| Recurso | Descrição |
| :--- | :--- |
| **Inspeção somente leitura** | Consulte o estado de execução dos contêineres, a lista de imagens, o mapeamento de portas, o horário de inicialização e o autoteste de saúde do motor, sem risco de destruição |
| **Diagnóstico por logs** | Puxe os logs recentes de contêineres com falha ou encerrados e localize a causa do erro combinando com o código do workspace |
| **Execução controlada e gate de aprovação** | Comandos de diagnóstico dentro do contêiner (`exec`) e operações destrutivas de ciclo de vida (`stop` / `restart` / `rm`) passam por aprovação explícita do host (`start` é liberado direto), com retorno claro do motivo da permissão |

## Instalação

Instale `@stardustlc/dsh-docker` pelo painel **Plug-ins** do DSH Desktop ou pela linha de comando:

```bash
dsh plugin --profile desktop add @stardustlc/dsh-docker
```

Na versão web, troque `desktop` por `web` e reinicie o DSH após a instalação. Requisito do host: `>=0.2.2-rc.3`.

## Como usar

1. **Confirme o motor de containers em execução**: inicie o Docker Desktop ou o daemon; a inspeção de estado e a leitura de logs são somente leitura do começo ao fim.
2. **Localize o contêiner com problema**: peça ao assistente para listar os contêineres que falharam e trazer as últimas linhas de log com erro, e combine com o código do projeto para achar a causa.
3. **Aplique a mudança depois da aprovação**: quando for preciso rodar um comando dentro do contêiner ou reiniciar/parar/remover um contêiner, confira o cartão de confirmação do host antes de liberar e confira os logs de novo.

### Exemplos de conversa

- **Diagnóstico somente leitura**: `Quais contêineres estão rodando ou caíram agora? Traga as últimas 100 linhas de log do contêiner com erro e analise a causa. Não reinicie ainda.`
- **Conferência do ambiente de integração**: `Verifique se a versão da imagem, o mapeamento de portas e a saúde dos contêineres de banco e cache batem com a configuração do projeto.`
- **Reinício com confirmação**: `Reinicie o contêiner api-server (pergunte antes de executar) e depois veja os logs mais recentes para confirmar que não há erros.`

## Operação remota por SSH

O plugin pode falar com um daemon de containers **em outra máquina**, por SSH, sem tocar no Docker local. Configure no `cordis.patch.yml` do perfil:

```yaml
- id: docker
  name: "@stardustlc/dsh-docker"
  config:
    timeoutMs: 60000
    remote: true
    remoteHost: admin@86.48.21.112
    remoteKeyPath: 'C:\Users\ECUNHA\.ssh\id_ed25519_contabo'
    remoteBinary: podman
    remoteCommand: ['sudo', '-n', 'stackctl', 'shell', '--']
```

No modo remoto:

- `docker_ps`, `docker_images`, `docker_inspect`, `docker_logs`, `docker_exec` e `docker_manage` são executados no host remoto, via `ssh`; o gate de aprovação do host continua valendo.
- A saída do Podman é interpretada: `--format json` do Podman devolve um **array**, com `Id` (não `ID`) e `Names` como lista; o tamanho das imagens vem em bytes e a data de criação em epoch Unix.
- Os logs do Podman saem no **stderr** do remoto, e não no stdout.
- O prefixo `remoteCommand` precisa apontar para o comando real do daemon. Em stacks rootless de Podman, o runtime fica dentro do `stackctl` e o usuário padrão não enxerga contêiner nenhum: chame `sudo -n stackctl shell -- podman …`.

Use `docker_health` para conferir a conexão: ele valida a chave SSH, o destino e a versão do servidor remoto.

## O que saber antes de começar

- É preciso um Docker Engine em execução na máquina local e o usuário atual precisa ter acesso; as operações de escrita são limitadas pela política de aprovação do host.
- No modo remoto, a chave SSH precisa existir no caminho configurado e o usuário remoto precisa poder executar o prefixo de `remoteCommand` sem senha interativa.
- Configuração completa, ferramentas e diagnóstico de erros em [Referência completa](https://github.com/STARDUSTLC666/dsh-docker/blob/master/docs/REFERENCE.pt.md).

## Atualização do plugin

Confira atualizações na parte de baixo da página nativa do plugin. A verificação é automática por padrão, **a instalação automática não é**; componentes gerenciados pela Suite acompanham a atualização do pacote inteiro.

## Documentação e feedback

- [Uso, configuração e limites completos](https://github.com/STARDUSTLC666/dsh-docker/blob/master/docs/REFERENCE.pt.md) · [Registro de mudanças](https://github.com/STARDUSTLC666/dsh-docker/blob/master/CHANGELOG.md) · [Histórico de validação](https://github.com/STARDUSTLC666/dsh-docker/blob/master/docs/VALIDATION.md)
- Contribua com Star, [Issues](https://github.com/STARDUSTLC666/dsh-docker/issues) e [PRs](https://github.com/STARDUSTLC666/dsh-docker/pulls) (no feedback, informe a versão e os passos de reprodução e remova credenciais).

## License

[MIT](https://github.com/STARDUSTLC666/dsh-docker/blob/master/LICENSE)

<a id="dependencias-e-configuracao"></a>
