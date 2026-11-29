// Editable browser entry. Build with node scripts/build-client.mjs.
// Browser source, distributed directly; the TypeScript build preserves this file.
window.__ModuleLoader__.load({ id: 'dsh-code-security', factory: require => {
        const React = require('react'), { useState, useEffect, useRef, useMemo } = React, h = React.createElement;
        const W = createWorkbenchUI(React, require);
let securityHostContext;
        let locale, sidebar;
        const lang = () => { try {
            return String(locale?.getSnapshot?.().active || '').toLowerCase();
        }
        catch {
            return '';
        } };
        const english = () => lang().startsWith('en');
        const portuguese = () => lang().startsWith('pt');
        const t = (zh, en, pt) => portuguese() ? (pt ?? en) : english() ? en : zh;
        const statuses = { completed: ['执行完成', 'Completed', 'Concluído'], partial: ['部分完成', 'Partial', 'Parcial'], failed: ['执行失败', 'Failed', 'Falhou'], 'not-installed': ['未安装', 'Not installed', 'Não instalado'], 'timed-out': ['超时', 'Timed out', 'Tempo esgotado'], 'not-run': ['未运行', 'Not run', 'Não executado'], running: ['正在检查…', 'Checking…', 'Verificando…'], cancelled: ['已取消', 'Cancelled', 'Cancelado'] };
        const reasons = { 'executable-missing': ['找不到程序，请安装或设置路径。', 'Executable missing. Install it or set its path.', 'Executável não encontrado. Instale-o ou defina o caminho.'], 'version-check-failed': ['无法确认工具版本。', 'Could not verify the tool version.', 'Não foi possível confirmar a versão da ferramenta.'], 'unsupported-version': ['此版本暂不支持，请查看安装说明。', 'Unsupported version. Check the installation guide.', 'Versão não suportada. Consulte o guia de instalação.'], 'database-unavailable': ['离线漏洞库不可用；请先下载数据库或选择联网审计。', 'Offline database unavailable. Download it or choose an online audit.', 'Banco de vulnerabilidades offline indisponível. Baixe-o ou escolha a auditoria online.'], 'invalid-or-truncated-json': ['结果损坏或超过输出上限，请缩小范围重试。', 'The result is invalid or too large. Retry with a smaller scope.', 'O resultado está corrompido ou excedeu o limite de saída. Tente novamente com um escopo menor.'], 'incomplete-coverage': ['部分文件或结果未能检查，不能判定通过。', 'Some files or results were not checked. This is not a pass.', 'Alguns arquivos ou resultados não foram verificados. Isso não conta como aprovação.'], 'no-eligible-files': ['没有适合此引擎的文件。', 'No eligible files for this engine.', 'Nenhum arquivo elegível para este motor.'], 'no-lockfiles': ['未找到支持的锁文件，请先生成依赖锁文件。', 'No supported lockfile. Generate a resolved lockfile first.', 'Nenhum lockfile compatível. Gere antes um lockfile resolvido.'], 'no-resolved-packages': ['未提取到实际依赖版本。', 'No resolved dependency versions were extracted.', 'Nenhuma versão de dependência resolvida foi extraída.'], 'execution-failed': ['工具未完成，请检查安装与网络后重试。', 'The tool did not finish. Check its installation and network.', 'A ferramenta não terminou. Verifique a instalação e a rede.'], 'execution-timeout': ['工具执行超时，可缩小范围后重试。', 'The tool timed out. Retry with a smaller scope.', 'A ferramenta excedeu o tempo limite. Tente novamente com um escopo menor.'], 'snapshot-size-limit': ['超过检查体积上限，本次未完成。', 'The scan size limit was reached. This check is incomplete.', 'O limite de volume da verificação foi atingido. Esta verificação está incompleta.'] };
        const status = s => { const words = statuses[s]; return words ? t(...words) : s; };
        const reason = s => reasons[s] ? t(...reasons[s]) : s;
        const message = value => { const s = String(value || ''); if (s.includes(' / ')) {
            const parts = s.split(' / ');
            if (parts.length >= 3) return portuguese() ? parts[2] : english() ? parts[1] : parts[0];
            return english() ? parts.at(-1) : parts[0];
        } return english() && /[\u3400-\u9fff]/.test(s) ? 'The operation failed. Refresh and try again.' : s; };
        const names = { get builtin(){return t('内置规则','Built-in rules','Regras embutidas')}, betterleaks: 'Betterleaks', semgrep: 'Semgrep CE', osv: 'OSV-Scanner' };
        const risk = value => ({ critical: t('严重', 'Critical', 'Crítico'), high: t('高', 'High', 'Alto'), medium: t('中', 'Medium', 'Médio'), low: t('低', 'Low', 'Baixo') }[value] || value);
        const links = { betterleaks: 'https://github.com/betterleaks/betterleaks/releases/tag/v1.9.0', osv: 'https://github.com/google/osv-scanner/releases/tag/v2.7.0', semgrep: 'https://docs.semgrep.dev/getting-started/quickstart-ce' };
        async function action(body, signal) { const response = await fetch(new URL('api/dsh-code-security/workbench', document.baseURI), { method: 'POST', credentials: 'same-origin', cache: 'no-store', signal, headers: { 'content-type': 'application/json', 'x-dsh-security-action': '1' }, body: JSON.stringify(body) }); let value; try {
            value = await response.json();
        }
        catch {
            throw new Error(t('无法读取服务响应，请检查插件是否加载。', 'Could not read the response. Check that the plugin is loaded.', 'Não foi possível ler a resposta do serviço. Verifique se o plugin está carregado.'));
        } if (!response.ok || value.ok === false) {
            const err = new Error(message(value.message || t('操作未完成', 'The operation did not complete.', 'A operação não foi concluída.')));
            err.code = value.code;
            throw err;
        } return value; }
        function Coverage({ rows }) {
            return rows?.length ? h('div', { className: 'secw-coverage' }, rows.map(row => h('div', { key: row.engine, className: 'secw-engine', 'data-dsh-card': '' },
                h('div', { className: 'secw-engine-head' },
                    h('strong', null, names[row.engine] || row.engine),
                    h('span', { className: 'secw-badge', 'data-status': row.status }, status(row.status))),
                row.version ? h('small', null, row.version) : null,
                row.reason ? h('p', { className: 'secw-muted' }, reason(row.reason)) : null))) : null;
        }
        function describeFinding(finding) {
            const category = { '0': ['注入与动态执行', 'Injection or dynamic execution', 'Injeção ou execução dinâmica'], '1': ['反序列化', 'Deserialization', 'Desserialização'], '2': ['加密与密钥', 'Cryptography', 'Criptografia'], '3': ['凭据泄露', 'Credential exposure', 'Exposição de credenciais'], '4': ['配置与权限', 'Configuration and permissions', 'Configuração e permissões'], '5': ['信息泄露', 'Information exposure', 'Exposição de informação'], '6': ['路径与网络', 'Paths and network', 'Caminhos e rede'] };
            const flows = { 'CWE-78': [['外部输入进入命令执行', 'Input reaches a shell command', 'Entrada externa chega a um comando de shell'], ['请求参数传入了 shell 命令，请核对输入处理并优先使用参数数组。', 'Request input reaches a shell command. Review input handling and prefer argument arrays.', 'A entrada da requisição chega a um comando de shell. Revise o tratamento da entrada e prefira arrays de argumentos.']], 'CWE-79': [['外部输入进入 HTML 写入点', 'Input reaches an HTML sink', 'Entrada externa chega a um ponto de escrita em HTML'], ['发现请求输入到 HTML 写入点的数据流，请核对净化处理与实际页面上下文。', 'Request input reaches HTML insertion. Review sanitization and the actual page context.', 'A entrada da requisição chega à inserção em HTML. Revise a sanitização e o contexto real da página.']], 'CWE-89': [['外部输入进入 SQL 文本', 'Input reaches SQL text', 'Entrada externa chega ao texto SQL'], ['请求输入进入 SQL 语句文本，请核对 SQL 构造方式并使用参数化值。', 'Request input reaches SQL text. Review query construction and use parameterized values.', 'A entrada da requisição chega ao texto SQL. Revise a construção das consultas e use valores parametrizados.']] };
            const flow = finding.evidence === 'dataflow' ? flows[finding.cwe] : null;
            const title = flow ? t(...flow[0]) : finding.engine === 'betterleaks' ? t('疑似凭据泄露', 'Potential credential exposure', 'Possível exposição de credenciais') : english() && /[\u3400-\u9fff]/.test(finding.title) ? t(...(category[finding.ruleId?.slice(4, 5)] || ['模式提示', 'Code pattern', 'Padrão de código'])) : finding.title;
            const detail = flow ? t(...flow[1]) : english() && /[\u3400-\u9fff]/.test(finding.message) ? 'Review the recorded code pattern; it does not by itself prove exploitability.' : finding.message;
            return { title, detail };
        }
        function ExternalLink({ href, children }) {
            return h('a', { className: 'secw-ext-link', href, target: '_blank', rel: 'noopener noreferrer' },
                h('span', null, children),
                h(W.Icon, { name: 'external', size: 13 }));
        }
        function FindingCard({ finding, fresh, copied, onOpen, onCopy }) {
            const { title, detail } = describeFinding(finding);
            return h('article', { className: 'secw-finding-detail', 'data-severity': finding.severity },
                h('h2', { className: 'secw-detail-title', 'data-dsh-editorial-heading': '', 'data-dsh-serif': '' }, title),
                h('div', { className: 'secw-detail-meta' },
                    h('span', { className: 'dsh-wb-tag', 'data-tone': finding.severity }, risk(finding.severity)),
                    h('span', { className: 'dsh-wb-tag', 'data-tone': fresh ? 'warn' : undefined }, fresh ? t('新增', 'New', 'Novo') : t('已接受', 'Accepted', 'Aceito'))),
                h('p', { className: 'secw-file' }, finding.file + ':' + finding.line),
                h('pre', { className: 'secw-evidence', 'data-dsh-card': '', 'aria-label': t('脱敏证据', 'Redacted evidence', 'Evidência redigida') }, finding.snippet),
                h('section', { className: 'secw-section' },
                    h('h3', null, t('证据与说明', 'Evidence and explanation', 'Evidência e explicação')),
                    h('p', null, detail),
                    h('p', { className: 'secw-muted' }, finding.ruleId + ' · ' + finding.cwe + ' · ' + t('置信度：', 'Confidence: ', 'Confiança: ') + risk(finding.confidence) + ' · ' + (finding.evidence === 'dataflow' ? t('数据流证据', 'Data-flow evidence', 'Evidência de fluxo de dados') : t('模式提示', 'Pattern finding', 'Indicação de padrão'))),
                    h('p', { className: 'secw-muted' }, t('来源：', 'Sources: ', 'Fontes: ') + (finding.sources || [finding.engine || 'builtin']).map(engine => engine === 'builtin' ? t('内置规则', 'Built-in rules', 'Regras embutidas') : names[engine] || engine).join(', '))),
                h('section', { className: 'secw-section' },
                    h('h3', null, t('文件位置', 'File location', 'Localização do arquivo')),
                    h('p', { className: 'secw-file' }, finding.file + ':' + finding.line),
                    h('div', { className: 'dsh-wb-toolbar' },
                        h(W.Button, { icon: copied ? 'check' : 'copy', copied, onClick: () => onCopy(finding) }, copied ? t('已复制', 'Copied', 'Copiado') : t('复制位置', 'Copy location', 'Copiar localização')),
                        h(W.Button, { icon: 'external', onClick: () => onOpen(finding) }, t('打开文件', 'Open file', 'Abrir arquivo')),
                        h(SecurityPromptChip, {
                            prompt: t(
                                '请核对并修复 ' + finding.file + ':' + finding.line + ' 的安全问题（' + finding.ruleId + ' / ' + finding.cwe + '），修完后对同一范围复查确认关闭',
                                'Review and fix the security finding at ' + finding.file + ':' + finding.line + ' (' + finding.ruleId + ' / ' + finding.cwe + '), then recheck the same scope',
                                'Revise e corrija a constatação de segurança em ' + finding.file + ':' + finding.line + ' (' + finding.ruleId + ' / ' + finding.cwe + '), depois reverifique o mesmo escopo',
                            ),
                            label: t('复制修复指令', 'Copy fix prompt', 'Copiar instrução de correção'),
                        }))));
        }
        function Workbench({ workbench = false } = {}) {
            const [activeTab, setActiveTab] = useState('findings'), [switchTo, setSwitchTo] = useState(''), [removeOpen, setRemoveOpen] = useState(false), [copiedId, setCopiedId] = useState('');
            const [resultsViewMode, setResultsViewModeState] = useState(() => {
                try {
                    const saved = typeof window !== 'undefined' ? window.localStorage?.getItem('dsh-code-security:view-mode') : null;
                    return saved === 'list' ? 'list' : 'cockpit';
                } catch {
                    return 'cockpit';
                }
            });
            function setResultsViewMode(next) {
                const mode = next === 'list' ? 'list' : 'cockpit';
                setResultsViewModeState(mode);
                try {
                    if (typeof window !== 'undefined') window.localStorage?.setItem('dsh-code-security:view-mode', mode);
                } catch { }
            }
            const controlId = typeof React.useId === 'function' ? React.useId() : 'secw-ctl';
            const [, repaint] = useState(0), [catalog, setCatalog] = useState([]), [id, setId] = useState(''), [data, setData] = useState(null), [settings, setSettings] = useState({ engines: ['builtin'], enginePaths: {} }), [autoCheck, setAutoCheck] = useState(false), [dirty, setDirty] = useState(false), [job, setJob] = useState(null), [result, setResult] = useState(null), [error, setError] = useState(''), [notice, setNotice] = useState(''), [loading, setLoading] = useState(true), [pendingId, setPendingId] = useState(''), [mode, setMode] = useState('none'), [filter, setFilter] = useState('all'), [limit, setLimit] = useState(50);
            const generation = useRef(0), mounted = useRef(true), requests = useRef(new Set()), copyTimer = useRef(null);
            function request(body) { const ctl = new AbortController(); requests.current.add(ctl); return action(body, ctl.signal).finally(() => requests.current.delete(ctl)); }
            async function open(selected, keepResult = false) {
                const seq = ++generation.current;
                if (!keepResult) setError('');
                setLoading(true);
                setPendingId(String(selected));
                try {
                    const value = await request({ operation: 'open', id: selected });
                    if (!mounted.current || seq !== generation.current) return;
                    setId(selected);
                    setData(value);
                    setSettings(value.settings);
                    setAutoCheck(value.workspace.autoCheck);
                    setDirty(false);
                    setLimit(50);
                    if (!keepResult) setResult(null);
                    setJob(value.activeJob || null);
                }
                catch (e) {
                    if (mounted.current && seq === generation.current) {
                        if (e.code === 'workspace_missing') {
                            let nextId = '';
                            setCatalog(prev => {
                                const rest = prev.filter(w => w.id !== selected);
                                nextId = rest[0]?.id || '';
                                return rest;
                            });
                            setId('');
                            setData(null);
                            setJob(null);
                            setResult(null);
                            setError(message(e.message));
                            if (nextId) void open(nextId);
                        } else {
                            setError(message(e.message));
                        }
                    }
                }
                finally {
                    if (mounted.current && seq === generation.current) {
                        setLoading(false);
                        setPendingId('');
                    }
                }
            }
            useEffect(() => {
                mounted.current = true;
                const off = locale?.subscribe?.(() => repaint(n => n + 1));
                request({ operation: 'list' }).then(value => {
                    if (!mounted.current) return;
                    setCatalog(value.workspaces);
                    if (value.workspaces[0]) void open(value.workspaces[0].id);
                    else setLoading(false);
                }).catch(e => {
                    if (mounted.current) {
                        setError(message(e.message));
                        setLoading(false);
                    }
                });
                return () => {
                    mounted.current = false;
                    generation.current++;
                    clearTimeout(copyTimer.current);
                    requests.current.forEach(c => c.abort());
                    off?.();
                };
            }, []);
            useEffect(() => {
                if (removeOpen || switchTo || dirty || job?.status === 'running')
                    return;
                let inflight = false, cancelled = false;
                function syncWorkspaces() {
                    if (cancelled || inflight || !mounted.current || (typeof document !== 'undefined' && document.visibilityState === 'hidden'))
                        return;
                    inflight = true;
                    request({ operation: 'list' }).then(value => {
                        if (cancelled || !mounted.current || !Array.isArray(value?.workspaces))
                            return;
                        const live = value.workspaces;
                        setCatalog(live);
                        if (id && !live.some(w => w.id === id)) {
                            setJob(null);
                            setResult(null);
                            setDirty(false);
                            setNotice(t('原工作区目录已不存在，已自动从列表移除。', 'The workspace folder no longer exists on disk and was removed from the list.', 'A pasta do workspace não existe mais em disco e foi removida da lista.'));
                            if (live[0]) void open(live[0].id);
                            else { setId(''); setData(null); }
                        } else if (!id && live[0] && !loading) {
                            void open(live[0].id);
                        }
                    }).catch(() => { /* silent background sync */ }).finally(() => {
                        inflight = false;
                    });
                }
                const onFocus = () => syncWorkspaces();
                const onVisibility = () => { if (typeof document === 'undefined' || document.visibilityState !== 'hidden') syncWorkspaces(); };
                if (typeof window !== 'undefined' && window.addEventListener)
                    window.addEventListener('focus', onFocus);
                if (typeof document !== 'undefined' && document.addEventListener)
                    document.addEventListener('visibilitychange', onVisibility);
                const timer = typeof setInterval === 'function' ? setInterval(syncWorkspaces, 8000) : null;
                timer?.unref?.();
                return () => {
                    cancelled = true;
                    if (timer != null && typeof clearInterval === 'function') clearInterval(timer);
                    if (typeof window !== 'undefined' && window.removeEventListener)
                        window.removeEventListener('focus', onFocus);
                    if (typeof document !== 'undefined' && document.removeEventListener)
                        document.removeEventListener('visibilitychange', onVisibility);
                };
            }, [id, loading, removeOpen, switchTo, dirty, job?.status]);
            useEffect(() => {
                if (!job || job.status !== 'running' || !id) return;
                let ended = false, timer;
                const selected = id;
                async function poll() {
                    try {
                        const value = await request({ operation: 'job', id: selected, job: job.id });
                        if (ended || !mounted.current) return;
                        if (value.job.status === 'running') timer = setTimeout(poll, 800);
                        else {
                            setJob(value.job);
                            setResult(value.job.result || null);
                            if (value.job.error) setError(message(value.job.error));
                            void open(selected, true);
                        }
                    }
                    catch (e) {
                        if (!ended && mounted.current) {
                            setError(message(e.message));
                            setJob(null);
                        }
                    }
                }
                timer = setTimeout(poll, 300);
                return () => { ended = true; clearTimeout(timer); };
            }, [job?.id, job?.status, id]);
            const busy = job?.status === 'running', report = data?.report;
            const fresh = useMemo(() => new Set((report?.newFindings || []).map(f => f.id)), [report?.newFindings]);
            const findings = useMemo(() => {
                const list = report?.findings || [];
                if (filter === 'new') return list.filter(f => fresh.has(f.id));
                if (filter === 'critical') return list.filter(f => f.severity === 'critical');
                if (filter === 'high') return list.filter(f => f.severity === 'high');
                if (filter === 'medium') return list.filter(f => f.severity === 'medium');
                if (filter === 'low') return list.filter(f => f.severity === 'low');
                if (filter === 'high-risk') return list.filter(f => ['critical', 'high'].includes(f.severity));
                return list;
            }, [report?.findings, fresh, filter]);
            async function removeCurrentWorkspace() {
                if (!id) return;
                setError(''); setNotice('');
                try {
                    const value = await request({ operation: 'remove-workspace', id });
                    if (!mounted.current) return;
                    const rest = value.workspaces || [];
                    setRemoveOpen(false);
                    setCatalog(rest);
                    setJob(null);
                    setResult(null);
                    setDirty(false);
                    setNotice(t('已从工作台移除该项目记录（未删除任何本地文件）。', 'Workspace removed from the list (no local files were deleted).', 'Workspace removido da lista (nenhum arquivo local foi excluído).'));
                    if (rest[0]) void open(rest[0].id);
                    else { setId(''); setData(null); }
                }
                catch (e) {
                    if (mounted.current) setError(message(e.message));
                }
            }
            async function run(name) {
                setError(''); setNotice(''); setResult(null);
                try {
                    const value = await request({ operation: 'start', id, action: name, ...(name === 'deps' ? { audit: mode } : {}) });
                    if (mounted.current) setJob(value.job);
                }
                catch (e) {
                    if (mounted.current) setError(message(e.message));
                }
            }
            async function save() {
                setError('');
                try {
                    const paths = Object.fromEntries(Object.entries(settings.enginePaths).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v));
                    const value = await request({ operation: 'settings', id, engines: settings.engines, enginePaths: paths, autoCheck, ...(settings.osvDatabaseDir?.trim() ? { osvDatabaseDir: settings.osvDatabaseDir.trim() } : {}) });
                    if (!mounted.current) return false;
                    setData(value);
                    setSettings(value.settings);
                    setAutoCheck(value.workspace.autoCheck);
                    setDirty(false);
                    setNotice(t('设置已保存。', 'Settings saved.', 'Configurações salvas.'));
                    return true;
                }
                catch (e) {
                    if (mounted.current) setError(message(e.message));
                    return false;
                }
            }
            async function download(format) {
                setError('');
                try {
                    const value = await request({ operation: 'export', id, format });
                    const url = URL.createObjectURL(new Blob([value.text], { type: format === 'sarif' ? 'application/sarif+json' : 'text/markdown;charset=utf-8' })), a = document.createElement('a');
                    a.href = url;
                    a.download = value.filename;
                    document.body.append(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 30000);
                    setNotice(t('报告已请求下载。', 'Report download requested.', 'Download do relatório solicitado.'));
                }
                catch (e) {
                    setError(message(e.message));
                }
            }
            async function location(finding, copy) {
                setError('');
                try {
                    const value = await request({ operation: 'location', id, finding: finding.id });
                    if (copy) {
                        const copiedOk = await W.writeClipboardText(value.path + ':' + value.line);
                        if (!copiedOk) throw new Error(t('无法访问剪贴板，请手动复制文件位置。', 'Clipboard access is unavailable. Copy the file location manually.', 'A área de transferência não está disponível. Copie a localização do arquivo manualmente.'));
                        setCopiedId(finding.id);
                        clearTimeout(copyTimer.current);
                        copyTimer.current = setTimeout(() => { if (mounted.current) setCopiedId(''); }, 1600);
                        setNotice(t('文件位置已复制。', 'File location copied.', 'Localização do arquivo copiada.'));
                        return;
                    }
                    const navigation = securityHostContext?.get?.('uiWorkspace') || securityHostContext?.uiWorkspace;
                    const right = securityHostContext?.get?.('sidebarRight') || sidebar;
                    if (!right?.openResource || !value.sessionId || !navigation?.openSession)
                        throw new Error(t('请先打开对应聊天，或复制文件位置。', 'Open the corresponding chat first, or copy the file location.', 'Abra a conversa correspondente primeiro ou copie a localização do arquivo.'));
                    const file = value.path.replace(/\\/g, '/').split('/').map(s => encodeURIComponent(s).replace(/%3A/ig, ':')).join('/');
                    navigation.openSession(value.sessionId);
                    await new Promise(resolve => requestAnimationFrame(resolve));
                    if (right.mounted?.getSnapshot?.() !== value.sessionId) throw new Error(t('请先打开对应聊天，或复制文件位置。', 'Open the corresponding chat first, or copy the file location.', 'Abra a conversa correspondente primeiro ou copie a localização do arquivo.'));
                    right.openResource('dsh-resource://file/session/' + encodeURIComponent(value.sessionId) + '/' + file, { params: { line: value.line } });
                }
                catch (e) {
                    if (mounted.current) setError(message(e.message));
                }
            }
            const disabled = busy || loading || dirty;
            // Update protection: dsh-code-security
            __stardustUpdatesGuard(React, "dsh-code-security", { dirty, busy: busy || loading });
            const updateControls = typeof __stardustUpdatesFooter === 'function'
              ? __stardustUpdatesFooter(React, 'dsh-code-security') : null;

            const projectSwitcher = catalog.length ? h('div', { className: 'security-project-inline', 'data-tour': 'sec-project' },
                h(W.ChoiceMenu, {
                    id: controlId + '-project',
                    icon: 'folder',
                    label: t('项目', 'Project', 'Projeto'),
                    value: id,
                    disabled: loading,
                    className: 'security-project-menu',
                    items: catalog.map(w => ({ id: w.id, label: w.label + ' — ' + w.root })),
                    onChange: next => {
                        if (dirty) setSwitchTo(next);
                        else void open(next);
                    },
                })) : null;

            const secTabsId = controlId + '-tabs';
            const auditModes = [
                { id: 'none', label: t('仅列出依赖（离线）', 'Dependency inventory (offline)', 'Apenas inventário de dependências (offline)') },
                { id: 'offline', label: t('已知漏洞（本地数据库）', 'Known vulnerabilities (local database)', 'Vulnerabilidades conhecidas (banco de dados local)') },
                { id: 'online', label: t('已知漏洞（联网）', 'Known vulnerabilities (online)', 'Vulnerabilidades conhecidas (online)') },
            ];
            const securityTourSteps = [
                {
                    id: 'oled-radar',
                    selector: '[data-tour="sec-oled-radar"]',
                    fallback: '[data-tour="sec-scan"], [data-sec-empty-action="scan"], [data-copy-prompt]',
                    side: 'bottom',
                    title: t('仪器台 / 列表切换与 24-LED 雷达态势屏', 'Cockpit / List toggle & 24-LED OLED radar', 'Alternância Instrumento/Lista e radar OLED de 24 LEDs'),
                    desc: t(
                        '默认进入 Braun/TE 硬件仪器台：左侧 OLED 显示安全态势分、范围与规则遥测，右侧 24 点 LED 雷达矩阵按严重度点亮——点击任意亮灯立即定位该问题；也可一键切回经典「列表」视图。',
                        'Default hardware cockpit: left OLED tracks posture, scope & active rule telemetry; right 24-dot LED matrix lights up by severity—click any lit dot to inspect it, or switch to List view anytime.',
                        'O padrão é o instrumento de hardware Braun/TE: o OLED à esquerda mostra a postura de segurança, o escopo e a telemetria das regras ativas; à direita, a matriz de 24 LEDs acende por severidade — clique em qualquer LED aceso para inspecioná-lo, ou volte à visão "Lista" quando quiser.',
                    ),
                    ...(!report?.hasScan
                        ? {
                              prompt: t(
                                  '检查这个项目的安全问题，给出触发条件、文件位置和脱敏证据',
                                  'Check this project for security issues with triggers, file locations, and redacted evidence',
                                  'Verifique os problemas de segurança deste projeto, com condições de gatilho, localizações de arquivo e evidências redigidas',
                              ),
                              promptLabel: t('复制：检查这个项目', 'Copy: Check this project', 'Copiar: Verificar este projeto'),
                          }
                        : {}),
                },
                {
                    id: 'keycaps',
                    selector: '[data-tour="sec-keycaps"]',
                    fallback: '[data-tour="sec-scan"], [data-tour="sec-project"]',
                    side: 'bottom',
                    title: t('机械筛选键、▶ 检查代码与复查闭环', 'Mechanical filter keys, ▶ Scan & Recheck', 'Teclas mecânicas de filtro, ▶ Verificar código e ciclo de reverificação'),
                    desc: t(
                        '用「全部 / 严重 / 高 / 中 / 低 / 新增」3D 机械键实时过滤通道，点朱红「▶ 检查代码」发起本地扫描、用「◀ 上一条 / 下一条 ▶」步进检视，修完后点「复查修复」闭环确认。',
                        'Filter channels with 3D mechanical keys (All/Crit/High/Med/Low/New), trigger scans with vermilion ▶ Scan code, step through hits, and close the loop with Recheck fixes.',
                        'Filtre os canais com teclas mecânicas 3D (Todas/Crítica/Alta/Média/Baixa/Novas), dispare varreduras com ▶ Verificar código, avance pelos achados com ◀ Anterior / Próximo ▶ e feche o ciclo com Reverificar correções.',
                    ),
                },
                {
                    id: 'microscope',
                    selector: '[data-tour="sec-microscope"]',
                    fallback: '#' + secTabsId + '-tab-findings',
                    side: 'top',
                    title: t('代码显微检视舱与修复指令导出', 'Code Microscope evidence & fix actions', 'Evidências e ações de correção do microscópio de código'),
                    desc: t(
                        'OLED 下方显微舱展示文件行号、故障高亮代码切片、触发说明与 CWE 修复建议，并支持一键复制位置、打开文件、复制修复指令或下载 SARIF / Markdown。',
                        'Inspect file:line badges, fault-highlighted code slices, CWE remediation guidance, and 1-click Copy location, Open file, Copy fix prompt, or SARIF/Markdown exports.',
                        'Inspecione os selos arquivo:linha, os trechos de código com o defeito destacado, as orientações de correção por CWE e as ações de 1 clique Copiar localização, Abrir arquivo, Copiar instrução de correção ou exportar SARIF/Markdown.',
                    ),
                },
                {
                    id: 'dependencies',
                    selector: '#' + secTabsId + '-tab-dependencies',
                    fallback: '[data-tour="sec-scan"]',
                    side: 'bottom',
                    title: t('依赖清单与离线 / 联网 OSV 漏洞核查', 'Dependency inventory & OSV audits', 'Inventário de dependências e auditorias OSV'),
                    desc: t(
                        '在「依赖检查」盘点锁文件依赖，按需切换本地离线漏洞库或联网查询 OSV（不上传项目源码），也可在「工具与设置」接入 Betterleaks / Semgrep CE。',
                        'Inventory lockfile packages in Dependencies and audit against a local database or online OSV without uploading source code, or configure optional engines in Tools and settings.',
                        'Liste os pacotes dos lockfiles em Dependências e audite contra um banco de dados local ou o OSV online sem enviar o código-fonte, ou configure motores opcionais em Ferramentas e configurações.',
                    ),
                },
                {
                    id: 'theme-font',
                    selector: '.dsh-style-switcher',
                    fallback: '[data-dsh-header]',
                    side: 'bottom',
                    title: t('13 套工作台风格与 8 套字体搭配', '13 workbench styles & 8 font pairings', '13 estilos de workbench e 8 combinações de fonte'),
                    desc: t(
                        '右上角可自由切换 13 套工作台风格（深色宿主自动柔和适配为深板岩阳极金属机身）与 8 套中英文字体搭配，跨插件实时同步。',
                        'Switch between 13 bright styles (auto-adapting to anodized dark slate in dark mode) and 8 font pairings synced across plugins.',
                        'Alterne entre 13 estilos claros (adaptados automaticamente a ardósia escura anodizada no modo escuro) e 8 combinações de fonte sincronizadas entre plugins.',
                    ),
                },
            ];

            return h(W.Page, {
                workbench,
                icon: 'shield',
                lang: portuguese() ? 'pt' : english() ? 'en' : 'zh',
                title: t('代码安全', 'Code security', 'Segurança de código'),
                className: 'secw security-workbench',
                navigation: catalog.length ? h(W.Tabs, {
                    id: secTabsId,
                    label: t('代码安全视图', 'Code security views', 'Vistas de segurança de código'),
                    value: activeTab,
                    onChange: setActiveTab,
                    items: [
                        { id: 'findings', label: t('检查结果', 'Findings', 'Constatações'), count: report?.findings?.length },
                        { id: 'dependencies', label: t('依赖检查', 'Dependencies', 'Dependências') },
                        { id: 'settings', label: t('工具与设置', 'Tools and settings', 'Ferramentas e configurações') },
                    ],
                }) : null,
                tourSteps: securityTourSteps,
                tourStorageKey: 'dsh-code-security.tour.v1',
                modalOpen: Boolean(switchTo || removeOpen),
                onTourCopyPrompt: async text => {
                    const ok = await W.writeClipboardText(text);
                    if (ok) {
                        setNotice(t('已复制指令，粘贴到对话发送即可。', 'Prompt copied — paste into chat.', 'Instrução copiada — cole na conversa para enviar.'));
                    }
                    return ok;
                },
                actions: catalog.length ? h(React.Fragment, null,
                    projectSwitcher,
                    h(W.Button, { className: 'security-scan-action', variant: 'primary', icon: 'shield', 'data-tour': 'sec-scan', disabled, onClick: () => run('scan') }, t('检查代码', 'Scan code', 'Verificar código')),
                    h(W.Button, { className: 'security-scan-action', icon: 'search', disabled, onClick: () => run('diff') }, t('检查改动', 'Check changes', 'Verificar alterações')),
                    h(W.Button, { className: 'security-scan-action', icon: 'check', 'data-tour': 'sec-verify', disabled: disabled || !report?.hasScan, onClick: () => run('verify') }, t('复查修复', 'Recheck fixes', 'Reverificar correções')),
                    h(W.IconButton, { icon: 'refresh', spinning: busy || loading, label: t('刷新结果', 'Refresh results', 'Atualizar resultados'), disabled: busy || loading || dirty, onClick: () => open(id) }),
                    h(W.IconButton, { icon: 'trash', label: t('移出项目列表', 'Remove workspace from list', 'Remover o workspace da lista'), disabled: busy || loading || !id, onClick: () => setRemoveOpen(true) })) : null,
            },
                h('style', { 'data-plugin-css': 'dsh-code-security/workbench' }, SECURITY_WORKBENCH_CSS),
                h(W.Status, { tone: 'error' }, error),
                h(W.Status, { tone: 'success' }, notice),
                loading && data && pendingId && pendingId !== id ? h(W.Status, null, t('正在载入所选项目，载入完成前下面是上一个项目的结果。', 'Loading the selected project. The results below are still from the previous project until it finishes.', 'Carregando o projeto selecionado. Os resultados abaixo ainda são do projeto anterior até que termine.')) : null,
                busy ? h(W.Status, {
                    action: h(W.Button, { icon: 'close', onClick: () => request({ operation: 'cancel', id, job: job.id }).catch(e => setError(message(e.message))) }, t('取消检查', 'Cancel check', 'Cancelar verificação')),
                },
                    h('span', null, t('正在检查，可以关闭面板，稍后回来查看结果。', 'Checking. You can close this panel and return for the result.', 'Verificando. Você pode fechar este painel e voltar depois para ver o resultado.')),
                    h('div', { className: 'dsh-progress secw-busy-progress', 'aria-hidden': 'true' },
                        h('div', { className: 'dsh-progress-bar', style: { '--dsh-progress-value': '65%' } }))) : null,
                result?.coverage && 'closedCount' in result && result.complete === false ? h('div', { className: 'secw-banner-wrap' }, h(Coverage, { rows: Array.isArray(result.coverage) ? result.coverage : [result.coverage] })) : null,
                result?.configurationError ? h(W.Status, { tone: 'error' }, message(result.configurationError)) : null,
                result && 'closedCount' in result ? h(W.Status, { tone: result.complete === false ? 'warn' : 'success' }, result.complete === false ? t('复查未完成，未判定任何问题已修复。', 'Recheck incomplete. No finding was marked fixed.', 'Reverificação incompleta. Nenhuma constatação foi marcada como corrigida.') : t('本次复查：关闭 ', 'This recheck: closed ', 'Nesta reverificação: fechadas ') + result.closedCount + ' · ' + t('仍存在 ', 'remaining ', 'ainda presentes ') + result.remainingCount + ' · ' + t('新增 ', 'new ', 'novas ') + result.freshCount) : null,
                !catalog.length && loading ? h('div', { className: 'secw-skeleton-wrap' },
                    h(W.Skeleton, { variant: 'card', label: t('正在载入项目…', 'Loading projects…', 'Carregando projetos…') }),
                    h(W.Skeleton, { variant: 'row' }),
                    h(W.Skeleton, { variant: 'row' }),
                    h(W.Skeleton, { variant: 'row' }))
                : !catalog.length ? h(W.Empty, {
                    title: t('还没有检查过的项目', 'No checked projects yet', 'Nenhum projeto verificado ainda'),
                    icon: 'shield',
                    action: h('div', { className: 'secw-empty-stack' },
                        h('div', { className: 'dsh-wb-prompt-chips' },
                            h(SecurityPromptChip, {
                                variant: 'primary',
                                prompt: t(
                                    '检查这个项目的安全问题，给出触发条件、文件位置和脱敏证据',
                                    'Check this project for security issues with triggers, file locations, and redacted evidence',
                                    'Verifique os problemas de segurança deste projeto, com condições de gatilho, localizações de arquivo e evidências redigidas',
                                ),
                                label: t('复制：检查这个项目', 'Copy: Check this project', 'Copiar: Verificar este projeto'),
                            }),
                            h(SecurityPromptChip, {
                                prompt: t(
                                    '审查当前 Git 改动的安全问题，只报告有触发条件和代码证据的结果',
                                    'Review current Git changes for security issues with concrete triggers and code evidence',
                                    'Revise os problemas de segurança das alterações atuais do Git, relatando apenas resultados com condições de gatilho e evidências de código',
                                ),
                                label: t('复制：审查 Git 改动', 'Copy: Check Git diff', 'Copiar: Verificar as alterações do Git'),
                            }),
                            h(W.Button, { icon: 'refresh', onClick: () => {
                                setLoading(true);
                                request({ operation: 'list' }).then(v => {
                                    if (!mounted.current) return;
                                    setCatalog(v.workspaces);
                                    if (v.workspaces[0]) void open(v.workspaces[0].id);
                                    else setLoading(false);
                                }).catch(e => {
                                    if (mounted.current) { setError(message(e.message)); setLoading(false); }
                                });
                            } }, t('刷新项目', 'Refresh projects', 'Atualizar projetos')))),
                }, t('一键复制下方指令发到目标仓库对话即可启动首次检查，项目随后会自动出现在这里。', 'Copy a prompt below in one click and send it in a project chat — the project will appear here automatically.', 'Copie a instrução abaixo com um clique e envie na conversa do projeto — o projeto aparecerá aqui automaticamente.')) :
                h(W.TabPanel, { key: activeTab, id: secTabsId, activeTab },
                    activeTab === 'settings' ? h('section', { className: 'security-settings' },
                        h('div', null,
                            h('h3', null, t('增强工具与自动检查', 'Enhanced tools and automatic checks', 'Ferramentas avançadas e verificações automáticas')),
                            h('p', { className: 'secw-muted' }, t('增强工具可选。未安装时仍可用内置规则；已选择但未完成的引擎不会算作通过。', 'Enhanced tools are optional. Built-in checks remain available; an incomplete selected engine is never counted as a pass.', 'As ferramentas avançadas são opcionais. As verificações embutidas continuam disponíveis; um motor selecionado que não terminou nunca é contado como aprovação.'))),
                        h('fieldset', { className: 'secw-fieldset', disabled: busy, 'data-dsh-card': '' },
                            h('legend', null, t('代码检查引擎', 'Code scanning engines', 'Motores de verificação de código')),
                            ['builtin', 'betterleaks', 'semgrep'].map(engine => h(W.Checkbox, {
                                key: engine,
                                label: names[engine],
                                checked: settings.engines.includes(engine),
                                disabled: busy,
                                onChange: checked => {
                                    setSettings(s => ({ ...s, engines: checked ? [...s.engines, engine] : s.engines.filter(x => x !== engine) }));
                                    setDirty(true);
                                },
                            }))),
                        ['betterleaks', 'semgrep', 'osv'].map(engine => h('div', { key: engine, className: 'secw-field-card', 'data-dsh-card': '' },
                            h('div', { className: 'secw-field-head' },
                                h('label', { htmlFor: controlId + '-path-' + engine }, names[engine] + t(' 程序路径（可选）', ' executable path (optional)', ' caminho do executável (opcional)')),
                                h(ExternalLink, { href: links[engine] }, t('官方安装说明', 'Official installation', 'Instalação oficial'))),
                            h(W.Input, {
                                id: controlId + '-path-' + engine,
                                icon: 'file',
                                value: settings.enginePaths[engine] || '',
                                disabled: busy,
                                placeholder: t('已加入 PATH 时可留空', 'Leave empty when available on PATH', 'Deixe vazio quando já estiver no PATH'),
                                onChange: e => {
                                    const value = e.target.value;
                                    setSettings(s => ({ ...s, enginePaths: { ...s.enginePaths, [engine]: value } }));
                                    setDirty(true);
                                },
                            }))),
                        h('div', { className: 'secw-field-card', 'data-dsh-card': '' },
                            h('div', { className: 'secw-field-head' },
                                h('label', { htmlFor: controlId + '-database' }, t('离线漏洞库缓存目录（可选）', 'Offline database cache directory (optional)', 'Diretório de cache do banco de vulnerabilidades offline (opcional)')),
                                h(ExternalLink, { href: 'https://google.github.io/osv-scanner/usage/offline-mode/' }, t('离线数据库说明', 'Offline database guide', 'Guia do banco de dados offline'))),
                            h(W.Input, {
                                id: controlId + '-database',
                                icon: 'folder',
                                value: settings.osvDatabaseDir || '',
                                disabled: busy,
                                placeholder: t('留空使用 OSV 默认缓存', 'Leave empty for the default OSV cache', 'Deixe vazio para usar o cache padrão do OSV'),
                                onChange: e => { setSettings(s => ({ ...s, osvDatabaseDir: e.target.value })); setDirty(true); },
                            }),
                            h('p', { className: 'secw-muted' }, t('OSV 2.7 使用缓存目录/osv-scalibr/npm/all.zip；数据库由用户预先下载。', 'OSV 2.7 uses cache/osv-scalibr/npm/all.zip. Download the database beforehand.', 'O OSV 2.7 usa cache/osv-scalibr/npm/all.zip. Baixe o banco de dados antes.'))),
                        h('div', { className: 'secw-field-card', 'data-dsh-card': '' },
                            h(W.Checkbox, {
                                label: t('每轮完成后检查改动', 'Check changes after each turn', 'Verificar alterações ao final de cada turno'),
                                checked: autoCheck,
                                disabled: busy,
                                onChange: checked => { setAutoCheck(checked); setDirty(true); },
                            }),
                            h('p', { className: 'secw-muted' }, t('自动检查仅用内置规则，包含 Git 未跟踪的新文件。结果单独保存；新增高风险模式会在后续对话中提醒。', 'Automatic checks use built-in rules and include untracked Git files. Results are stored separately; new high-risk patterns are surfaced in later conversations.', 'As verificações automáticas usam apenas as regras embutidas e incluem arquivos novos não rastreados pelo Git. Os resultados são gravados separadamente; novos padrões de alto risco são destacados nas conversas seguintes.')),
                            data?.automatic ? h('p', { className: 'secw-muted' }, data.automatic.problem ? t('最近自动检查未完成，请手动检查改动并核对 Git 工作区。', 'The last automatic check did not complete. Check changes manually and verify the Git workspace.', 'A última verificação automática não foi concluída. Verifique as alterações manualmente e confira o workspace do Git.') : t('最近自动检查：', 'Last automatic check: ', 'Última verificação automática: ') + new Date(data.automatic.time).toLocaleString(portuguese() ? 'pt-BR' : english() ? 'en-US' : 'zh-CN') + ' · ' + t('高风险提示 ', 'High-risk patterns ', 'Padrões de alto risco ') + data.automatic.highRisk) : null),
                        h('div', { className: 'secw-tools' },
                            h(W.Button, { variant: 'primary', icon: 'check', disabled: busy || !dirty, onClick: save }, t('保存设置', 'Save settings', 'Salvar configurações')),
                            h(W.Button, { icon: 'close', disabled: busy || !dirty, onClick: () => { setSettings(data.settings); setAutoCheck(data.workspace.autoCheck); setDirty(false); } }, t('取消修改', 'Cancel edits', 'Cancelar alterações')),
                            h(W.Button, { icon: 'shield', disabled, onClick: () => run('health') }, t('检查工具', 'Check tools', 'Verificar ferramentas'))),
                        dirty ? h('p', { className: 'secw-muted' }, t('设置尚未保存，请保存后再检查。', 'Save your settings before starting a check.', 'Salve as configurações antes de iniciar uma verificação.')) : null,
                        busy && !result?.checks && !result?.engines ? h(W.Skeleton, { variant: 'card', label: t('正在检查工具…', 'Checking tools…', 'Verificando ferramentas…') }) : null,
                        result?.engines ? h(Coverage, { rows: result.engines }) : null,
                        result?.checks ? h(HealthReport, { result }) : null,
                        result?.database ? h('div', { className: 'secw-field-card', 'data-dsh-card': '' },
                            h('p', { className: 'secw-file' }, result.database.directory),
                            result.database.available ? result.database.databases.map(db => h('p', { key: db.ecosystem, className: 'secw-muted' }, db.ecosystem + ' · ' + t('缓存文件修改时间：', 'Cache file modified: ', 'Arquivo de cache modificado em: ') + new Date(db.fileModifiedAt).toLocaleString(portuguese() ? 'pt-BR' : english() ? 'en-US' : 'zh-CN'))) : h('p', { className: 'secw-muted' }, t('未找到离线漏洞库。', 'No offline database was found.', 'Nenhum banco de vulnerabilidades offline foi encontrado.')),
                            h('p', { className: 'secw-muted' }, t('文件时间不代表库中每条漏洞的更新日期。', 'A file timestamp does not establish the freshness of every advisory.', 'A data do arquivo não estabelece a atualidade de cada aviso de vulnerabilidade.'))) : null)
                    : activeTab === 'dependencies' ? h('section', { className: 'security-settings' },
                        h('div', null,
                            h('h3', null, t('依赖与已知漏洞', 'Dependencies and known vulnerabilities', 'Dependências e vulnerabilidades conhecidas')),
                            h('p', { className: 'secw-muted' }, mode === 'online' ? t('联网审计会向 OSV 查询包名、版本等依赖信息；不上传源码。', 'Online auditing queries OSV with package names, versions and dependency metadata; source code is not uploaded.', 'A auditoria online consulta o OSV com nomes de pacotes, versões e metadados de dependências; o código-fonte não é enviado.') : t('清单检查只看依赖声明，不代表不存在已知漏洞。离线漏洞审计需要预先下载数据库。', 'An inventory is not a vulnerability audit. Offline auditing requires a previously downloaded database.', 'O inventário não é uma auditoria de vulnerabilidades. A auditoria offline exige um banco de dados baixado antes.'))),
                        h('div', { className: 'secw-field-card', 'data-dsh-card': '' },
                            h('span', { className: 'secw-label', id: controlId + '-audit-label' }, t('检查方式', 'Check mode', 'Modo de verificação')),
                            h(W.ChoiceMenu, {
                                id: controlId + '-audit',
                                icon: 'filter',
                                label: t('检查方式', 'Check mode', 'Modo de verificação'),
                                value: mode,
                                disabled: busy,
                                items: auditModes,
                                onChange: setMode,
                            }),
                            h('div', { className: 'secw-tools' },
                                h(W.Button, { variant: 'primary', icon: 'search', disabled, onClick: () => run('deps') }, t('检查依赖', 'Check dependencies', 'Verificar dependências')))),
                        busy && !result?.dependencies ? h(W.Skeleton, { variant: 'card', label: t('正在检查依赖…', 'Checking dependencies…', 'Verificando dependências…') }) : null,
                        result?.dependencies ? h('div', { className: 'secw-vuln-list' },
                            h('p', null, t('发现依赖：', 'Dependencies: ', 'Dependências encontradas: ') + (result.dependenciesTotal ?? result.dependencies.length)),
                            ...(result.warnings || []).map((warning, i) => h(W.Status, { key: i, tone: 'warn', className: 'secw-inline-status' }, message(warning))),
                            result.audit ? h(React.Fragment, null,
                                h(Coverage, { rows: [result.audit.coverage] }),
                                h('p', null, t('已知漏洞：', 'Known vulnerabilities: ', 'Vulnerabilidades conhecidas: ') + (result.audit.vulnerabilitiesTotal ?? result.audit.vulnerabilities.length)),
                                result.audit.vulnerabilities.map((v, i) => h('article', { key: v.id + v.package + i, className: 'secw-finding', 'data-dsh-card': '' },
                                    h('strong', null, v.package + '@' + v.version),
                                    h('p', null, v.summary),
                                    h('p', { className: 'secw-muted' }, t('修复版本：', 'Fixed versions: ', 'Versões corrigidas: ') + (v.fixedVersions?.join(', ') || t('暂无', 'Not available', 'Indisponível'))),
                                    h(ExternalLink, { href: v.url }, v.id)))) : null) : null)
                    : h(SecurityResults, { report, findings, fresh, filter, setFilter, limit, setLimit, viewMode: resultsViewMode, setViewMode: setResultsViewMode, busy, loading, disabled, onRun: run, download, copiedId, onOpen: f => location(f, false), onCopy: f => location(f, true) })),
                updateControls,
                switchTo ? h(W.Dialog, {
                    title: t('设置尚未保存', 'Unsaved settings', 'Configurações não salvas'),
                    tone: 'warn',
                    closeLabel: t('继续编辑', 'Keep editing', 'Continuar editando'),
                    onClose: () => setSwitchTo(''),
                    footer: h(React.Fragment, null,
                        h(W.Button, { onClick: () => setSwitchTo('') }, t('继续编辑', 'Keep editing', 'Continuar editando')),
                        h(W.Button, { variant: 'danger', icon: 'trash', onClick: () => { const next = switchTo; setSwitchTo(''); void open(next); } }, t('放弃修改并切换', 'Discard and switch', 'Descartar e trocar')),
                        h(W.Button, { variant: 'primary', icon: 'check', onClick: async () => { if (await save()) { const next = switchTo; setSwitchTo(''); void open(next); } } }, t('保存并切换', 'Save and switch', 'Salvar e trocar'))),
                }, h('p', null, t('切换项目之前，选择如何处理当前修改。', 'Choose what to do with the current settings before switching projects.', 'Antes de trocar de projeto, escolha o que fazer com as alterações atuais.'))) : null,
                removeOpen && id ? h(W.Dialog, {
                    title: t('移出工作区列表', 'Remove workspace from list', 'Remover o workspace da lista'),
                    tone: 'warn',
                    closeLabel: t('取消', 'Cancel', 'Cancelar'),
                    onClose: () => setRemoveOpen(false),
                    footer: h(React.Fragment, null,
                        h(W.Button, { onClick: () => setRemoveOpen(false) }, t('取消', 'Cancel', 'Cancelar')),
                        h(W.Button, { variant: 'danger', icon: 'trash', disabled: busy, onClick: removeCurrentWorkspace }, t('确认移出列表', 'Confirm remove', 'Confirmar remoção'))),
                },
                    h('p', null, t('将从代码安全工作台移除当前工作区记录并关闭其自动检查，不会删除硬盘上的任何项目文件。之后在对话中再次扫描即可重新登记。', 'Removes this workspace from the Code Security list and turns off automatic checks for it. No files on disk are deleted; scan the workspace again in chat to re-register it.', 'Remove este workspace da lista de Segurança de Código e desliga as verificações automáticas dele. Nenhum arquivo em disco é excluído; varra o workspace novamente na conversa para registrá-lo de novo.')),
                    data?.workspace?.root ? h('p', { className: 'secw-file' }, data.workspace.root) : null) : null);
        }
        function apply(ctx) {
            securityHostContext = ctx;
            W.register(ctx, { id: 'dsh-code-security.workbench', label: () => t('代码安全', 'Code security', 'Segurança de código'), icon: 'shield', component: Workbench, order: 59 });
            try { locale = ctx.get?.('locale') || ctx.locale; } catch { locale = ctx.locale; }
            try { sidebar = ctx.get?.('sidebarRight') || ctx.sidebarRight; } catch { }
            ctx.slots.inject('settings.section', () => ctx.slots.register({ name: 'settings.section', id: 'dsh-code-security', order: 59, label: () => t('代码安全', 'Code security', 'Segurança de código'), inject: () => ({}) }, Workbench));
        }
        return { inject: ['slots', 'locale'], apply };
    } });
