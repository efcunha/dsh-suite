#!/usr/bin/env node
/**
 * Localize the injected @stardustlc/dsh-updates client inside lib/client.js to pt-BR.
 *
 * Why this step exists
 * --------------------
 * `npm run build` is `tsc` -> scripts/build-client.mjs -> scripts/build-updates.mjs.
 * The last step injects the shared update controls, whose copy is Chinese/English:
 * their translations live in `t(zh, en)` calls where the Chinese branch is the
 * default. The dsh-sql panel is pt-BR, so the generated artifact must not expose
 * Chinese text. This script rewrites the generated artifact in place, after the
 * injection, and never touches any other file.
 *
 * How it localizes
 * ----------------
 * 1. MAP rewrites every Chinese string literal of the injected module to natural
 *    pt-BR, and PARTICIPANT_LABEL rewrites the participant metadata label (that one
 *    is a JSON string, not a `t(...)` argument). Replacements are literal and
 *    include the surrounding quotes, so a short label ("关闭") can never corrupt a
 *    longer one ("关闭提示"). English second arguments of `t(zh, en)` stay
 *    untouched on purpose: they remain in the artifact but are unreachable while
 *    the locale is forced to Portuguese.
 * 2. STRUCTURAL_EDITS forces the module into its Portuguese branch:
 *    - `language()` returned 'en' for English locales and 'zh' otherwise. It now
 *      always returns 'pt'. Every consumer tests `language() === 'en'`, so 'pt'
 *      selects the branch that MAP has just translated (the former Chinese one)
 *      and the English branch keeps working untouched if the force is ever undone.
 *    - the only Intl use is
 *      `toLocaleString(language() === 'en' ? 'en-US' : 'zh-CN')`; it becomes
 *      'pt-BR'. Without that, timestamps would still use Chinese date conventions.
 *    - the busy/dirty label probes keep their existing alternatives and add the
 *      Portuguese labels this panel renders: Salvando, Salvar, Salvar alterações,
 *      Salvar configurações (plus Salvar conexão / Salvar proteções). The Chinese
 *      alternatives are preserved as \uXXXX escapes instead of raw characters so
 *      the artifact stays free of CJK; the regexes keep matching those host labels.
 * 3. Idempotence: each replacement is a no-op when its source text is absent, and
 *    the run always ends by asserting that lib/client.js contains zero CJK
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
const target = join(root, 'lib', 'client.js')

// Marker of the injected update client, written by scripts/build-updates.mjs.
const BODY_START = '/* STARDUSTLC_UPDATE_CLIENT_BODY_START */'
const BODY_END = '/* STARDUSTLC_UPDATE_CLIENT_BODY_END */'

/**
 * Chinese label of this plugin inside the participant metadata that build-updates
 * appends to the artifact. It is a JSON double-quoted value, so it is handled apart
 * from MAP (whose entries are single-quoted `t(...)` arguments).
 */
const PARTICIPANT_LABEL = { from: '"数据库"', to: '"Banco de dados"' }

/**
 * Source string -> pt-BR. Keys are the exact Chinese literals of the injected
 * module (v0.2.11); values are the replacement inside the same single quotes.
 * Keep values free of apostrophes, backslashes and newlines: they are inserted
 * verbatim into a single-quoted JavaScript literal.
 */
const MAP = {
  '有未保存的修改。请先保存或放弃修改，再更新。': 'Há alterações não salvas. Salve-as ou descarte-as antes de atualizar.',
  '有页面操作或对话框尚未结束，请完成后再试。': 'Há uma operação de página ou um diálogo em andamento. Conclua-a antes de tentar novamente.',
  '还有窗口状态未确认，或旧版插件尚未提供状态保护。请刷新相关窗口，必要时先手动更新旧版插件。': 'Ainda há janelas com estado não confirmado, ou um plugin antigo não oferece proteção de estado. Atualize as janelas afetadas e, se necessário, atualize o plugin antigo manualmente.',
  'DSH 正在执行任务或安装，请等操作结束。': 'O DSH está executando uma tarefa ou instalação. Aguarde a conclusão.',
  '无法确认任务是否空闲，已暂停安装。': 'Não foi possível confirmar se a tarefa está ociosa; a instalação foi pausada.',
  '更新服务需要重启后继续。请在方便时手动重启 DSH。': 'O serviço de atualização precisa de uma reinicialização para continuar. Reinicie o DSH manualmente quando for conveniente.',
  '上次安装未确认或恢复失败。请在官方插件管理中检查并修复，之后手动重启 DSH。': 'A última instalação não foi confirmada ou a recuperação falhou. Verifique e corrija no gerenciamento nativo de plugins e reinicie o DSH manualmente.',
  '检查结果已过期，请重新检查。': 'A verificação expirou. Verifique novamente.',
  '发现更新的发布版本（或发布信息已更新），已刷新至最新状态，请再次确认安装。': 'Uma versão mais recente (ou metadados atualizados) foi encontrada e a página foi atualizada; confirme novamente para instalar.',
  '另一个窗口修改了偏好，已刷新，请重试。': 'Outra janela alterou as preferências; elas foram recarregadas. Tente novamente.',
  '更新偏好文件无法读取，自动安装已关闭。请检查当前 profile 的 stardustlc-plugin-updates.json。': 'Não foi possível ler o arquivo de preferências; a instalação automática está desativada. Verifique stardustlc-plugin-updates.json neste profile.',
  '版本已变化或暂不兼容，请重新检查。': 'A versão mudou ou está temporariamente incompatível. Verifique novamente.',
  '本地源码、Git 等安装，请通过原安装方式更新。': 'Instalações locais, via Git ou de outras fontes devem ser atualizadas pelo método de instalação original.',
  '这个插件随 Suite 安装，通过 Suite 更新。': 'Este plugin foi instalado pelo Suite e é atualizado pelo Suite.',
  '只有 profile 拥有者能管理更新。': 'Somente o proprietário do profile pode gerenciar atualizações.',
  '宿主装入的版本与目标不同。请重新检查版本和软件源策略。': 'A versão carregada pelo host difere do destino. Verifique a versão e a política de origem.',
  '宿主装入的包或版本与目标不同。请检查版本和软件源策略。': 'O pacote ou a versão carregada pelo host difere do destino. Verifique a versão e a política de origem.',
  '尚未确认新版已加载，请在插件详情中检查当前版本。': 'A nova versão ainda não foi confirmada. Verifique a versão instalada nos detalhes do plugin.',
  '构建脚本等待批准。请查看原生插件管理中的安装提示。': 'Os scripts de build aguardam aprovação. Consulte os detalhes da instalação no gerenciamento nativo de plugins.',
  '宿主暂时无法热卸载旧版（通常因本轮刚更新过其他共用底层依赖的插件，内存路径待刷新；或同时启用了包含此组件的组合包）：直接手动重启一次 DSH 即可继续更新，无需逐个停用插件。': 'O host não consegue descarregar a versão anterior a quente agora (normalmente porque outro plugin que compartilha dependências foi atualizado nesta sessão, ou porque um pacote que contém este componente também está ativo): reinicie o DSH uma vez e tente novamente, sem desativar plugins um por um.',
  '该包已在当前配置中，请刷新或重启 DSH 后查看当前版本。': 'Este pacote já está presente no profile; atualize a página ou reinicie o DSH para verificar a versão.',
  '目标版本与当前运行的 DSH 版本不兼容。': 'A versão de destino é incompatível com a versão do DSH em execução.',
  '当前配置未启用热重载，需关闭 DSH 后再通过命令行更新。': 'Este profile não usa recarga a quente; feche o DSH e atualize pela linha de comando.',
  '此内置或受保护插件不支持在此处移除替换。': 'Este pacote embutido ou protegido não pode ser substituído aqui.',
  '连接 npm 源时网络中断，请稍后重试。': 'Falha de rede ao acessar o registro npm. Tente novamente em instantes.',
  '包管理器请求超时，请检查网络后重试。': 'O gerenciador de pacotes esgotou o tempo limite. Verifique a conexão e tente novamente.',
  '未找到目标版本或已被源撤回，请重新检查更新。': 'A versão de destino não foi encontrada no registro. Verifique novamente.',
  '没有匹配当前兼容性要求的已发布版本。': 'Nenhuma versão publicada atende aos requisitos de compatibilidade atuais.',
  '下载包的完整性校验未通过，已放弃安装，请重试。': 'A verificação de integridade do pacote falhou; a instalação foi abortada. Tente novamente.',
  '磁盘空间不足，请清理后重试。': 'Espaço em disco insuficiente. Libere espaço e tente novamente.',
  '无权写入当前 profile 目录，请检查文件权限。': 'Permissão negada ao gravar no diretório deste profile. Verifique as permissões.',
  '未检测到可用的 pnpm，请在环境或宿主插件设置中检查。': 'O pnpm não está disponível para o gerenciador de pacotes do host. Verifique o ambiente ou as configurações do plugin.',
  '宿主包管理器未能完成操作，可在原生「插件」详情页点击更新查看完整日志。': 'O gerenciador de pacotes do host não concluiu a operação. Repita nos detalhes nativos do plugin para ver os logs completos.',
  '操作未完成，请刷新后重试。DSH 不会因此自动重启。': 'A operação não pôde ser concluída. Atualize a página e tente novamente. O DSH não será reiniciado automaticamente.',
  '需要换成与该版本匹配的 DSH 本体': 'precisa de uma versão do DSH diferente',
  '需要换成与该版本匹配的 Node.js': 'precisa de uma versão do Node.js diferente',
  '作者已把这个版本标记为弃用': 'o autor marcou esta versão como obsoleta',
  '这个版本不是可加载的 DSH 插件包': 'esta versão não é um pacote de plugin DSH carregável',
  '发布元数据的兼容范围与当前环境不符': 'a faixa de compatibilidade publicada não corresponde a este ambiente',
  '宿主正在检查版本': 'O host está verificando a versão',
  '正在卸载旧版': 'Descarregando a versão anterior',
  '正在加载新版': 'Carregando a nova versão',
  '正在恢复旧版': 'Restaurando a versão anterior',
  '正在核对版本': 'Verificando a versão',
  '正在安装': 'Instalando',
  '正在请求取消': 'Solicitando cancelamento',
  '已更新': 'Atualizado',
  '已安装，等待你手动重启': 'Instalado; reinicie manualmente',
  '更新未成功，已恢复原版本': 'A atualização falhou; versão anterior restaurada',
  '恢复未成功，请检查官方插件管理': 'A recuperação falhou; verifique o gerenciamento nativo de plugins',
  '结果未确认，请检查官方插件管理': 'Resultado não confirmado; verifique o gerenciamento nativo de plugins',
  '已取消': 'Cancelado',
  '更新未成功': 'A atualização falhou',
  ' · 自动更新与反馈': ' · Atualização automática e feedback',
  ' · 版本与更新': ' · Versão e atualizações',
  '正在读取更新状态…': 'Carregando o status de atualização…',
  '此插件尚未安装或已从当前 profile 移除。': 'Este plugin não está instalado no profile atual.',
  '更新记录': 'Notas da versão',
  '正在读取…': 'Carregando…',
  '更新记录内容': 'Conteúdo das notas da versão',
  '未找到此版本的独立更新记录。': 'Nenhuma nota separada foi encontrada para esta versão.',
  '查看仓库更新记录': 'Ver o changelog do repositório',
  '断开的窗口都已关闭？': 'As janelas desconectadas foram fechadas?',
  '关闭': 'Fechar',
  '只清除超过 45 秒未回应的其他窗口记录。请先确认它们已经关闭；仍在使用的窗口请保存修改并刷新。当前或仍在回应的窗口保护会保留。': 'Somente outras janelas sem resposta por mais de 45 segundos são removidas. Confirme que estão fechadas; janelas ainda em uso devem salvar e atualizar a página. A proteção das janelas atuais e das que ainda respondem permanece.',
  '取消': 'Cancelar',
  '已关闭，重新确认状态': 'Estão fechadas; reconfirmar o estado',
  '允许 Suite 空闲时自动热更新？': 'Permitir atualizações automáticas ociosas do Suite?',
  '允许这个插件空闲时自动热更新？': 'Permitir atualizações automáticas ociosas deste plugin?',
  '确认更新 Suite 整包': 'Confirmar a atualização do pacote Suite',
  '确认更新此插件': 'Confirmar a atualização deste plugin',
  '此处设置作用于 Suite 整包（包含 18 个组件）。独立安装的其他插件不受影响。': 'Esta configuração aplica-se ao Suite inteiro (com seus 18 componentes). Outros plugins instalados separadamente não são afetados.',
  '你正在主动启用自动安装。只处理通过当前 DSH 与 Node 兼容性校验的稳定版本（含功能小版本与补丁，跨主版本仍需手动确认）；有任务、未保存修改、未知窗口或等待重启时暂停。': 'Você está ativando explicitamente a instalação automática. Apenas versões estáveis compatíveis com o DSH e o Node atuais (incluindo versões menores e patches; saltos de versão principal ainda exigem confirmação manual) são aplicadas, e o processo é pausado por tarefas em execução, alterações não salvas, janelas desconhecidas ou uma reinicialização pendente.',
  '支持热更新时原地重载，不会自动重启 DSH；其他插件不会跟着开启，可随时关闭。': 'Recarrega a quente e no local quando possível e nunca reinicia o DSH automaticamente. Outros plugins permanecem inalterados; desative quando quiser.',
  '保持关闭': 'Manter desativado',
  '允许空闲自动热更新': 'Permitir atualizações automáticas ociosas',
  '此处操作的是 Suite 整包，包含 18 个组件。独立安装的其他插件不受影响。': 'Esta ação aplica-se ao Suite inteiro, incluindo seus 18 componentes. Outros plugins instalados separadamente não são afetados.',
  'Harness 会热更新并重新加载；需要手动重启时，更新区会显示宿主结果，停用状态会保留。': 'O Harness atualiza a quente e recarrega no local. Se for necessário reiniciar manualmente, o resultado do host aparece na área de atualizações; o estado desativado é preservado.',
  '更新为 v': 'Atualizar para v',
  '安装此版本': 'Instalar esta versão',
  '正在检查…': 'Verificando…',
  '检查整包更新': 'Verificar atualizações do Suite',
  '检查更新': 'Verificar atualizações',
  '重新检查': 'Verificar novamente',
  '更新 Suite 至 v': 'Atualizar o Suite para v',
  '更新至 v': 'Atualizar para v',
  '请先保存修改后再更新': 'Salve as alterações antes de atualizar',
  '当前任务或对话框结束后可更新': 'Conclua a tarefa ou o diálogo ativo para atualizar',
  '等待窗口状态确认': 'Aguardando confirmação do estado das janelas',
  'Suite 新版本': 'Nova versão do Suite',
  '有新版本': 'Atualização disponível',
  '确认已关闭窗口': 'Confirmar janelas fechadas',
  '取消更新': 'Cancelar atualização',
  '明天再提醒': 'Lembrar amanhã',
  '忽略此版': 'Ignorar esta versão',
  '开启空闲自动热更新': 'Ativar atualizações automáticas ociosas',
  ' · 自动更新': ' · Atualização automática',
  '以后有兼容新版本时，需要空闲自动热更新吗？': 'Deseja instalar automaticamente atualizações compatíveis futuras quando ocioso?',
  '更新进度': 'Progresso da atualização',
  '新版已就绪；因多个独立插件共用底层依赖，请先手动重启一次 DSH 生效后再继续更新其他插件。': 'Nova versão pronta; como vários plugins independentes compartilham dependências, reinicie o DSH uma vez antes de atualizar outros plugins.',
  '关闭提示': 'Dispensar',
  '有窗口已断开，无法确认是否还有未保存修改。仍在使用的窗口请先保存并刷新；已关闭的窗口可以手动重新确认。': 'Uma janela desconectada pode conter alterações não salvas. Salve e atualize as janelas ainda em uso; se estiverem fechadas, confirme manualmente.',
  '重新确认已关闭的窗口': 'Reconfirmar janelas fechadas',
  '新版本暂不兼容当前环境：': 'A versão mais recente é incompatível com este ambiente: ',
  '自动更新与提醒': 'Atualização automática e lembretes',
  '更新选项': 'Opções de atualização',
  '自动检查：开': 'Verificações: ativadas',
  '自动检查：关': 'Verificações: desativadas',
  '空闲自动热更新：兼容版': 'Atualização automática ociosa: compatível',
  '空闲自动热更新：仅补丁': 'Atualização automática ociosa: somente patches',
  '空闲自动热更新：关': 'Atualização automática ociosa: desativada',
  '这个插件的更新偏好': 'Preferências de atualização deste plugin',
  '自动检查 Suite 整包更新': 'Verificar automaticamente as atualizações do Suite',
  '自动检查这个插件的更新': 'Verificar automaticamente as atualizações deste plugin',
  '默认开启，每 6 小时最多一次。只影响这个安装包，关闭后仍可手动检查。': 'Ativado por padrão, no máximo a cada 6 horas. Afeta apenas este pacote; a verificação manual continua disponível.',
  '空闲时自动热更新 Suite 兼容版本': 'Instalar automaticamente atualizações compatíveis do Suite quando ocioso',
  '空闲时自动热更新兼容版本': 'Instalar automaticamente atualizações compatíveis quando ocioso',
  '默认关闭。明确开启后，仅在空闲且无未保存修改时热更新兼容稳定版（含功能小版本与补丁，不含跨主版本）。其他插件的开关不变。': 'Desativado por padrão. Quando ativado explicitamente, aplica a quente versões estáveis compatíveis (versões menores e patches, sem saltos de versão principal) apenas quando ocioso e sem alterações não salvas. As configurações dos outros plugins não mudam.',
  '升级为包含兼容功能小版本': 'Incluir versões menores compatíveis',
  '开源仓库与反馈': 'Repositório e feedback',
  '★ 觉得好用？在 GitHub 给 dsh-suite 点个 Star': '★ Gostou? Deixe uma estrela no dsh-suite no GitHub',
  '★ 觉得好用？在 GitHub 点个 Star': '★ Gostou? Deixe uma estrela no GitHub',
  '提交建议 / 问题反馈': 'Sugestões / problemas',
  '组件仓库': 'Repositório do componente',
  '了解 dsh-suite（18 合 1 组合包）': 'Conheça o dsh-suite (pacote 18 em 1)',
  '推迟提醒 24h': 'Adiar por 24h',
  '忽略此版提醒': 'Silenciar lembrete',
  '已有插件更新等待手动重启后生效；空闲自动热更新已暂停，建议先重启一次 DSH 再继续更新其他共用依赖的插件。': 'Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas. Reinicie o DSH uma vez antes de atualizar outros plugins que compartilham dependências.',
  '已推迟此插件的工作台更新提示 24 小时。': 'Os avisos de atualização deste plugin no workbench foram adiados por 24 horas.',
  '本地 / 外部来源，保留原安装方式': 'Fonte local / externa; mantenha o método de instalação original',
  '加载异常，请先检查原生插件管理': 'Erro ao carregar; verifique o gerenciamento nativo de plugins',
  '检查失败，可以重试': 'Falha na verificação; tente novamente',
  '已忽略提醒，仍可手动更新': 'Lembrete ignorado; atualização manual disponível',
  '有兼容的新版本': 'Atualização compatível disponível',
  '当前已是最新稳定版': 'Já está na versão estável mais recente',
  '尚未检查': 'Ainda não verificado',
  '随 Suite 整包管理': 'Gerenciado pelo pacote Suite',
  '上次检查：': 'Última verificação: ',
  '忽略此版本提醒': 'Ignorar este lembrete',
  '已有插件更新等待手动重启后生效；空闲自动热更新已暂停。': 'Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas.',
  '已推迟 Suite 提醒和自动安装 24 小时，仍可手动更新。': 'Os lembretes e a instalação automática do Suite foram adiados por 24 horas. A atualização manual continua disponível.',
}

/**
 * Exact-text edits outside MAP: force the module into the Portuguese branch and
 * teach the busy/dirty probes the Portuguese labels this panel renders.
 *
 * The Chinese alternatives of both probes are kept, but written as \uXXXX escapes
 * (正在保存 = \u6b63\u5728\u4fdd\u5b58, 保存中 = \u4fdd\u5b58\u4e2d,
 * 保存 = \u4fdd\u5b58, 更改 = \u66f4\u6539, 设置 = \u8bbe\u7f6e,
 * 配置 = \u914d\u7f6e) so lib/client.js stays free of CJK characters while still
 * matching host buttons labeled in Chinese.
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
    // on the page (Symbol.for('stardustlc.plugin-updates.client.v1')). Older
    // copies (dsh-docker 0.5.24 ships revision 11) register first and render
    // their own strings for all rows; a higher revision makes this localized
    // copy take the widget over instead of losing to the first participant.
    name: 'shared updates widget revision',
    from: 'const uiRevision = 12;',
    to: 'const uiRevision = 99;',
  },
  {
    name: 'busy label probe',
    from: '/^(?:正在保存|保存中|Saving)(?:[.…\\s]|$)/i',
    to: '/^(?:\\u6b63\\u5728\\u4fdd\\u5b58|\\u4fdd\\u5b58\\u4e2d|Salvando|Saving)(?:[.…\\s]|$)/i',
  },
  {
    // Code comment of the injected module that quotes two Chinese UI labels.
    name: 'native bundle detail comment',
    from: '// ("重新检查", version list & "更新" button). Keep only non-duplicative auto-update preferences,',
    to: '// ("Verificar novamente", version list & "Atualizar" button). Keep only non-duplicative auto-update preferences,',
  },
  {
    name: 'dirty label probe',
    from: '/^(?:保存(?:更改|设置|配置)?|Save(?: changes| settings| configuration)?)(?:\\s+(?:Ctrl|⌘|Enter|↵).*)?$/i',
    to: '/^(?:\\u4fdd\\u5b58(?:\\u66f4\\u6539|\\u8bbe\\u7f6e|\\u914d\\u7f6e)?|Salvar(?: (?:alterações|configurações|conexão|proteções))?|Save(?: changes| settings| configuration)?)(?:\\s+(?:Ctrl|⌘|Enter|↵).*)?$/i',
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
      `cannot find the injected update client in lib/client.js (${BODY_START} / ${BODY_END}). ` +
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
    console.log('localize-updates: lib/client.js is already localized; nothing to write')
    return
  }

  writeFileSync(target, content, 'utf8')
  console.log(
    `localize-updates: localized lib/client.js (${translated}/${Object.keys(MAP).length} mapped strings, ` +
      `${labeled} participant label, ${structural}/${STRUCTURAL_EDITS.length} structural edits); 0 CJK left`,
  )
}

main()
