# Registro de validação do dsh-sql

[English](VALIDATION.en.md)

## 2026-10-28: 0.5.5

[Correções e limites de aceitação desta rodada](validation-0.5.5.md) · [English](validation-0.5.5.en.md).

Esta página reúne o histórico de validação do README original, preservando as versões, datas e escopos da época. Testes automatizados, verificações de inicialização, operações no navegador e aceitação em serviços reais são registrados separadamente e não se substituem. Os arquivos mais detalhados de aceitação por versão continuam no repositório.

## 0.5.4 (2026-10-28)

- Windows / Node 24.16.0: 71 verificações aprovadas, incluindo uma regressão de integração opcional com PostgreSQL 17.10 real. Banco de testes, tabelas, funções e conta são fixtures isoladas.
- Reproduzido na 0.5.3: depois que uma consulta alterava `default_transaction_read_only`, um SELECT seguinte conseguia gravar por meio de uma função. A 0.5.4 rejeita essa escrita no mesmo banco real, e a consulta permanece sempre em transação somente leitura.
- Cobertura em PostgreSQL real: os dois estados do interruptor readOnly, consultas limitadas e ilimitadas, alteração de configurações da transação atual, rejeição de múltiplos comandos, rejeição de funções de escrita, recuperação após erro, limitação de linhas, cancelamento e escrita legítima via exec. No MySQL foram validados apenas os eventos de stream e o ciclo de vida da conexão com fixtures do mysql2 real, sem conexão a um serviço MySQL real.
- DSH 0.2.1-rc.3 oficial, versão nativa web: a entrada das ferramentas rejeitou as múltiplas instruções e a escrita via PRAGMA do Issue #3 original; o cartão de aprovação no navegador exibiu o DROP que ficava depois dos 200 caracteres e, ao recusar, os dados reais do SQLite permaneceram intactos. O navegador usado foi o Chrome em segundo plano; a janela nativa do Electron não foi validada.
- Para rodar a regressão opcional de PostgreSQL: grave o JSON do objeto de conexão na variável de ambiente `DSH_SQL_TEST_POSTGRES` em um ambiente de teste dedicado e execute `pnpm test`; quando ela não está definida, o item de integração é explicitamente ignorado, sem iniciar nem baixar banco algum.

## Registro original em chinês (traduzido)

Host de validação: Harness `0.2.0-rc.1` compilado a partir do código-fonte oficial (commit `407e65c8`) + Node `24.16.0` (2026-09-28). As 53 verificações do plugin passaram em ambiente isolado; no mesmo host, 18 plugins carregaram juntos, registrando 6 ferramentas, com os schemas das ferramentas e o contrato de verificação de saúde aprovados. Nesta rodada não foram usadas portas reais nem serviços externos.

## Registro original em inglês

Validation host: Harness `0.2.0-rc.1` built from official sources (commit `407e65c8`) with Node `24.16.0` on 2026-09-28. All 53 plugin tests pass in an isolated environment; all 18 plugins mount together in one host registering 6 tools, with tool schemas and health-check contracts passing. No live ports or external services were exercised in this round.
