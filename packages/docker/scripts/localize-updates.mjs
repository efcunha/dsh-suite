#!/usr/bin/env node
/**
 * Localize the injected @stardustlc/dsh-updates client inside lib/update-client.js to pt-BR.
 *
 * Why this step exists
 * --------------------
 * `npm run build` is `tsc` -> scripts/build-updates.mjs.
 * The last step injects the shared update controls, whose copy is Chinese/English:
 * their translations live in `t(zh, en)` calls where the Chinese branch is the
 * default. The dsh-docker plugin is pt-BR, so the generated artifact must not
 * expose Chinese text. This script rewrites the generated artifact in place,
 * after the injection, and never touches any other file.
 *
 * How it localizes
 * ----------------
 * 1. MAP rewrites every Chinese string literal of the injected module to natural
 *    pt-BR, and PARTICIPANT_LABEL rewrites the participant metadata label (that one
 *    is a JSON string, not a `t(...)` argument). Replacements are literal and
 *    include the surrounding quotes, so a short label (the one-character "close"
 *    action) can never corrupt a longer one (the "dismiss the notice" action).
 *    English second arguments of `t(zh, en)` stay untouched on purpose: they
 *    remain in the artifact but are unreachable while the locale is forced to
 *    Portuguese.
 * 2. STRUCTURAL_EDITS forces the module into its Portuguese branch:
 *    - `language()` returned 'en' for English locales and 'zh' otherwise. It now
 *      always returns 'pt'. Every consumer tests `language() === 'en'`, so 'pt'
 *      selects the branch that MAP has just translated (the former Chinese one)
 *      and the English branch keeps working untouched if the force is ever undone.
 *    - the only Intl use is
 *      `toLocaleString(language() === 'en' ? 'en-US' : 'zh-CN')`; it becomes
 *      'pt-BR'. Without that, timestamps would still use Chinese date conventions.
 *    - the busy/dirty label probes keep their existing alternatives and add the
 *      Portuguese labels the host plugin pages render: Salvando, Salvar, Salvar
 *      alterações, Salvar configurações. The Chinese alternatives are preserved
 *      as \uXXXX escapes instead of raw characters so the artifact stays free of
 *      CJK; the regexes keep matching those host labels.
 * 3. Idempotence: each replacement is a no-op when its source text is absent, and
 *    the run always ends by asserting that lib/update-client.js contains zero CJK
 *    characters. Running this script twice changes nothing; running the full
 *    `npm run build` twice yields the same artifact because build-updates.mjs
 *    regenerates the Chinese original before this step runs again.
 *
 * Failure mode: if the expected structure is missing (injection markers,
 * `language()`, the probes) or any CJK character survives the map, the script
 * exits non-zero and prints the offending text, so a new @stardustlc/dsh-updates
 * version can never silently ship an untranslated panel.
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const target = join(root, 'lib', 'update-client.js')

// Marker of the injected update client, written by scripts/build-updates.mjs.
const BODY_START = '/* STARDUSTLC_UPDATE_CLIENT_BODY_START */'
const BODY_END = '/* STARDUSTLC_UPDATE_CLIENT_BODY_END */'

/**
 * Participant label of this plugin inside the participant metadata that build-updates
 * appends to the artifact. Unlike the other packages, dsh-docker is registered in
 * @stardustlc/dsh-updates with an already Latin label, so this entry only keeps it
 * stable. It is a JSON double-quoted value, so it is handled apart from MAP (whose
 * entries are single-quoted `t(...)` arguments).
 */
const PARTICIPANT_LABEL = { from: '"Docker"', to: '"Docker"' }

/**
 * Source string -> pt-BR. Keys are the exact Chinese literals of the injected
 * module (v0.2.11); values are the replacement inside the same single quotes.
 * Keep values free of apostrophes, backslashes and newlines: they are inserted
 * verbatim into a single-quoted JavaScript literal.
 */
const MAP = {
  '\u6709\u672a\u4fdd\u5b58\u7684\u4fee\u6539。\u8bf7\u5148\u4fdd\u5b58\u6216\u653e\u5f03\u4fee\u6539，\u518d\u66f4\u65b0。': 'Há alterações não salvas. Salve-as ou descarte-as antes de atualizar.',
  '\u6709\u9875\u9762\u64cd\u4f5c\u6216\u5bf9\u8bdd\u6846\u5c1a\u672a\u7ed3\u675f，\u8bf7\u5b8c\u6210\u540e\u518d\u8bd5。': 'Há uma operação de página ou um diálogo em andamento. Conclua-a antes de tentar novamente.',
  '\u8fd8\u6709\u7a97\u53e3\u72b6\u6001\u672a\u786e\u8ba4，\u6216\u65e7\u7248\u63d2\u4ef6\u5c1a\u672a\u63d0\u4f9b\u72b6\u6001\u4fdd\u62a4。\u8bf7\u5237\u65b0\u76f8\u5173\u7a97\u53e3，\u5fc5\u8981\u65f6\u5148\u624b\u52a8\u66f4\u65b0\u65e7\u7248\u63d2\u4ef6。': 'Ainda há janelas com estado não confirmado, ou um plugin antigo não oferece proteção de estado. Atualize as janelas afetadas e, se necessário, atualize o plugin antigo manualmente.',
  'DSH \u6b63\u5728\u6267\u884c\u4efb\u52a1\u6216\u5b89\u88c5，\u8bf7\u7b49\u64cd\u4f5c\u7ed3\u675f。': 'O DSH está executando uma tarefa ou instalação. Aguarde a conclusão.',
  '\u65e0\u6cd5\u786e\u8ba4\u4efb\u52a1\u662f\u5426\u7a7a\u95f2，\u5df2\u6682\u505c\u5b89\u88c5。': 'Não foi possível confirmar se a tarefa está ociosa; a instalação foi pausada.',
  '\u66f4\u65b0\u670d\u52a1\u9700\u8981\u91cd\u542f\u540e\u7ee7\u7eed。\u8bf7\u5728\u65b9\u4fbf\u65f6\u624b\u52a8\u91cd\u542f DSH。': 'O serviço de atualização precisa de uma reinicialização para continuar. Reinicie o DSH manualmente quando for conveniente.',
  '\u4e0a\u6b21\u5b89\u88c5\u672a\u786e\u8ba4\u6216\u6062\u590d\u5931\u8d25。\u8bf7\u5728\u5b98\u65b9\u63d2\u4ef6\u7ba1\u7406\u4e2d\u68c0\u67e5\u5e76\u4fee\u590d，\u4e4b\u540e\u624b\u52a8\u91cd\u542f DSH。': 'A última instalação não foi confirmada ou a recuperação falhou. Verifique e corrija no gerenciamento nativo de plugins e reinicie o DSH manualmente.',
  '\u68c0\u67e5\u7ed3\u679c\u5df2\u8fc7\u671f，\u8bf7\u91cd\u65b0\u68c0\u67e5。': 'A verificação expirou. Verifique novamente.',
  '\u53d1\u73b0\u66f4\u65b0\u7684\u53d1\u5e03\u7248\u672c（\u6216\u53d1\u5e03\u4fe1\u606f\u5df2\u66f4\u65b0），\u5df2\u5237\u65b0\u81f3\u6700\u65b0\u72b6\u6001，\u8bf7\u518d\u6b21\u786e\u8ba4\u5b89\u88c5。': 'Uma versão mais recente (ou metadados atualizados) foi encontrada e a página foi atualizada; confirme novamente para instalar.',
  '\u53e6\u4e00\u4e2a\u7a97\u53e3\u4fee\u6539\u4e86\u504f\u597d，\u5df2\u5237\u65b0，\u8bf7\u91cd\u8bd5。': 'Outra janela alterou as preferências; elas foram recarregadas. Tente novamente.',
  '\u66f4\u65b0\u504f\u597d\u6587\u4ef6\u65e0\u6cd5\u8bfb\u53d6，\u81ea\u52a8\u5b89\u88c5\u5df2\u5173\u95ed。\u8bf7\u68c0\u67e5\u5f53\u524d profile \u7684 stardustlc-plugin-updates.json。': 'Não foi possível ler o arquivo de preferências; a instalação automática está desativada. Verifique stardustlc-plugin-updates.json neste profile.',
  '\u7248\u672c\u5df2\u53d8\u5316\u6216\u6682\u4e0d\u517c\u5bb9，\u8bf7\u91cd\u65b0\u68c0\u67e5。': 'A versão mudou ou está temporariamente incompatível. Verifique novamente.',
  '\u672c\u5730\u6e90\u7801、Git \u7b49\u5b89\u88c5，\u8bf7\u901a\u8fc7\u539f\u5b89\u88c5\u65b9\u5f0f\u66f4\u65b0。': 'Instalações locais, via Git ou de outras fontes devem ser atualizadas pelo método de instalação original.',
  '\u8fd9\u4e2a\u63d2\u4ef6\u968f Suite \u5b89\u88c5，\u901a\u8fc7 Suite \u66f4\u65b0。': 'Este plugin foi instalado pelo Suite e é atualizado pelo Suite.',
  '\u53ea\u6709 profile \u62e5\u6709\u8005\u80fd\u7ba1\u7406\u66f4\u65b0。': 'Somente o proprietário do profile pode gerenciar atualizações.',
  '\u5bbf\u4e3b\u88c5\u5165\u7684\u7248\u672c\u4e0e\u76ee\u6807\u4e0d\u540c。\u8bf7\u91cd\u65b0\u68c0\u67e5\u7248\u672c\u548c\u8f6f\u4ef6\u6e90\u7b56\u7565。': 'A versão carregada pelo host difere do destino. Verifique a versão e a política de origem.',
  '\u5bbf\u4e3b\u88c5\u5165\u7684\u5305\u6216\u7248\u672c\u4e0e\u76ee\u6807\u4e0d\u540c。\u8bf7\u68c0\u67e5\u7248\u672c\u548c\u8f6f\u4ef6\u6e90\u7b56\u7565。': 'O pacote ou a versão carregada pelo host difere do destino. Verifique a versão e a política de origem.',
  '\u5c1a\u672a\u786e\u8ba4\u65b0\u7248\u5df2\u52a0\u8f7d，\u8bf7\u5728\u63d2\u4ef6\u8be6\u60c5\u4e2d\u68c0\u67e5\u5f53\u524d\u7248\u672c。': 'A nova versão ainda não foi confirmada. Verifique a versão instalada nos detalhes do plugin.',
  '\u6784\u5efa\u811a\u672c\u7b49\u5f85\u6279\u51c6。\u8bf7\u67e5\u770b\u539f\u751f\u63d2\u4ef6\u7ba1\u7406\u4e2d\u7684\u5b89\u88c5\u63d0\u793a。': 'Os scripts de build aguardam aprovação. Consulte os detalhes da instalação no gerenciamento nativo de plugins.',
  '\u5bbf\u4e3b\u6682\u65f6\u65e0\u6cd5\u70ed\u5378\u8f7d\u65e7\u7248（\u901a\u5e38\u56e0\u672c\u8f6e\u521a\u66f4\u65b0\u8fc7\u5176\u4ed6\u5171\u7528\u5e95\u5c42\u4f9d\u8d56\u7684\u63d2\u4ef6，\u5185\u5b58\u8def\u5f84\u5f85\u5237\u65b0；\u6216\u540c\u65f6\u542f\u7528\u4e86\u5305\u542b\u6b64\u7ec4\u4ef6\u7684\u7ec4\u5408\u5305）：\u76f4\u63a5\u624b\u52a8\u91cd\u542f\u4e00\u6b21 DSH \u5373\u53ef\u7ee7\u7eed\u66f4\u65b0，\u65e0\u9700\u9010\u4e2a\u505c\u7528\u63d2\u4ef6。': 'O host não consegue descarregar a versão anterior a quente agora (normalmente porque outro plugin que compartilha dependências foi atualizado nesta sessão, ou porque um pacote que contém este componente também está ativo): reinicie o DSH uma vez e tente novamente, sem desativar plugins um por um.',
  '\u8be5\u5305\u5df2\u5728\u5f53\u524d\u914d\u7f6e\u4e2d，\u8bf7\u5237\u65b0\u6216\u91cd\u542f DSH \u540e\u67e5\u770b\u5f53\u524d\u7248\u672c。': 'Este pacote já está presente no profile; atualize a página ou reinicie o DSH para verificar a versão.',
  '\u76ee\u6807\u7248\u672c\u4e0e\u5f53\u524d\u8fd0\u884c\u7684 DSH \u7248\u672c\u4e0d\u517c\u5bb9。': 'A versão de destino é incompatível com a versão do DSH em execução.',
  '\u5f53\u524d\u914d\u7f6e\u672a\u542f\u7528\u70ed\u91cd\u8f7d，\u9700\u5173\u95ed DSH \u540e\u518d\u901a\u8fc7\u547d\u4ee4\u884c\u66f4\u65b0。': 'Este profile não usa recarga a quente; feche o DSH e atualize pela linha de comando.',
  '\u6b64\u5185\u7f6e\u6216\u53d7\u4fdd\u62a4\u63d2\u4ef6\u4e0d\u652f\u6301\u5728\u6b64\u5904\u79fb\u9664\u66ff\u6362。': 'Este pacote embutido ou protegido não pode ser substituído aqui.',
  '\u8fde\u63a5 npm \u6e90\u65f6\u7f51\u7edc\u4e2d\u65ad，\u8bf7\u7a0d\u540e\u91cd\u8bd5。': 'Falha de rede ao acessar o registro npm. Tente novamente em instantes.',
  '\u5305\u7ba1\u7406\u5668\u8bf7\u6c42\u8d85\u65f6，\u8bf7\u68c0\u67e5\u7f51\u7edc\u540e\u91cd\u8bd5。': 'O gerenciador de pacotes esgotou o tempo limite. Verifique a conexão e tente novamente.',
  '\u672a\u627e\u5230\u76ee\u6807\u7248\u672c\u6216\u5df2\u88ab\u6e90\u64a4\u56de，\u8bf7\u91cd\u65b0\u68c0\u67e5\u66f4\u65b0。': 'A versão de destino não foi encontrada no registro. Verifique novamente.',
  '\u6ca1\u6709\u5339\u914d\u5f53\u524d\u517c\u5bb9\u6027\u8981\u6c42\u7684\u5df2\u53d1\u5e03\u7248\u672c。': 'Nenhuma versão publicada atende aos requisitos de compatibilidade atuais.',
  '\u4e0b\u8f7d\u5305\u7684\u5b8c\u6574\u6027\u6821\u9a8c\u672a\u901a\u8fc7，\u5df2\u653e\u5f03\u5b89\u88c5，\u8bf7\u91cd\u8bd5。': 'A verificação de integridade do pacote falhou; a instalação foi abortada. Tente novamente.',
  '\u78c1\u76d8\u7a7a\u95f4\u4e0d\u8db3，\u8bf7\u6e05\u7406\u540e\u91cd\u8bd5。': 'Espaço em disco insuficiente. Libere espaço e tente novamente.',
  '\u65e0\u6743\u5199\u5165\u5f53\u524d profile \u76ee\u5f55，\u8bf7\u68c0\u67e5\u6587\u4ef6\u6743\u9650。': 'Permissão negada ao gravar no diretório deste profile. Verifique as permissões.',
  '\u672a\u68c0\u6d4b\u5230\u53ef\u7528\u7684 pnpm，\u8bf7\u5728\u73af\u5883\u6216\u5bbf\u4e3b\u63d2\u4ef6\u8bbe\u7f6e\u4e2d\u68c0\u67e5。': 'O pnpm não está disponível para o gerenciador de pacotes do host. Verifique o ambiente ou as configurações do plugin.',
  '\u5bbf\u4e3b\u5305\u7ba1\u7406\u5668\u672a\u80fd\u5b8c\u6210\u64cd\u4f5c，\u53ef\u5728\u539f\u751f「\u63d2\u4ef6」\u8be6\u60c5\u9875\u70b9\u51fb\u66f4\u65b0\u67e5\u770b\u5b8c\u6574\u65e5\u5fd7。': 'O gerenciador de pacotes do host não concluiu a operação. Repita nos detalhes nativos do plugin para ver os logs completos.',
  '\u64cd\u4f5c\u672a\u5b8c\u6210，\u8bf7\u5237\u65b0\u540e\u91cd\u8bd5。DSH \u4e0d\u4f1a\u56e0\u6b64\u81ea\u52a8\u91cd\u542f。': 'A operação não pôde ser concluída. Atualize a página e tente novamente. O DSH não será reiniciado automaticamente.',
  '\u9700\u8981\u6362\u6210\u4e0e\u8be5\u7248\u672c\u5339\u914d\u7684 DSH \u672c\u4f53': 'precisa de uma versão do DSH diferente',
  '\u9700\u8981\u6362\u6210\u4e0e\u8be5\u7248\u672c\u5339\u914d\u7684 Node.js': 'precisa de uma versão do Node.js diferente',
  '\u4f5c\u8005\u5df2\u628a\u8fd9\u4e2a\u7248\u672c\u6807\u8bb0\u4e3a\u5f03\u7528': 'o autor marcou esta versão como obsoleta',
  '\u8fd9\u4e2a\u7248\u672c\u4e0d\u662f\u53ef\u52a0\u8f7d\u7684 DSH \u63d2\u4ef6\u5305': 'esta versão não é um pacote de plugin DSH carregável',
  '\u53d1\u5e03\u5143\u6570\u636e\u7684\u517c\u5bb9\u8303\u56f4\u4e0e\u5f53\u524d\u73af\u5883\u4e0d\u7b26': 'a faixa de compatibilidade publicada não corresponde a este ambiente',
  '\u5bbf\u4e3b\u6b63\u5728\u68c0\u67e5\u7248\u672c': 'O host está verificando a versão',
  '\u6b63\u5728\u5378\u8f7d\u65e7\u7248': 'Descarregando a versão anterior',
  '\u6b63\u5728\u52a0\u8f7d\u65b0\u7248': 'Carregando a nova versão',
  '\u6b63\u5728\u6062\u590d\u65e7\u7248': 'Restaurando a versão anterior',
  '\u6b63\u5728\u6838\u5bf9\u7248\u672c': 'Verificando a versão',
  '\u6b63\u5728\u5b89\u88c5': 'Instalando',
  '\u6b63\u5728\u8bf7\u6c42\u53d6\u6d88': 'Solicitando cancelamento',
  '\u5df2\u66f4\u65b0': 'Atualizado',
  '\u5df2\u5b89\u88c5，\u7b49\u5f85\u4f60\u624b\u52a8\u91cd\u542f': 'Instalado; reinicie manualmente',
  '\u66f4\u65b0\u672a\u6210\u529f，\u5df2\u6062\u590d\u539f\u7248\u672c': 'A atualização falhou; versão anterior restaurada',
  '\u6062\u590d\u672a\u6210\u529f，\u8bf7\u68c0\u67e5\u5b98\u65b9\u63d2\u4ef6\u7ba1\u7406': 'A recuperação falhou; verifique o gerenciamento nativo de plugins',
  '\u7ed3\u679c\u672a\u786e\u8ba4，\u8bf7\u68c0\u67e5\u5b98\u65b9\u63d2\u4ef6\u7ba1\u7406': 'Resultado não confirmado; verifique o gerenciamento nativo de plugins',
  '\u5df2\u53d6\u6d88': 'Cancelado',
  '\u66f4\u65b0\u672a\u6210\u529f': 'A atualização falhou',
  ' · \u81ea\u52a8\u66f4\u65b0\u4e0e\u53cd\u9988': ' · Atualização automática e feedback',
  ' · \u7248\u672c\u4e0e\u66f4\u65b0': ' · Versão e atualizações',
  '\u6b63\u5728\u8bfb\u53d6\u66f4\u65b0\u72b6\u6001…': 'Carregando o status de atualização…',
  '\u6b64\u63d2\u4ef6\u5c1a\u672a\u5b89\u88c5\u6216\u5df2\u4ece\u5f53\u524d profile \u79fb\u9664。': 'Este plugin não está instalado no profile atual.',
  '\u66f4\u65b0\u8bb0\u5f55': 'Notas da versão',
  '\u6b63\u5728\u8bfb\u53d6…': 'Carregando…',
  '\u66f4\u65b0\u8bb0\u5f55\u5185\u5bb9': 'Conteúdo das notas da versão',
  '\u672a\u627e\u5230\u6b64\u7248\u672c\u7684\u72ec\u7acb\u66f4\u65b0\u8bb0\u5f55。': 'Nenhuma nota separada foi encontrada para esta versão.',
  '\u67e5\u770b\u4ed3\u5e93\u66f4\u65b0\u8bb0\u5f55': 'Ver o changelog do repositório',
  '\u65ad\u5f00\u7684\u7a97\u53e3\u90fd\u5df2\u5173\u95ed？': 'As janelas desconectadas foram fechadas?',
  '\u5173\u95ed': 'Fechar',
  '\u53ea\u6e05\u9664\u8d85\u8fc7 45 \u79d2\u672a\u56de\u5e94\u7684\u5176\u4ed6\u7a97\u53e3\u8bb0\u5f55。\u8bf7\u5148\u786e\u8ba4\u5b83\u4eec\u5df2\u7ecf\u5173\u95ed；\u4ecd\u5728\u4f7f\u7528\u7684\u7a97\u53e3\u8bf7\u4fdd\u5b58\u4fee\u6539\u5e76\u5237\u65b0。\u5f53\u524d\u6216\u4ecd\u5728\u56de\u5e94\u7684\u7a97\u53e3\u4fdd\u62a4\u4f1a\u4fdd\u7559。': 'Somente outras janelas sem resposta por mais de 45 segundos são removidas. Confirme que estão fechadas; janelas ainda em uso devem salvar e atualizar a página. A proteção das janelas atuais e das que ainda respondem permanece.',
  '\u53d6\u6d88': 'Cancelar',
  '\u5df2\u5173\u95ed，\u91cd\u65b0\u786e\u8ba4\u72b6\u6001': 'Estão fechadas; reconfirmar o estado',
  '\u5141\u8bb8 Suite \u7a7a\u95f2\u65f6\u81ea\u52a8\u70ed\u66f4\u65b0？': 'Permitir atualizações automáticas ociosas do Suite?',
  '\u5141\u8bb8\u8fd9\u4e2a\u63d2\u4ef6\u7a7a\u95f2\u65f6\u81ea\u52a8\u70ed\u66f4\u65b0？': 'Permitir atualizações automáticas ociosas deste plugin?',
  '\u786e\u8ba4\u66f4\u65b0 Suite \u6574\u5305': 'Confirmar a atualização do pacote Suite',
  '\u786e\u8ba4\u66f4\u65b0\u6b64\u63d2\u4ef6': 'Confirmar a atualização deste plugin',
  '\u6b64\u5904\u8bbe\u7f6e\u4f5c\u7528\u4e8e Suite \u6574\u5305（\u5305\u542b 18 \u4e2a\u7ec4\u4ef6）。\u72ec\u7acb\u5b89\u88c5\u7684\u5176\u4ed6\u63d2\u4ef6\u4e0d\u53d7\u5f71\u54cd。': 'Esta configuração aplica-se ao Suite inteiro (com seus 18 componentes). Outros plugins instalados separadamente não são afetados.',
  '\u4f60\u6b63\u5728\u4e3b\u52a8\u542f\u7528\u81ea\u52a8\u5b89\u88c5。\u53ea\u5904\u7406\u901a\u8fc7\u5f53\u524d DSH \u4e0e Node \u517c\u5bb9\u6027\u6821\u9a8c\u7684\u7a33\u5b9a\u7248\u672c（\u542b\u529f\u80fd\u5c0f\u7248\u672c\u4e0e\u8865\u4e01，\u8de8\u4e3b\u7248\u672c\u4ecd\u9700\u624b\u52a8\u786e\u8ba4）；\u6709\u4efb\u52a1、\u672a\u4fdd\u5b58\u4fee\u6539、\u672a\u77e5\u7a97\u53e3\u6216\u7b49\u5f85\u91cd\u542f\u65f6\u6682\u505c。': 'Você está ativando explicitamente a instalação automática. Apenas versões estáveis compatíveis com o DSH e o Node atuais (incluindo versões menores e patches; saltos de versão principal ainda exigem confirmação manual) são aplicadas, e o processo é pausado por tarefas em execução, alterações não salvas, janelas desconhecidas ou uma reinicialização pendente.',
  '\u652f\u6301\u70ed\u66f4\u65b0\u65f6\u539f\u5730\u91cd\u8f7d，\u4e0d\u4f1a\u81ea\u52a8\u91cd\u542f DSH；\u5176\u4ed6\u63d2\u4ef6\u4e0d\u4f1a\u8ddf\u7740\u5f00\u542f，\u53ef\u968f\u65f6\u5173\u95ed。': 'Recarrega a quente e no local quando possível e nunca reinicia o DSH automaticamente. Outros plugins permanecem inalterados; desative quando quiser.',
  '\u4fdd\u6301\u5173\u95ed': 'Manter desativado',
  '\u5141\u8bb8\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0': 'Permitir atualizações automáticas ociosas',
  '\u6b64\u5904\u64cd\u4f5c\u7684\u662f Suite \u6574\u5305，\u5305\u542b 18 \u4e2a\u7ec4\u4ef6。\u72ec\u7acb\u5b89\u88c5\u7684\u5176\u4ed6\u63d2\u4ef6\u4e0d\u53d7\u5f71\u54cd。': 'Esta ação aplica-se ao Suite inteiro, incluindo seus 18 componentes. Outros plugins instalados separadamente não são afetados.',
  'Harness \u4f1a\u70ed\u66f4\u65b0\u5e76\u91cd\u65b0\u52a0\u8f7d；\u9700\u8981\u624b\u52a8\u91cd\u542f\u65f6，\u66f4\u65b0\u533a\u4f1a\u663e\u793a\u5bbf\u4e3b\u7ed3\u679c，\u505c\u7528\u72b6\u6001\u4f1a\u4fdd\u7559。': 'O Harness atualiza a quente e recarrega no local. Se for necessário reiniciar manualmente, o resultado do host aparece na área de atualizações; o estado desativado é preservado.',
  '\u66f4\u65b0\u4e3a v': 'Atualizar para v',
  '\u5b89\u88c5\u6b64\u7248\u672c': 'Instalar esta versão',
  '\u6b63\u5728\u68c0\u67e5…': 'Verificando…',
  '\u68c0\u67e5\u6574\u5305\u66f4\u65b0': 'Verificar atualizações do Suite',
  '\u68c0\u67e5\u66f4\u65b0': 'Verificar atualizações',
  '\u91cd\u65b0\u68c0\u67e5': 'Verificar novamente',
  '\u66f4\u65b0 Suite \u81f3 v': 'Atualizar o Suite para v',
  '\u66f4\u65b0\u81f3 v': 'Atualizar para v',
  '\u8bf7\u5148\u4fdd\u5b58\u4fee\u6539\u540e\u518d\u66f4\u65b0': 'Salve as alterações antes de atualizar',
  '\u5f53\u524d\u4efb\u52a1\u6216\u5bf9\u8bdd\u6846\u7ed3\u675f\u540e\u53ef\u66f4\u65b0': 'Conclua a tarefa ou o diálogo ativo para atualizar',
  '\u7b49\u5f85\u7a97\u53e3\u72b6\u6001\u786e\u8ba4': 'Aguardando confirmação do estado das janelas',
  'Suite \u65b0\u7248\u672c': 'Nova versão do Suite',
  '\u6709\u65b0\u7248\u672c': 'Atualização disponível',
  '\u786e\u8ba4\u5df2\u5173\u95ed\u7a97\u53e3': 'Confirmar janelas fechadas',
  '\u53d6\u6d88\u66f4\u65b0': 'Cancelar atualização',
  '\u660e\u5929\u518d\u63d0\u9192': 'Lembrar amanhã',
  '\u5ffd\u7565\u6b64\u7248': 'Ignorar esta versão',
  '\u5f00\u542f\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0': 'Ativar atualizações automáticas ociosas',
  ' · \u81ea\u52a8\u66f4\u65b0': ' · Atualização automática',
  '\u4ee5\u540e\u6709\u517c\u5bb9\u65b0\u7248\u672c\u65f6，\u9700\u8981\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0\u5417？': 'Deseja instalar automaticamente atualizações compatíveis futuras quando ocioso?',
  '\u66f4\u65b0\u8fdb\u5ea6': 'Progresso da atualização',
  '\u65b0\u7248\u5df2\u5c31\u7eea；\u56e0\u591a\u4e2a\u72ec\u7acb\u63d2\u4ef6\u5171\u7528\u5e95\u5c42\u4f9d\u8d56，\u8bf7\u5148\u624b\u52a8\u91cd\u542f\u4e00\u6b21 DSH \u751f\u6548\u540e\u518d\u7ee7\u7eed\u66f4\u65b0\u5176\u4ed6\u63d2\u4ef6。': 'Nova versão pronta; como vários plugins independentes compartilham dependências, reinicie o DSH uma vez antes de atualizar outros plugins.',
  '\u5173\u95ed\u63d0\u793a': 'Dispensar',
  '\u6709\u7a97\u53e3\u5df2\u65ad\u5f00，\u65e0\u6cd5\u786e\u8ba4\u662f\u5426\u8fd8\u6709\u672a\u4fdd\u5b58\u4fee\u6539。\u4ecd\u5728\u4f7f\u7528\u7684\u7a97\u53e3\u8bf7\u5148\u4fdd\u5b58\u5e76\u5237\u65b0；\u5df2\u5173\u95ed\u7684\u7a97\u53e3\u53ef\u4ee5\u624b\u52a8\u91cd\u65b0\u786e\u8ba4。': 'Uma janela desconectada pode conter alterações não salvas. Salve e atualize as janelas ainda em uso; se estiverem fechadas, confirme manualmente.',
  '\u91cd\u65b0\u786e\u8ba4\u5df2\u5173\u95ed\u7684\u7a97\u53e3': 'Reconfirmar janelas fechadas',
  '\u65b0\u7248\u672c\u6682\u4e0d\u517c\u5bb9\u5f53\u524d\u73af\u5883：': 'A versão mais recente é incompatível com este ambiente: ',
  '\u81ea\u52a8\u66f4\u65b0\u4e0e\u63d0\u9192': 'Atualização automática e lembretes',
  '\u66f4\u65b0\u9009\u9879': 'Opções de atualização',
  '\u81ea\u52a8\u68c0\u67e5：\u5f00': 'Verificações: ativadas',
  '\u81ea\u52a8\u68c0\u67e5：\u5173': 'Verificações: desativadas',
  '\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0：\u517c\u5bb9\u7248': 'Atualização automática ociosa: compatível',
  '\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0：\u4ec5\u8865\u4e01': 'Atualização automática ociosa: somente patches',
  '\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0：\u5173': 'Atualização automática ociosa: desativada',
  '\u8fd9\u4e2a\u63d2\u4ef6\u7684\u66f4\u65b0\u504f\u597d': 'Preferências de atualização deste plugin',
  '\u81ea\u52a8\u68c0\u67e5 Suite \u6574\u5305\u66f4\u65b0': 'Verificar automaticamente as atualizações do Suite',
  '\u81ea\u52a8\u68c0\u67e5\u8fd9\u4e2a\u63d2\u4ef6\u7684\u66f4\u65b0': 'Verificar automaticamente as atualizações deste plugin',
  '\u9ed8\u8ba4\u5f00\u542f，\u6bcf 6 \u5c0f\u65f6\u6700\u591a\u4e00\u6b21。\u53ea\u5f71\u54cd\u8fd9\u4e2a\u5b89\u88c5\u5305，\u5173\u95ed\u540e\u4ecd\u53ef\u624b\u52a8\u68c0\u67e5。': 'Ativado por padrão, no máximo a cada 6 horas. Afeta apenas este pacote; a verificação manual continua disponível.',
  '\u7a7a\u95f2\u65f6\u81ea\u52a8\u70ed\u66f4\u65b0 Suite \u517c\u5bb9\u7248\u672c': 'Instalar automaticamente atualizações compatíveis do Suite quando ocioso',
  '\u7a7a\u95f2\u65f6\u81ea\u52a8\u70ed\u66f4\u65b0\u517c\u5bb9\u7248\u672c': 'Instalar automaticamente atualizações compatíveis quando ocioso',
  '\u9ed8\u8ba4\u5173\u95ed。\u660e\u786e\u5f00\u542f\u540e，\u4ec5\u5728\u7a7a\u95f2\u4e14\u65e0\u672a\u4fdd\u5b58\u4fee\u6539\u65f6\u70ed\u66f4\u65b0\u517c\u5bb9\u7a33\u5b9a\u7248（\u542b\u529f\u80fd\u5c0f\u7248\u672c\u4e0e\u8865\u4e01，\u4e0d\u542b\u8de8\u4e3b\u7248\u672c）。\u5176\u4ed6\u63d2\u4ef6\u7684\u5f00\u5173\u4e0d\u53d8。': 'Desativado por padrão. Quando ativado explicitamente, aplica a quente versões estáveis compatíveis (versões menores e patches, sem saltos de versão principal) apenas quando ocioso e sem alterações não salvas. As configurações dos outros plugins não mudam.',
  '\u5347\u7ea7\u4e3a\u5305\u542b\u517c\u5bb9\u529f\u80fd\u5c0f\u7248\u672c': 'Incluir versões menores compatíveis',
  '\u5f00\u6e90\u4ed3\u5e93\u4e0e\u53cd\u9988': 'Repositório e feedback',
  '★ \u89c9\u5f97\u597d\u7528？\u5728 GitHub \u7ed9 dsh-suite \u70b9\u4e2a Star': '★ Gostou? Deixe uma estrela no dsh-suite no GitHub',
  '★ \u89c9\u5f97\u597d\u7528？\u5728 GitHub \u70b9\u4e2a Star': '★ Gostou? Deixe uma estrela no GitHub',
  '\u63d0\u4ea4\u5efa\u8bae / \u95ee\u9898\u53cd\u9988': 'Sugestões / problemas',
  '\u7ec4\u4ef6\u4ed3\u5e93': 'Repositório do componente',
  '\u4e86\u89e3 dsh-suite（18 \u5408 1 \u7ec4\u5408\u5305）': 'Conheça o dsh-suite (pacote 18 em 1)',
  '\u63a8\u8fdf\u63d0\u9192 24h': 'Adiar por 24h',
  '\u5ffd\u7565\u6b64\u7248\u63d0\u9192': 'Silenciar lembrete',
  '\u5df2\u6709\u63d2\u4ef6\u66f4\u65b0\u7b49\u5f85\u624b\u52a8\u91cd\u542f\u540e\u751f\u6548；\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0\u5df2\u6682\u505c，\u5efa\u8bae\u5148\u91cd\u542f\u4e00\u6b21 DSH \u518d\u7ee7\u7eed\u66f4\u65b0\u5176\u4ed6\u5171\u7528\u4f9d\u8d56\u7684\u63d2\u4ef6。': 'Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas. Reinicie o DSH uma vez antes de atualizar outros plugins que compartilham dependências.',
  '\u5df2\u63a8\u8fdf\u6b64\u63d2\u4ef6\u7684\u5de5\u4f5c\u53f0\u66f4\u65b0\u63d0\u793a 24 \u5c0f\u65f6。': 'Os avisos de atualização deste plugin no workbench foram adiados por 24 horas.',
  '\u672c\u5730 / \u5916\u90e8\u6765\u6e90，\u4fdd\u7559\u539f\u5b89\u88c5\u65b9\u5f0f': 'Fonte local / externa; mantenha o método de instalação original',
  '\u52a0\u8f7d\u5f02\u5e38，\u8bf7\u5148\u68c0\u67e5\u539f\u751f\u63d2\u4ef6\u7ba1\u7406': 'Erro ao carregar; verifique o gerenciamento nativo de plugins',
  '\u68c0\u67e5\u5931\u8d25，\u53ef\u4ee5\u91cd\u8bd5': 'Falha na verificação; tente novamente',
  '\u5df2\u5ffd\u7565\u63d0\u9192，\u4ecd\u53ef\u624b\u52a8\u66f4\u65b0': 'Lembrete ignorado; atualização manual disponível',
  '\u6709\u517c\u5bb9\u7684\u65b0\u7248\u672c': 'Atualização compatível disponível',
  '\u5f53\u524d\u5df2\u662f\u6700\u65b0\u7a33\u5b9a\u7248': 'Já está na versão estável mais recente',
  '\u5c1a\u672a\u68c0\u67e5': 'Ainda não verificado',
  '\u968f Suite \u6574\u5305\u7ba1\u7406': 'Gerenciado pelo pacote Suite',
  '\u4e0a\u6b21\u68c0\u67e5：': 'Última verificação: ',
  '\u5ffd\u7565\u6b64\u7248\u672c\u63d0\u9192': 'Ignorar este lembrete',
  '\u5df2\u6709\u63d2\u4ef6\u66f4\u65b0\u7b49\u5f85\u624b\u52a8\u91cd\u542f\u540e\u751f\u6548；\u7a7a\u95f2\u81ea\u52a8\u70ed\u66f4\u65b0\u5df2\u6682\u505c。': 'Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas.',
  '\u5df2\u63a8\u8fdf Suite \u63d0\u9192\u548c\u81ea\u52a8\u5b89\u88c5 24 \u5c0f\u65f6，\u4ecd\u53ef\u624b\u52a8\u66f4\u65b0。': 'Os lembretes e a instalação automática do Suite foram adiados por 24 horas. A atualização manual continua disponível.',
}

/**
 * Exact-text edits outside MAP: force the module into the Portuguese branch and
 * teach the busy/dirty probes the Portuguese labels this panel renders.
 *
 * The Chinese alternatives of both probes are kept, but written as \uXXXX escapes
 * (saving, saving-in-progress, save, changes, settings, configuration) so
 * lib/client.js stays free of CJK characters while still matching host buttons
 * labeled in Chinese.
 */
const STRUCTURAL_EDITS = [
  {
    name: 'language() forced to Portuguese',
    from: "const language = () => String(ctx.locale?.getSnapshot?.().active || '').startsWith('en') ? 'en' : 'zh';",
    to: "const language = () => 'pt';",
  },
  {
    name: 'date locale for toLocaleString',
    from: "language() === 'en' ? 'en-US' : 'zh-CN'",
    to: "language() === 'en' ? 'en-US' : 'pt-BR'",
  },
  {
    // The widget is a process-wide singleton shared by every STARDUSTLC plugin
    // on the page (Symbol.for('stardustlc.plugin-updates.client.v1')). The first
    // copy that registers renders its own strings for every row, so all four
    // localized plugins of this repository (dsh-code-security, dsh-docker and
    // dsh-sql) must agree on one revision; revision 99 is used by all of them
    // so the localized widget always takes over from an older copy (revision
    // 11/12) that may still be loaded on the same page.
    name: 'shared updates widget revision',
    from: 'const uiRevision = 12;',
    to: 'const uiRevision = 99;',
  },
  {
    name: 'busy label probe',
    from: '/^(?:\u6b63\u5728\u4fdd\u5b58|\u4fdd\u5b58\u4e2d|Saving)(?:[.…\\s]|$)/i',
    to: '/^(?:\\u6b63\\u5728\\u4fdd\\u5b58|\\u4fdd\\u5b58\\u4e2d|Salvando|Saving)(?:[.…\\s]|$)/i',
  },
  {
    // Code comment of the injected module that quotes two Chinese UI labels.
    name: 'native bundle detail comment',
    from: '// ("\u91cd\u65b0\u68c0\u67e5", version list & "\u66f4\u65b0" button). Keep only non-duplicative auto-update preferences,',
    to: '// ("Verificar novamente", version list & "Atualizar" button). Keep only non-duplicative auto-update preferences,',
  },
  {
    name: 'dirty label probe',
    from: '/^(?:\u4fdd\u5b58(?:\u66f4\u6539|\u8bbe\u7f6e|\u914d\u7f6e)?|Save(?: changes| settings| configuration)?)(?:\\s+(?:Ctrl|⌘|Enter|↵).*)?$/i',
    to: '/^(?:\\u4fdd\\u5b58(?:\\u66f4\\u6539|\\u8bbe\\u7f6e|\\u914d\\u7f6e)?|Salvar(?: (?:alterações|configurações))?|Save(?: changes| settings| configuration)?)(?:\\s+(?:Ctrl|⌘|Enter|↵).*)?$/i',
  },
]

function fail(message) {
  console.error(`localize-updates: ${message}`)
  process.exit(1)
}

function assertMapIsSafe() {
  for (const [from, to] of Object.entries(MAP)) {
    if (!/[\u4e00-\u9fff]/.test(from)) fail(`MAP source does not contain Chinese: ${from}`)
    if (/['\\\r\n]/.test(to)) fail(`MAP target for "${from}" would break the generated literal: ${to}`)
  }
}

function cjkSnippets(content, limit = 8) {
  const snippets = []
  const seen = new Set()
  for (const match of content.matchAll(/[\u4e00-\u9fff]/g)) {
    const snippet = content.slice(Math.max(0, match.index - 70), match.index + 70).replace(/\s+/g, ' ').trim()
    if (seen.has(snippet)) continue
    seen.add(snippet)
    snippets.push(`  ...${snippet}...`)
    if (snippets.length >= limit) break
  }
  return snippets
}

function main() {
  assertMapIsSafe()

  const source = readFileSync(target, 'utf8')
  if (!source.includes(BODY_START) || !source.includes(BODY_END)) {
    fail(
      `cannot find the injected update client in lib/update-client.js (${BODY_START} / ${BODY_END}). ` +
        'Run `node scripts/build-updates.mjs` first or check @stardustlc/dsh-updates.',
    )
  }

  let content = source
  let translated = 0
  for (const [from, to] of Object.entries(MAP)) {
    const quoted = `'${from}'`
    if (!content.includes(quoted)) continue
    content = content.split(quoted).join(`'${to}'`)
    translated++
  }

  let labeled = 0
  if (content.includes(PARTICIPANT_LABEL.from)) {
    content = content.split(PARTICIPANT_LABEL.from).join(PARTICIPANT_LABEL.to)
    labeled++
  }

  let structural = 0
  for (const edit of STRUCTURAL_EDITS) {
    if (content.includes(edit.from)) {
      content = content.split(edit.from).join(edit.to)
      structural++
      continue
    }
    if (content.includes(edit.to)) continue
    fail(`expected text for "${edit.name}" was not found in lib/client.js: ${edit.from}`)
  }

  const remaining = content.match(/[\u4e00-\u9fff]/g)?.length ?? 0
  if (remaining > 0) {
    fail(
      `${remaining} CJK character(s) survived the map; add the missing strings to MAP. ` +
        `Culprits:\n${cjkSnippets(content).join('\n')}`,
    )
  }

  if (content === source) {
    console.log('localize-updates: lib/update-client.js is already localized; nothing to write')
    return
  }

  writeFileSync(target, content, 'utf8')
  console.log(
    `localize-updates: localized lib/update-client.js (${translated}/${Object.keys(MAP).length} mapped strings, ` +
      `${labeled} participant label, ${structural}/${STRUCTURAL_EDITS.length} structural edits); 0 CJK left`,
  )
}

main()
