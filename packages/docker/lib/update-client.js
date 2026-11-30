// Generated: shared optional update controls; edit the original client templates.
(function(){
/* DSH workbench UI v1. MIT. Canonical source: dsh-suite/ui/workbench-ui.js.
 * Vendored into each plugin: no Suite or extra runtime dependency is required.
 * Styles are scoped to .dshw and never replace the host chrome or theme.
 */
function createWorkbenchUI(React) {
  const h = React.createElement;
  const { useEffect, useId, useRef } = React;
  const cx = (...values) => values.filter(Boolean).join(' ');
  const paths = {
    book: ['M4 4h6a3 3 0 0 1 2 2v15a4 4 0 0 0-4-2H4z', 'M20 4h-6a3 3 0 0 0-2 2v15a4 4 0 0 1 4-2h4z'],
    calendar: ['M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z', 'M7 3v4M17 3v4M3 10h18'],
    mail: ['M3 5h18v14H3z', 'm3 6 9 7 9-7'],
    rss: ['M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16', 'M4 19h.01'],
    slides: ['M3 4h18v13H3z', 'M12 17v4M8 21h8'],
    shield: ['m12 3 8 3v6c0 4-4 7-8 9-4-2-8-5-8-9V6z', 'm8 12 3 3 5-6'],
    layers: ['M5 3h16v16H5z', 'M2 7v15h15'],
    play: ['m9 6 9 6-9 6Z'],
    video: ['M3 5h12v14H3z', 'm15 10 6-4v12l-6-4'],
    search: ['M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z', 'm16 16 5 5'],
    plus: ['M12 5v14M5 12h14'],
    refresh: ['M20 7a9 9 0 1 0 1 8', 'M20 2v5h-5'],
    settings: ['m9 3-.7 2.4-2 .9L4 5.8 2.5 8.4l1.7 1.8v2.3L2.5 14 4 17l2.5-.4 1.9 1L9 20h3l.8-2.4 2-1 2.5.4 1.5-2.7-1.7-1.9v-2.2l1.7-1.8-1.5-2.6-2.5.4-2-1L12 3Z', 'M14 11.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z'],
    close: ['m6 6 12 12M18 6 6 18'],
    left: ['m14 5-7 7 7 7'],
    right: ['m10 5 7 7-7 7'],
    down: ['m5 9 7 7 7-7'],
    filter: ['M4 5h16M7 12h10M10 19h4'],
    download: ['M12 3v12m-5-5 5 5 5-5', 'M4 16v5h16v-5'],
    upload: ['M12 16V4m-5 5 5-5 5 5', 'M4 16v5h16v-5'],
    copy: ['M8 8h13v13H8z', 'M16 8V3H3v13h5'],
    external: ['M14 3h7v7m0-7L10 14', 'M10 3H3v18h18v-7'],
    file: ['M4 3h10l6 6v12H4z', 'M14 3v6h6M8 13h8M8 17h6'],
    folder: ['M3 5h7l2 3h9v12H3z'],
    edit: ['m15 4 5 5-10 10-6 1 1-6Z', 'm13 6 5 5'],
    trash: ['M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7'],
    more: ['M5 12h.01M12 12h.01M19 12h.01'],
    info: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 11v6M12 7h.01'],
    check: ['m5 12 4 4L19 6'],
    quote: ['M4 12h6v7H3v-7c0-4 2-6 5-7M15 12h6v7h-7v-7c0-4 2-6 5-7'],
    star: ['m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z'],
    reply: ['m9 5-7 7 7 7v-5h6c3 0 5 2 6 5 0-8-4-11-12-11Z'],
    link: ['m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0', 'm14 8 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0'],
  };
  function Icon({ name = 'file', size = 20, ...props }) {
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false, ...props },
      (paths[name] || paths.file).map((d, index) => h('path', { key: index, d })));
  }
  function Button({ children, icon, variant, className, ...props }) {
    return h('button', { type: 'button', ...props, className: cx('w-button', variant && 'w-' + variant, className) }, icon ? h(Icon, { name: icon, size: 18 }) : null, children);
  }
  function IconButton({ label, icon, ...props }) {
    return h(Button, { ...props, icon, className: cx('w-icon-button', props.className), 'aria-label': label, title: label });
  }
  function Page({ title, subtitle, actions, children, workbench = false, className, rootRef, ...props }) {
    return h('section', { ...props, ref: rootRef, className: cx('dshw', 'w-page', className), 'data-main': workbench ? 'true' : 'false' },
      h(Styles, { key: 'styles' }),
      h('header', { className: 'w-page-header' }, h('div', { className: 'w-heading' }, h('h1', null, title), subtitle ? h('p', { className: 'w-subtitle' }, subtitle) : null), actions ? h('div', { className: 'w-header-actions' }, actions) : null),
      h('div', { className: 'w-body' }, children));
  }
  function Tabs({ items, value, onChange, label, children }) {
    const id = useId();
    const active = items.some(item => item.id === value) ? value : items[0]?.id;
    function keys(event, index) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length;
      const node = event.currentTarget.parentElement?.querySelectorAll('[role=tab]')[next];
      if (node) { onChange(items[next].id); node.focus(); }
    }
    return h('div', { className: 'w-tabs-layout' },
      h('div', { className: 'w-tabs', role: 'tablist', 'aria-label': label }, items.map((item, index) => h('button', {
        type: 'button', role: 'tab', key: item.id, id: id + '-' + item.id, 'aria-controls': id + '-panel', 'aria-selected': active === item.id, tabIndex: active === item.id ? 0 : -1,
        onClick: () => onChange(item.id), onKeyDown: event => keys(event, index),
      }, item.label, item.count !== undefined ? h('span', { className: 'w-count' }, item.count) : null))),
      h('div', { className: 'w-tab-panel', id: id + '-panel', role: 'tabpanel', 'aria-labelledby': id + '-' + active }, children));
  }
  function Status({ children, tone = 'info', className }) {
    if (!children) return null;
    return h('div', { className: cx('dshw', 'w-status', 'w-status-' + tone, className), role: tone === 'error' ? 'alert' : 'status', 'aria-live': tone === 'error' ? 'assertive' : 'polite' }, h(Icon, { name: tone === 'success' ? 'check' : 'info', size: 18 }), h('div', null, children));
  }
  function Empty({ title, children, action, icon = 'file' }) {
    return h('div', { className: 'dshw w-empty' }, h(Styles, { key: 'styles' }), h(Icon, { name: icon, size: 32 }), h('h2', null, title), children ? h('div', { className: 'w-muted' }, children) : null, action ? h('div', { className: 'w-toolbar' }, action) : null);
  }
  function Split({ list, detail, selected, onBack, backLabel, className, listWidth = 360 }) {
    const ref = useRef(null);
    useEffect(() => {
      if (!selected || !ref.current || ref.current.clientWidth > 760) return;
      const heading = ref.current.querySelector('.w-detail h2');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }, [selected]);
    return h('div', { ref, className: cx('w-split', className), 'data-selected': selected ? 'true' : 'false', style: { '--w-list-width': listWidth + 'px' } },
      h('div', { className: 'w-master' }, list),
      h('div', { className: 'w-detail' }, selected ? h(Button, { className: 'w-back', icon: 'left', variant: 'ghost', onClick: onBack }, backLabel) : null, detail));
  }
  function Row({ title, meta, description, active, onClick, children, status, className, disabled }) {
    return h('div', { className: cx('w-row', active && 'w-selected', className) },
      children ? h('div', { className: 'w-row-select' }, children) : null,
      h('button', { type: 'button', className: 'w-row-button', onClick, disabled, 'aria-pressed': !!active },
        h('span', { className: 'w-row-head' }, h('strong', null, title), status ? h('span', { className: 'w-tag' }, status) : null),
        meta ? h('span', { className: 'w-row-meta' }, meta) : null,
        description ? h('span', { className: 'w-row-description' }, description) : null));
  }
  function Search({ label, value, onChange, ...props }) {
    const id = useId();
    return h('div', { className: 'w-search' }, h(Icon, { name: 'search', size: 18 }), h('input', { type: 'search', id, 'aria-label': label, placeholder: label, value, onChange, ...props }));
  }
  function Switch({ label, checked, onChange, disabled }) {
    return h('label', { className: 'w-switch-label' }, h('span', null, label), h('input', { type: 'checkbox', role: 'switch', checked, disabled, onChange, 'aria-label': label }), h('span', { className: 'w-switch-track', 'aria-hidden': true }));
  }
  function Dialog({ title, children, onClose, closeLabel, className, busy = false }) {
    const id = useId(), panel = useRef(null);
    useEffect(() => {
      const previous = document.activeElement;
      panel.current?.querySelector('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]')?.focus();
      return () => { if (previous?.isConnected) previous.focus({ preventScroll: true }); };
    }, []);
    function keydown(event) {
      if (event.key === 'Escape' && !event.isComposing) { event.preventDefault(); event.stopPropagation(); if (!busy) onClose(); return; }
      if (event.key !== 'Tab') return;
      const controls = [...panel.current.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]')].filter(node => node.getClientRects().length);
      const first = controls[0], last = controls.at(-1);
      if (!controls.length) { event.preventDefault(); panel.current.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    return h('div', { className: 'dshw w-overlay', onClick: event => { if (!busy && event.target === event.currentTarget) onClose(); } },
      h(Styles, { key: 'styles' }),
      h('section', { ref: panel, className: cx('w-dialog', className), role: 'dialog', 'aria-modal': true, 'aria-labelledby': id, tabIndex: -1, onKeyDown: keydown },
        h('header', { className: 'w-dialog-header' }, h('h2', { id }, title), h(IconButton, { icon: 'close', label: closeLabel, disabled: busy, onClick: onClose })), h('div', { className: 'w-dialog-body' }, children)));
  }
  function register(ctx, { id, label, icon, component, inject, order = 50 }) {
    // The two slots are optional. Existing settings and manual tools still load
    // in hosts without a workbench, while RC.3 owns navigation/pinning itself.
    ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: id, inject: () => ({ ...(inject?.() || {}), workbench: true }) }, component));
    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id, order, label }, function WorkbenchIcon({ size }) { return h(Icon, { name: icon, size }); }));
  }
  const styles = `
.dshw{--w-bg:var(--dsw-alias-bg-layer-1,#fff);--w-soft:var(--dsw-alias-bg-layer-2,#f7f8fa);--w-text:var(--dsw-alias-label-primary,#18202c);--w-muted:var(--dsw-alias-label-secondary,#667085);--w-border:var(--dsw-alias-border-l3,#e7e9ef);--w-accent:var(--dsh-plugin-workbench-accent,#4f6bdb);--w-selected:color-mix(in srgb,var(--w-accent) 10%,var(--w-bg));--w-primary:var(--w-text);--w-on-primary:var(--w-bg);container-type:inline-size;container-name:dsh-workbench;color:var(--w-text);font:14px/1.65 var(--dsh-font-family-content,system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif);min-width:0;max-width:100%;box-sizing:border-box;text-align:start;color-scheme:inherit}
.dshw *,.dshw *:before,.dshw *:after{box-sizing:border-box}.dshw h1,.dshw h2,.dshw h3,.dshw h4,.dshw p{margin:0}.dshw h1{font-size:30px;line-height:1.25;letter-spacing:-.025em;font-weight:650}.dshw h2{font-size:24px;line-height:1.35;font-weight:650;letter-spacing:-.015em;overflow-wrap:anywhere}.dshw h3,.dshw h4{font-size:16px;line-height:1.4;font-weight:600}.dshw a{color:var(--w-accent);text-underline-offset:3px;overflow-wrap:anywhere}.dshw button,.dshw input,.dshw select,.dshw textarea{font:inherit;color:inherit;max-width:100%}.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]),.dshw select,.dshw textarea{background:var(--dsw-specific-input-major,var(--w-bg));border:1px solid var(--w-border);border-radius:8px;padding:8px 11px;min-width:0;line-height:1.5}.dshw input:not([type=checkbox]):not([type=radio]):not([type=file]),.dshw select{min-height:38px}.dshw textarea{resize:vertical}.dshw input[type=checkbox],.dshw input[type=radio]{width:16px;height:16px;flex-shrink:0;accent-color:var(--w-accent)}.dshw :focus-visible{outline:2px solid var(--w-accent);outline-offset:3px}.dshw button:disabled,.dshw input:disabled,.dshw select:disabled,.dshw textarea:disabled{opacity:.5;cursor:not-allowed}.dshw label{font-size:13px}.dshw fieldset{min-width:0;border:1px solid var(--w-border);border-radius:8px}.dshw summary{cursor:pointer;font-weight:550;list-style:none;display:flex;align-items:center;gap:8px}.dshw summary::-webkit-details-marker{display:none}.dshw summary:after{content:'';display:block;margin-inline-start:auto;width:7px;height:7px;border-inline-end:1.75px solid currentColor;border-bottom:1.75px solid currentColor;transform:rotate(45deg);flex-shrink:0}.dshw details[open]>summary:after{transform:rotate(225deg)}.dshw details>summary+*{margin-top:12px}.dshw pre{white-space:pre-wrap;overflow-wrap:anywhere;font:12px/1.7 ui-monospace,SFMono-Regular,Consolas,monospace;max-width:100%;background:var(--w-soft);border-radius:6px;padding:14px}.dshw img,.dshw video,.dshw iframe{max-width:100%}
.w-page{display:flex;flex-direction:column;position:relative;padding:0;min-height:540px;gap:0}.w-page[data-main=true]{height:100%;min-height:0;padding:calc(24px + var(--dsh-frame-top-clearance,0px)) 28px 0 max(28px,var(--dsh-frame-leading-clearance,0px));overflow:auto}.dshw[data-main=true]{background:var(--w-bg)}.dshw.w-page,.dshw .w-body,.dshw .w-tab-panel{overflow-x:clip}.w-page-header{display:flex;justify-content:space-between;gap:24px;align-items:flex-start;padding-bottom:22px;flex-shrink:0}.w-heading{min-width:0}.w-subtitle{margin-top:8px!important;font-size:14px;color:var(--w-muted);line-height:1.6}.w-header-actions,.w-toolbar,.w-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;min-width:0}.w-header-actions{justify-content:flex-end}.w-body,.w-tabs-layout{display:flex;flex-direction:column;flex:1;min-height:0;min-width:0}.w-body{overflow:auto}.w-tab-panel{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:auto}.w-tabs{display:flex;align-items:stretch;gap:20px;border-bottom:1px solid var(--w-border);flex-shrink:0;overflow-x:auto;scrollbar-width:thin}.dshw .w-tabs>button{border:0;border-bottom:2px solid transparent;background:transparent;padding:11px 8px 13px;white-space:nowrap;font-size:14px;font-weight:550;cursor:pointer;color:var(--w-muted);display:flex;align-items:center;gap:7px}.dshw .w-tabs>button[aria-selected=true]{border-bottom-color:var(--w-accent);color:var(--w-accent)}.w-count,.w-tag{font-size:12px;line-height:1.5;display:inline-flex;align-items:center;flex-shrink:0;background:var(--w-soft);border-radius:5px;padding:1px 6px;color:var(--w-muted)}.w-tabs [aria-selected=true] .w-count,.w-selected .w-tag{color:var(--w-accent);background:var(--w-selected)}
.dshw .w-button{display:inline-flex;justify-content:center;align-items:center;gap:7px;background:var(--w-bg);border:1px solid var(--w-border);border-radius:8px;padding:8px 12px;min-height:36px;line-height:1.4;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;white-space:normal}.dshw .w-button:not(:disabled):hover{background:var(--w-soft)}.dshw .w-primary{background:var(--w-primary);border-color:var(--w-primary);color:var(--w-on-primary)}.dshw .w-primary:not(:disabled):hover{background:var(--w-primary);opacity:.9}.dshw .w-ghost{background:transparent;border-color:transparent}.dshw .w-danger{color:var(--dsw-alias-state-error-primary,#b43c3c)}.dshw .w-icon-button{width:36px;min-width:36px;padding:8px}.dshw .w-button svg{flex-shrink:0}.w-muted{color:var(--w-muted);font-size:12px;line-height:1.6}.w-section{padding:24px 0;border-bottom:1px solid var(--w-border);min-width:0}.w-section>h3{margin-bottom:12px}.w-section>p+p{margin-top:8px}.w-fields{display:grid;gap:16px;min-width:0}.w-field{display:grid;gap:6px;min-width:0}.w-field>input,.w-field>select,.w-field>textarea{width:100%}.w-status{display:flex;align-items:flex-start;gap:8px;padding:11px 13px;margin:12px 0;border:1px solid var(--w-border);border-radius:8px;background:var(--w-soft);font-size:13px;overflow-wrap:anywhere;flex-shrink:0}.w-status>svg{flex-shrink:0;margin-top:2px}.w-status-error{color:var(--dsw-alias-state-error-primary,#ad3636)}.w-status-success{color:var(--dsw-alias-state-success-primary,#24794a)}.w-status-warn{color:var(--dsw-alias-state-warning-primary,#8a5a00)}.w-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px;width:100%;max-width:580px;padding:48px 24px;margin:auto;min-height:280px;overflow-wrap:anywhere}.w-empty>svg{color:var(--w-muted)}.w-empty h2{font-size:20px}.w-empty .w-muted{font-size:14px}.w-empty .w-toolbar{justify-content:center}
.w-split{display:grid;grid-template-columns:minmax(240px,var(--w-list-width)) minmax(0,1fr);min-height:460px;flex:1;min-width:0}.w-master{min-width:0;border-inline-end:1px solid var(--w-border);overflow:auto;padding-bottom:24px}.w-detail{min-width:0;padding:26px 28px;overflow:auto;overflow-wrap:anywhere;display:flex;flex-direction:column}.w-master-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:20px 16px}.w-search{display:flex;align-items:center;gap:8px;border:1px solid var(--w-border);border-radius:8px;padding:0 10px;min-width:0;flex:1;background:var(--w-bg)}.w-search>svg{color:var(--w-muted);flex-shrink:0}.dshw .w-search>input{border:0!important;background:transparent!important;padding:8px 0!important;width:100%;outline-offset:0}.w-row{display:flex;gap:0;min-width:0;position:relative;border-bottom:1px solid var(--w-border);border-inline-start:3px solid transparent}.w-row-select{display:flex;align-items:flex-start;padding:21px 0 0 14px}.dshw .w-row-button{display:flex;flex-direction:column;align-items:stretch;gap:7px;text-align:start;width:100%;padding:18px 18px 18px 16px;border:0;background:transparent;color:inherit;min-width:0;cursor:pointer;line-height:1.5}.dshw .w-row-button:hover{background:var(--w-soft)}.w-row-head{display:flex;align-items:flex-start;gap:10px;justify-content:space-between;min-width:0}.w-row-head>strong{font-size:14px;line-height:1.5;font-weight:600;overflow-wrap:anywhere}.w-row-meta,.w-row-description{color:var(--w-muted);font-size:12px;line-height:1.6;overflow-wrap:anywhere}.w-row-description{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.w-selected{background:var(--w-selected);border-inline-start-color:var(--w-accent)}.w-back{display:none!important}.w-detail-title{margin-bottom:12px!important}.w-detail-meta{color:var(--w-muted);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.w-detail-footer{padding:24px 0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:auto;border-top:1px solid var(--w-border)}.w-detail-footer .w-muted{flex:1;min-width:160px}.w-definition{display:grid;grid-template-columns:minmax(80px,120px) minmax(0,1fr);gap:8px 16px;font-size:14px;margin:20px 0}.w-definition dt{color:var(--w-muted)}.w-definition dd{margin:0;min-width:0;overflow-wrap:anywhere}
.w-switch-label{display:inline-flex;align-items:center;gap:8px;font-size:13px;position:relative;cursor:pointer}.w-switch-label>input{position:absolute;opacity:0;inset-inline-end:0;width:36px!important;height:22px!important;margin:0;cursor:pointer}.w-switch-track{width:36px;height:22px;border-radius:12px;display:block;background:var(--w-border);border:1px solid var(--w-border);pointer-events:none;padding:2px;transition:background .15s}.w-switch-track:before{content:'';display:block;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 2px #0002;transition:transform .15s}.w-switch-label>input:checked+.w-switch-track{background:var(--w-accent);border-color:var(--w-accent)}.w-switch-label>input:checked+.w-switch-track:before{transform:translateX(14px)}.w-switch-label>input:focus-visible+.w-switch-track{outline:2px solid var(--w-accent);outline-offset:3px}.w-switch-label:has(>input:disabled){opacity:.5;cursor:not-allowed}
.w-overlay{position:fixed;inset:0;background:#0005;display:flex;justify-content:flex-end;z-index:1000;padding:12px;overflow:auto}.w-dialog{width:min(620px,100%);max-height:100%;display:flex;flex-direction:column;min-height:0;background:var(--w-bg);color:var(--w-text);border:1px solid var(--w-border);border-radius:12px;box-shadow:0 18px 70px #0003}.w-dialog-header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 24px;border-bottom:1px solid var(--w-border);flex-shrink:0}.w-dialog-header>h2{font-size:20px}.w-dialog-body{overflow:auto;padding:20px 24px;min-height:0}.w-editor-grid{display:grid;grid-template-columns:210px minmax(0,1fr) 300px;min-height:500px;flex:1}.w-editor-list{padding:20px 12px;border-inline-end:1px solid var(--w-border);min-width:0}.w-editor-canvas{background:var(--w-soft);padding:20px;min-width:0;display:flex;flex-direction:column;gap:14px}.w-editor-inspector{padding:24px;border-inline-start:1px solid var(--w-border);min-width:0;overflow:auto}.w-editor-inspector h3{margin-bottom:18px}.w-preview-empty{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:12px;aspect-ratio:16/9;min-height:180px;background:var(--w-soft);border:1px solid var(--w-border);border-radius:8px;padding:24px;color:var(--w-muted)}.w-content-pad{padding:24px 0}.w-stack{display:flex;flex-direction:column;gap:16px;min-width:0}.w-scroll-x{overflow:auto;max-width:100%}
@container dsh-workbench (max-width:1000px){.w-editor-grid{grid-template-columns:160px minmax(0,1fr)}.w-editor-inspector{grid-column:1/-1;border-inline-start:0;border-top:1px solid var(--w-border)}.w-header-actions{max-width:60%}.w-split{grid-template-columns:minmax(240px,32%) minmax(0,1fr)}}
@container dsh-workbench (max-width:760px){.w-page-header{gap:14px;flex-wrap:wrap;padding-bottom:18px}.w-heading{flex:1;min-width:170px}.dshw h1{font-size:24px}.w-header-actions{max-width:100%;justify-content:flex-start}.w-subtitle{font-size:13px}.w-tabs{gap:12px}.dshw .w-tabs>button{padding:10px 4px 12px}.w-split{display:block;min-height:360px}.w-split[data-selected=false]>.w-detail{display:none}.w-split[data-selected=true]>.w-master{display:none}.w-master{border-inline-end:0}.w-detail{padding:20px 0}.w-back{display:inline-flex!important;align-self:flex-start;margin:0 0 16px!important}.w-detail h2{font-size:22px}.w-master-toolbar{padding:16px 0}.dshw .w-row-button{padding:16px 10px}.w-detail-footer{position:static}.w-detail-footer .w-muted{flex-basis:100%}.w-editor-grid{display:flex;flex-direction:column}.w-editor-list{border-inline-end:0;border-bottom:1px solid var(--w-border);padding:16px 0}.w-editor-canvas{padding:16px 0;background:var(--w-bg)}.w-editor-inspector{padding:20px 0}.w-dialog-header,.w-dialog-body{padding:16px}.w-button{min-height:40px}.w-definition{grid-template-columns:80px minmax(0,1fr)}}
@media(max-width:700px){.w-page[data-main=true]{padding:calc(16px + var(--dsh-frame-top-clearance,0px)) 16px 0 max(16px,var(--dsh-frame-leading-clearance,0px))}.w-overlay{padding:8px}.w-dialog{width:100%}}
@media(prefers-reduced-motion:reduce){.dshw *,.dshw *:before{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
`;
  function Styles() { return h('style', null, styles); }
  return { Icon, Button, IconButton, Page, Tabs, Status, Empty, Split, Row, Search, Switch, Dialog, Styles, register, styles };
}

/* One update control per plugin. Only transport, idle guards and installation
 * coordination are shared; no global update page or update-all action exists. */
function __stardustUpdatesGuards() {
  const key = Symbol.for('stardustlc.plugin-updates.guards.v1');
  return globalThis[key] ||= { values: new Map(), listeners: new Set(), viewListeners: new Set(), clients: new Set() };
}
function __stardustUpdatesGuard(React, name, { dirty = false, busy = false, retainOnClose = false } = {}) {
  const token = React.useRef(null);
  if (!token.current) token.current = {};
  React.useLayoutEffect(() => {
    const pool = __stardustUpdatesGuards();
    if (!dirty && !busy) for (const [key, value] of pool.values) if (value.name === name && value.orphan) pool.values.delete(key);
    pool.values.set(token.current, { name, dirty: !!dirty, busy: !!busy, retainOnClose, orphan: false });
    for (const listener of pool.listeners) listener();
  }, [name, !!dirty, !!busy, retainOnClose]);
  React.useEffect(() => () => {
    const pool = __stardustUpdatesGuards(), value = pool.values.get(token.current);
    if (value?.retainOnClose && (value.dirty || value.busy)) value.orphan = true;
    else pool.values.delete(token.current);
    for (const listener of pool.listeners) listener();
  }, []);
}
function __StardustPluginUpdatesFooter({ React, name }) {
  const [, render] = React.useState(0), pool = __stardustUpdatesGuards();
  React.useEffect(() => { const fn = () => render(value => value + 1); pool.viewListeners.add(fn); return () => pool.viewListeners.delete(fn); }, []);
  const client = [...pool.clients].find(client => typeof client.Footer === 'function' && client.has(name));
  if (!client) return null;
  return React.createElement(client.Footer, { name });
}
function __stardustUpdatesFooter(React, name) {
  return React.createElement(__StardustPluginUpdatesFooter, { key: 'plugin-updates', React, name });
}
function __stardustUpdatesInlinePage(React, element, name) {
  return React.cloneElement(element, null, element.props.children, __stardustUpdatesFooter(React, name));
}
function __stardustUpdatesDetailName(subject, rows) {
  if (!subject || !['bundle', 'row'].includes(subject.kind)) return null;
  if (subject.kind === 'row' && subject.pkg?.name === '@stardustlc/dsh-suite') {
    const component = rows.find(row => row.bundledBy === subject.pkg.name && (subject.row?.moduleName === row.name || subject.row?.moduleName?.startsWith(row.name + '/')));
    if (component) return component.name;
  }
  return rows.some(row => row.name === subject.pkg?.name) ? subject.pkg.name : null;
}
function __stardustUpdatesNativeFormState(document) {
  let dirty = false, busy = false;
  for (const scope of document.querySelectorAll('[data-plugin-detail],[data-plugin-row-detail]')) for (const button of scope.querySelectorAll('button')) {
    if (!button.getClientRects().length || button.closest('.plugin-updates-footer')) continue;
    const label = (button.getAttribute('aria-label') || button.textContent || '').trim();
    if (/^(?:\u6b63\u5728\u4fdd\u5b58|\u4fdd\u5b58\u4e2d|Salvando|Saving)(?:[.…\s]|$)/i.test(label) || button.getAttribute('aria-busy') === 'true') busy = true;
    if (!button.disabled && button.getAttribute('aria-disabled') !== 'true' && /^(?:\u4fdd\u5b58(?:\u66f4\u6539|\u8bbe\u7f6e|\u914d\u7f6e)?|Salvar(?: (?:alterações|configurações))?|Save(?: changes| settings| configuration)?)(?:\s+(?:Ctrl|⌘|Enter|↵).*)?$/i.test(label)) dirty = true;
  }
  return { dirty, busy };
}
function __stardustUpdatesDisplayRows(next, known) {
  for (const row of next.rows) known.set(row.name, row);
  if (!['verifying', 'installing', 'cancelling', 'unknown', 'restore-failed'].includes(next.job?.state)) return next;
  const rows = [...next.rows];
  for (const row of known.values()) if ((row.name === next.job.name || row.bundledBy === next.job.name) && !rows.some(item => item.name === row.name)) rows.push({ ...row, updating: true });
  return { ...next, rows };
}
function __stardustUpdatesSuiteRows(next, participants) {
  // The official manager lists top-level dependencies, not Suite's transitive
  // components. Project active, build-identified clients for display only.
  // Installation and preferences still use the real Suite row from the host.
  const suiteUpdating = next.job?.name === '@stardustlc/dsh-suite' && ['verifying', 'installing', 'cancelling', 'unknown', 'restore-failed'].includes(next.job?.state);
  const suite = next.rows.find(row => row.name === '@stardustlc/dsh-suite' && (row.enabled || suiteUpdating));
  if (!suite) return next;
  const rows = [...next.rows], names = new Set(rows.map(row => row.name));
  for (const item of participants) if (item.suiteComponent && item.packageVersion && item.label && !names.has(item.name)) {
    names.add(item.name);
    rows.push({ name: item.name, version: item.packageVersion, enabled: true, sourceKind: 'suite', loadError: false, label: item.label, labelEn: item.labelEn, bundledBy: suite.name });
  }
  return { ...next, rows };
}
function __stardustUpdatesWrap(definition, participant) {
  return { ...definition, factory(require) {
    const original = definition.factory(require);
    if (!original || typeof original !== 'object') return original;
    const React = require('react');
    return { ...original, apply(ctx, ...args) {
      const result = original.apply?.call(this, ctx, ...args);
      // The optional alpha.3 slot stays dormant in older hosts; its scoped
      // injection unregisters naturally when the plugin is unloaded.
      if (participant.iconData && participant.sectionIds?.length && typeof ctx.inject === 'function') ctx.inject(['slots'], host => {
        for (const id of new Set(participant.sectionIds)) host.slots.inject('settings.section.icon', () => host.slots.register({ name: 'settings.section.icon', id }, function PluginSettingsIcon({ size = 20 }) {
          return React.createElement('img', { src: participant.iconData, alt: '', 'aria-hidden': true, width: size, height: size, style: { objectFit: 'contain', display: 'block', flexShrink: 0 } });
        }));
      });
      if (typeof ctx.inject === 'function') ctx.inject(['slots', 'locale', 'remote', 'remote.pluginManager'], host => __stardustUpdatesJoin(host, React, require, participant));
      return result;
    } };
  } };
}
function __stardustUpdatesJoin(host, React, require, participant) {
  const uiRevision = 99;
  const key = Symbol.for('stardustlc.plugin-updates.client.v1'), pools = globalThis[key] ||= new WeakMap(), root = host.root || host;
  if (typeof root.plugin !== 'function') return;
  let record = pools.get(root);
  if (!record) {
    record = { refs: new Map(), timer: null, version: participant.version, alive: true, hold: false, uiRevision, migration: Promise.resolve() };
    pools.set(root, record);
    __stardustUpdatesActivate(record, pools, root, React, require);
  } else if ((record.uiRevision || 0) < uiRevision && (record.requestedUiRevision || 0) < uiRevision) {
    // An earlier loaded participant may still own an older client revision. Keep
    // its references and draft guards, wait for any admitted install, then
    // replace that one client fiber instead of running two window heartbeats.
    const shared = record;
    const previousMigration = record.migration;
    shared.requestedUiRevision = uiRevision;
    record.upgrading = record.migration = Promise.resolve(previousMigration).then(async () => {
      while (shared.alive && shared.hold) await new Promise(resolve => setTimeout(resolve, 500));
      if (!shared.alive || !shared.refs.size) return;
      await shared.fiber?.dispose?.();
      if (!shared.refs.size) return;
      shared.alive = true; shared.uiRevision = uiRevision; pools.set(root, shared);
      __stardustUpdatesActivate(shared, pools, root, React, require);
    }).catch(() => { /* The original page remains usable if host disposal fails. */ }).finally(() => {
      if (shared.requestedUiRevision === uiRevision) { shared.requestedUiRevision = 0; shared.upgrading = null; }
    });
  }
  clearTimeout(record.timer);
  const ref = {}; record.refs.set(ref, participant);
  host.effect(() => () => {
    record.refs.delete(ref);
    const stop = () => {
      if (record.refs.size || !record.alive) return;
      if (record.hold) { record.timer = setTimeout(stop, 1000); return; }
      record.alive = false; Promise.resolve(record.fiber?.dispose?.()).catch(() => {});
    };
    if (!record.refs.size) record.timer = setTimeout(stop, 1000);
  });
}
function __stardustUpdatesActivate(shared, pools, root, React, require) {
  shared.fiber = root.plugin({ name: 'stardustlc-plugin-updates-client', inject: ['slots', 'locale', 'remote', 'remote.pluginManager'], apply(ctx) {
    const client = __stardustUpdatesClient(ctx, React, require, shared);
    ctx.effect(() => () => { shared.alive = false; client.dispose(); if (pools.get(root) === shared) pools.delete(root); });
  } });
  Promise.resolve(shared.fiber).catch(() => { shared.alive = false; if (pools.get(root) === shared) pools.delete(root); });
}
function __stardustUpdatesClient(ctx, React, require, shared) {
  const h = React.createElement, W = createWorkbenchUI(React), route = new URL('api/stardustlc/plugin-updates', document.baseURI);
  const { useState, useEffect, useRef } = React, id = crypto.randomUUID(), listeners = new Set(), pool = __stardustUpdatesGuards(), requests = new Set(), knownRows = new Map();
  let alive = true, registered = false, state = null, lastInteraction = Date.now(), inPoll = false, manualOperation = false;
  const language = () => 'pt';
  const t = (zh, en) => language() === 'en' ? en : zh;
  const REPOS = { 'dsh-blender-studio': 'dsh-blender-studio', 'dsh-calendar': 'dsh-calendar', 'dsh-cite': 'dsh-cite', 'dsh-code-security': 'dsh-code-security', 'dsh-codex-port': 'dsh-codex-port', 'deepseek-computer-use': 'deepseek-computer-use', 'dsh-dingtalk': 'dsh-dingtalk', '@stardustlc/dsh-docker': 'dsh-docker', '@stardustlc/dsh-dream': 'dsh-dream', 'dsh-email': 'dsh-email', 'dsh-ffmpeg': 'dsh-ffmpeg', 'dsh-flakefinder': 'dsh-flakefinder', 'dsh-hyperframes': 'dsh-hyperframes', 'dsh-minimal-ptc': 'dsh-minimal-ptc', 'dsh-ppt': 'dsh-ppt', 'dsh-remotion': 'dsh-remotion', '@stardustlc/dsh-review': 'dsh-review', 'dsh-rss': 'dsh-rss', 'dsh-slack': 'dsh-slack', 'dsh-sql': 'dsh-sql', '@stardustlc/dsh-suite': 'dsh-suite', 'dsh-voice': 'dsh-voice' };
  const repoUrl = pkg => Object.hasOwn(REPOS, pkg) ? 'https://github.com/STARDUSTLC666/' + REPOS[pkg] : null;
  const preferences = name => state?.preferences.packages[name] || { checkEnabled: true, autoInstall: false, autoScope: 'compatible', deferredUntil: 0, ignoredVersion: null };
  const originalRow = name => state?.rows.find(row => row.name === name);
  const rowFor = name => { const row = originalRow(name); return row?.bundledBy ? originalRow(row.bundledBy) : row; };
  const activeJob = () => ['verifying', 'installing', 'cancelling'].includes(state?.job?.state);
  function notify() { shared.hold = manualOperation || activeJob(); for (const listener of listeners) listener(); for (const listener of pool.viewListeners) listener(); }
  async function api(body = { action: 'state' }) {
    const controller = new AbortController(); requests.add(controller);
    const timeout = setTimeout(() => controller.abort(), body.action === 'check' ? 95000 : 45000);
    try {
      const response = await fetch(route, { method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: controller.signal, headers: { 'content-type': 'application/json', 'x-stardustlc-updates': '1' }, body: JSON.stringify(body) });
      let data; try { data = await response.json(); } catch { throw new Error('service-unavailable'); }
      if (!response.ok || !data.ok) throw new Error(response.status === 403 ? 'owner-required' : data.code || 'service-unavailable');
      return data.value;
    } catch (error) { if (error?.name === 'AbortError') throw new Error('service-unavailable'); throw error; }
    finally { clearTimeout(timeout); requests.delete(controller); }
  }
  function pageState(manual = manualOperation) {
    const values = [...pool.values.values()], nativeForm = __stardustUpdatesNativeFormState(document);
    const dialog = [...document.querySelectorAll('[role="dialog"],dialog[open]')].some(node => node.getClientRects().length && !(manual && (node.closest('.plugin-updates-footer') || node.querySelector('.plugin-updates-footer'))));
    return { action: 'heartbeat', id, dirty: nativeForm.dirty || values.some(value => value.dirty), busy: nativeForm.busy || values.some(value => value.busy) || dialog, idleForMs: Math.min(86400000, Math.max(0, Date.now() - lastInteraction)) };
  }
  const heartbeat = () => api(pageState());
  function interaction() { lastInteraction = Date.now(); if (registered && alive) void heartbeat().catch(() => {}); }
  const guardChanged = () => { if (registered && alive) void heartbeat().catch(() => {}); };
  for (const event of ['pointerdown', 'keydown', 'input']) document.addEventListener(event, interaction, { capture: true, passive: true });
  pool.listeners.add(guardChanged);
  const close = () => { void fetch(route, { method: 'POST', credentials: 'same-origin', keepalive: true, headers: { 'content-type': 'application/json', 'x-stardustlc-updates': '1' }, body: JSON.stringify({ action: 'client-close', id }) }).catch(() => {}); };
  window.addEventListener('pagehide', close);
  let issuedSnapshot = 0, appliedSnapshot = 0;
  async function refresh() {
    const request = ++issuedSnapshot;
    const next = await api();
    if (alive && request > appliedSnapshot) {
      appliedSnapshot = request;
      state = __stardustUpdatesDisplayRows(__stardustUpdatesSuiteRows(next, shared.refs.values()), knownRows);
      notify();
    }
    return next;
  }
  const STALE_CHECK_MS = 30 * 60 * 1000, STALE_RETRY_MS = 5 * 60 * 1000, staleChecks = new Map(), staleInFlight = new Set();
  function refreshIfStale(row) {
    if (!alive || !row || row.sourceKind !== 'registry' || row.bundledBy || !row.available || row.updating) return;
    const now = Date.now();
    if (row.checkedAt && now - row.checkedAt <= STALE_CHECK_MS) return;
    if (staleInFlight.has(row.name) || now - (staleChecks.get(row.name) ?? -Infinity) < STALE_RETRY_MS) return;
    staleChecks.set(row.name, now);
    staleInFlight.add(row.name);
    void (async () => {
      try { await api({ action: 'check', name: row.name }); await refresh(); }
      catch { /* Offline or transient errors stay silent and throttled by staleChecks. */ }
      finally { staleInFlight.delete(row.name); }
    })();
  }
  function useSnapshot() {
    const [, render] = useState(0);
    useEffect(() => { const fn = () => render(value => value + 1); listeners.add(fn); const stop = ctx.locale?.subscribe?.(fn); return () => { listeners.delete(fn); stop?.(); }; }, []);
    return state;
  }
  function message(code) {
    return ({
      'page-dirty': t('Há alterações não salvas. Salve-as ou descarte-as antes de atualizar.', 'Save or discard unsaved changes before updating.'),
      'page-busy': t('Há uma operação de página ou um diálogo em andamento. Conclua-a antes de tentar novamente.', 'Finish the active page operation or close its dialog, then retry.'),
      'page-not-ready': t('Ainda há janelas com estado não confirmado, ou um plugin antigo não oferece proteção de estado. Atualize as janelas afetadas e, se necessário, atualize o plugin antigo manualmente.', 'A window state is unknown or an older plugin lacks state protection. Refresh the affected windows and manually update legacy plugins if needed.'),
      busy: t('O DSH está executando uma tarefa ou instalação. Aguarde a conclusão.', 'DSH is running a task or installation. Wait for it to finish.'),
      'activity-unknown': t('Não foi possível confirmar se a tarefa está ociosa; a instalação foi pausada.', 'Installation paused because task activity is unknown.'),
      'restart-required': t('O serviço de atualização precisa de uma reinicialização para continuar. Reinicie o DSH manualmente quando for conveniente.', 'The updater needs a restart. Restart DSH manually when convenient.'),
      'operation-unconfirmed': t('A última instalação não foi confirmada ou a recuperação falhou. Verifique e corrija no gerenciamento nativo de plugins e reinicie o DSH manualmente.', 'The last installation is unconfirmed or recovery failed. Check and repair it in native plugin management, then restart DSH manually.'),
      'check-first': t('A verificação expirou. Verifique novamente.', 'This check expired. Check again.'),
      'release-changed': t('Uma versão mais recente (ou metadados atualizados) foi encontrada e a página foi atualizada; confirme novamente para instalar.', 'A newer release or updated metadata was found and refreshed; confirm again to install.'),
      'preferences-conflict': t('Outra janela alterou as preferências; elas foram recarregadas. Tente novamente.', 'Preferences changed in another window. They have been refreshed; retry.'),
      'preferences-unreadable': t('Não foi possível ler o arquivo de preferências; a instalação automática está desativada. Verifique stardustlc-plugin-updates.json neste profile.', 'Preferences could not be read. Automatic installation is off. Check stardustlc-plugin-updates.json in this profile.'),
      'no-update': t('A versão mudou ou está temporariamente incompatível. Verifique novamente.', 'The version changed or is incompatible. Check again.'),
      'source-not-registry': t('Instalações locais, via Git ou de outras fontes devem ser atualizadas pelo método de instalação original.', 'Update local, Git and other external sources through their original installation method.'),
      'managed-by-suite': t('Este plugin foi instalado pelo Suite e é atualizado pelo Suite.', 'This plugin was installed through Suite and is updated through Suite.'),
      'owner-required': t('Somente o proprietário do profile pode gerenciar atualizações.', 'Only the profile owner can manage updates.'),
      'version-mismatch': t('A versão carregada pelo host difere do destino. Verifique a versão e a política de origem.', 'The installed version differs from the target. Check the release and registry policy.'),
      'unexpected-package': t('O pacote ou a versão carregada pelo host difere do destino. Verifique a versão e a política de origem.', 'The installed package or version differed from the target. Check the release and registry policy.'),
      'version-unconfirmed': t('A nova versão ainda não foi confirmada. Verifique a versão instalada nos detalhes do plugin.', 'The new version could not be confirmed. Check the installed version in plugin details.'),
      'build-blocked': t('Os scripts de build aguardam aprovação. Consulte os detalhes da instalação no gerenciamento nativo de plugins.', 'Build scripts await approval. Review the install details in native plugin management.'),
      'bundle-in-use': t('O host não consegue descarregar a versão anterior a quente agora (normalmente porque outro plugin que compartilha dependências foi atualizado nesta sessão, ou porque um pacote que contém este componente também está ativo): reinicie o DSH uma vez e tente novamente, sem desativar plugins um por um.', 'The host cannot hot-unload the previous version right now (usually because another plugin sharing dependencies was updated earlier in this session, or a bundle containing this component is also active): restart DSH once and retry without disabling plugins one by one.'),
      'already-installed': t('Este pacote já está presente no profile; atualize a página ou reinicie o DSH para verificar a versão.', 'This package is already present in the profile; refresh or restart DSH to inspect its version.'),
      'incompatible-version': t('A versão de destino é incompatível com a versão do DSH em execução.', 'The target version is incompatible with the running DSH version.'),
      'stop-profile': t('Este profile não usa recarga a quente; feche o DSH e atualize pela linha de comando.', 'This profile runs without hot reload; stop DSH and update via CLI.'),
      'not-removable': t('Este pacote embutido ou protegido não pode ser substituído aqui.', 'This built-in or protected bundle cannot be replaced here.'),
      'pkg-network': t('Falha de rede ao acessar o registro npm. Tente novamente em instantes.', 'Network error reaching the package registry. Retry shortly.'),
      'pkg-timeout': t('O gerenciador de pacotes esgotou o tempo limite. Verifique a conexão e tente novamente.', 'Package manager request timed out. Check your connection and retry.'),
      'pkg-not-found': t('A versão de destino não foi encontrada no registro. Verifique novamente.', 'Target release was not found on the registry. Check again.'),
      'pkg-no-matching-version': t('Nenhuma versão publicada atende aos requisitos de compatibilidade atuais.', 'No published version matches the compatibility constraints.'),
      'pkg-integrity': t('A verificação de integridade do pacote falhou; a instalação foi abortada. Tente novamente.', 'Package integrity verification failed. Installation aborted; retry.'),
      'pkg-disk-full': t('Espaço em disco insuficiente. Libere espaço e tente novamente.', 'Disk space is full. Free disk space and retry.'),
      'pkg-permission': t('Permissão negada ao gravar no diretório deste profile. Verifique as permissões.', 'Permission denied writing to this profile directory.'),
      'pkg-pnpm-missing': t('O pnpm não está disponível para o gerenciador de pacotes do host. Verifique o ambiente ou as configurações do plugin.', 'pnpm is unavailable to the host package manager.'),
      'operation-error': t('O gerenciador de pacotes do host não concluiu a operação. Repita nos detalhes nativos do plugin para ver os logs completos.', 'Host package manager did not complete the operation. Retry from native plugin details to inspect logs.'),
    })[code] || t('A operação não pôde ser concluída. Atualize a página e tente novamente. O DSH não será reiniciado automaticamente.', 'The operation could not be completed. Refresh and retry. DSH will not restart automatically.');
  }
  function reasonOf(job) {
    if (!job) return null;
    if (job.reason) return job.reason;
    const res = job.outcome?.result;
    if (res?.pendingBuilds || res?.failureKind === 'build-blocked') return 'build-blocked';
    if (res?.failureKind && ['network', 'timeout', 'not-found', 'no-matching-version', 'integrity', 'pnpm-missing', 'disk-full', 'permission'].includes(res.failureKind)) return 'pkg-' + res.failureKind;
    return res?.error?.code || null;
  }
  // releaseOf() keeps the failing engine/peer range check as a stable code; say which
  // environment has to change instead of only reporting that the release is incompatible.
  function requirement(release) {
    return ({
      'dsh-version': t('precisa de uma versão do DSH diferente', 'it needs a different DSH version'),
      'node-version': t('precisa de uma versão do Node.js diferente', 'it needs a different Node.js version'),
      deprecated: t('o autor marcou esta versão como obsoleta', 'the author marked this release as deprecated'),
      'not-bundle': t('esta versão não é um pacote de plugin DSH carregável', 'this release is not a loadable DSH plugin bundle'),
    })[release?.reason] || t('a faixa de compatibilidade publicada não corresponde a este ambiente', 'its published compatibility range does not match this environment');
  }
  function jobLabel(job) {
    if (job.state === 'installing') {
      const phase = ({
        checking: t('O host está verificando a versão', 'Host checking release'),
        removing: t('Descarregando a versão anterior', 'Unloading the previous version'),
        applying: t('Carregando a nova versão', 'Loading the new version'),
        restoring: t('Restaurando a versão anterior', 'Restoring the previous version'),
      })[job.phase];
      if (phase) return phase;
    }
    return ({ verifying: t('Verificando a versão', 'Verifying release'), installing: t('Instalando', 'Installing'), cancelling: t('Solicitando cancelamento', 'Requesting cancellation'), complete: t('Atualizado', 'Updated'), 'restart-required': t('Instalado; reinicie manualmente', 'Installed; manual restart needed'), restored: t('A atualização falhou; versão anterior restaurada', 'Update failed; previous version restored'), 'restore-failed': t('A recuperação falhou; verifique o gerenciamento nativo de plugins', 'Recovery failed; check native plugin management'), unknown: t('Resultado não confirmado; verifique o gerenciamento nativo de plugins', 'Result unconfirmed; check native plugin management'), cancelled: t('Cancelado', 'Cancelled'), failed: t('A atualização falhou', 'Update failed') })[job.state] || job.state;
  }
  const FOOTER_CSS = '.plugin-updates-footer{box-sizing:border-box;flex-shrink:0;margin-top:16px;padding-top:14px;border-top:var(--dsh-control-border-width,0.5px) solid var(--dsw-alias-border-l2,var(--dsw-alias-border-l3,#e5e7eb));min-width:0;max-width:100%;color:var(--dsw-alias-label-primary,#202124)}'
    + '.dshw.plugin-updates-footer.is-inline{display:block!important;width:100%!important;max-width:100%!important;margin-block:auto 0!important;margin-inline:0!important;padding:6px 14px!important;border-top:var(--dsh-control-border-width,0.5px) solid var(--dsw-alias-border-l2,var(--dsw-alias-border-l3,#e5e7eb));background:var(--dsw-alias-bg-layer-1,var(--w-soft,#f7f8fa));font-size:12px;line-height:1.45}'
    + '.plugin-updates-footer .updates-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;min-block-size:28px;min-width:0}'
    + '.plugin-updates-footer .updates-bar-info,.plugin-updates-footer .updates-bar-actions,.plugin-updates-footer .updates-head-actions,.plugin-updates-footer .updates-title-row{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;min-width:0}'
    + '.plugin-updates-footer .updates-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px 12px}'
    + '.plugin-updates-footer .updates-compact-bar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px 12px}'
    + '.plugin-updates-footer .updates-compact-bar>.updates-options{margin-top:0;min-width:0}'
    + '.plugin-updates-footer .updates-compact-bar>.updates-options[open]{flex:1 1 100%}'
    + '.plugin-updates-footer h2{font-size:13.5px;line-height:1.4;margin:0;font-weight:600}'
    + '.plugin-updates-footer .updates-pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:600;line-height:1.5;background:var(--dsw-alias-bg-layer-2,var(--w-soft,#eef1f6));color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-pill.is-accent{background:color-mix(in srgb,var(--w-accent,#4f6bdb) 14%,transparent);color:var(--w-accent,#4f6bdb)}'
    + '.plugin-updates-footer .updates-pill.is-error{background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#ad3636) 14%,transparent);color:var(--dsw-alias-state-error-primary,#ad3636)}'
    + '.plugin-updates-footer .updates-mono,.plugin-updates-footer .updates-subtitle,.plugin-updates-footer .updates-version{font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;overflow-wrap:anywhere;margin:0}'
    + '.plugin-updates-footer .updates-badge{padding:1px 6px;border-radius:5px;background:var(--dsw-alias-bg-layer-2,var(--w-soft,#eef1f6));color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-meta-line,.plugin-updates-footer .updates-note{margin:3px 0 0;font-size:12px;line-height:1.55}'
    + '.plugin-updates-footer .updates-inline-msg.is-error{color:var(--dsw-alias-state-error-primary,#ad3636);font-size:12px}'
    + '.plugin-updates-footer .w-button.is-sm{min-block-size:26px;min-inline-size:26px;min-height:26px;padding:3px 9px;font-size:12px;gap:5px;border-radius:6px}'
    + '.plugin-updates-footer .updates-options{margin-top:8px}'
    + '.plugin-updates-footer .updates-options>summary{cursor:pointer;display:inline-flex;align-items:center;gap:0.55ch;min-block-size:24px;font-size:12px;line-height:1.5;font-weight:500;color:var(--dsw-alias-label-secondary,#657080);list-style:none}'
    + '.plugin-updates-footer .updates-options>summary:after{display:none}'
    + '.plugin-updates-footer .updates-options>summary::before{content:"";inline-size:6px;block-size:6px;flex-shrink:0;border-inline-end:1.5px solid currentColor;border-block-end:1.5px solid currentColor;rotate:-45deg}'
    + '.plugin-updates-footer .updates-options>summary:dir(rtl)::before{rotate:135deg}'
    + '.plugin-updates-footer .updates-options[open]>summary::before{rotate:45deg}'
    + '.plugin-updates-footer .updates-options>summary:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#6b79df);outline-offset:3px;border-radius:4px}'
    + '.plugin-updates-footer details::details-content{interpolate-size:allow-keywords;overflow:clip;contain:layout}'
    + '.plugin-updates-footer details:not([open])::details-content{block-size:0}'
    + '.plugin-updates-footer .updates-settings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px;padding:10px 0 2px}'
    + '.plugin-updates-footer>.w-section{margin:8px 0 0;padding:0;border:0}'
    + '.plugin-updates-footer .w-toolbar{margin-top:8px!important}'
    + '.plugin-updates-footer .w-switch-label{max-width:100%;gap:12px;align-items:flex-start}'
    + '.plugin-updates-footer .w-switch-track{flex-shrink:0}'
    + '.plugin-updates-footer .updates-notes{margin-top:8px;padding:10px 12px;border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:8px;background:var(--dsw-alias-bg-base,var(--w-bg,#fff))}'
    + '.plugin-updates-footer .updates-notes pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto;margin:6px 0;padding:10px;font:12px/1.65 ui-monospace,monospace}'
    + '.plugin-updates-footer .updates-notes pre code{font:inherit;background:transparent;padding:0}'
    + '.plugin-updates-footer .updates-links{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;margin-top:10px;padding-top:8px;border-top:1px dashed var(--dsw-alias-border-l3,#e5e7eb);font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#657080)}'
    + '.plugin-updates-footer .updates-links a{color:inherit;text-decoration:none;display:inline-flex;align-items:center;min-block-size:24px;gap:4px}'
    + '.plugin-updates-footer .updates-links a:hover{color:var(--dsw-alias-label-primary,#202124);text-decoration:underline}'
    + '.plugin-updates-footer .updates-links a:focus-visible{outline:2px solid var(--dsw-focus-ring-color,#6b79df);outline-offset:3px;border-radius:4px}'
    + '.plugin-updates-footer .w-overlay{z-index:1002}'
    + '.plugin-updates-footer .updates-auto-nudge{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;margin-top:6px;font-size:12px;color:var(--dsw-alias-label-secondary,#657080)}'
    + '@media(pointer:coarse){.plugin-updates-footer .w-button.is-sm{min-block-size:32px;min-height:32px;padding:5px 11px}}'
    + '@media(prefers-reduced-motion:no-preference){.plugin-updates-footer .updates-options>summary::before{transition:rotate .18s ease}.plugin-updates-footer details::details-content{transition:block-size .22s ease,content-visibility .22s ease allow-discrete}}'
    + '@media(max-width:600px){.plugin-updates-footer .updates-head{gap:8px}.plugin-updates-footer .w-toolbar{gap:6px;flex-wrap:wrap}.plugin-updates-footer .w-button{max-width:100%}}';
  function FooterFrame({ name, label, inline = false, supplement = false, head, children }) {
    return h('section', { className: 'dshw plugin-updates-footer' + (inline ? ' is-inline' : ''), 'data-plugin-update-footer': name, 'aria-label': label + (supplement ? t(' · Atualização automática e feedback', ' · Auto-update and feedback') : t(' · Versão e atualizações', ' · Version and updates')) },
      h('style', null, W.styles),
      h('style', null, FOOTER_CSS),
      head, children);
  }
  function Panel({ name, inline = false }) {
    const snapshot = useSnapshot(), [error, setError] = useState(''), [working, setWorking] = useState(false), [checking, setChecking] = useState(false), [dialog, setDialog] = useState(null), [selectedVersion, setSelectedVersion] = useState(null), [notes, setNotes] = useState(null), [notesOpen, setNotesOpen] = useState(false), [loadingNotes, setLoadingNotes] = useState(false), [dismissedJobId, setDismissedJobId] = useState(null);
    const seenActiveJob = useRef ? useRef(null) : { current: null };
    const row = rowFor(name), original = originalRow(name), target = row?.name || name, prefs = preferences(target), job = snapshot?.job?.name === target ? snapshot.job : null;
    if (job && ['verifying', 'installing', 'cancelling'].includes(job.state)) seenActiveJob.current = job.id;
    const panelStaleTarget = !!snapshot && !!row && !!original && (!inline || (row.sourceKind === 'registry' && row.available && prefs.deferredUntil <= Date.now() && prefs.ignoredVersion !== row.release?.version));
    useEffect(() => { if (panelStaleTarget && !activeJob()) refreshIfStale(row); }, [panelStaleTarget, row?.name, row?.available, row?.checkedAt]);
    async function perform(callback) { setError(''); setWorking(true); try { await callback(); await refresh(); } catch (error) { setError(error.message); await refresh().catch(() => {}); } finally { setWorking(false); } }
    async function save(changes, consent) { await api({ action: 'preferences', name: target, revision: state.preferences.revision, changes, consent }); }
    async function check() { setError(''); setChecking(true); try { staleChecks.set(target, Date.now()); await api({ action: 'check', name: target }); await refresh(); } catch (error) { setError(error.message); } finally { setChecking(false); } }
    async function runOperation(request) {
      setDialog(null); manualOperation = true; notify();
      setError(''); setWorking(true);
      try {
        try {
          await heartbeat();
          const started = await api(request);
          seenActiveJob.current = started.id;
          while (alive) {
            await new Promise(resolve => setTimeout(resolve, 800)); await heartbeat(); await refresh();
            if (state.job?.id !== started.id) throw new Error('operation-unconfirmed');
            if (!activeJob()) break;
          }
          await refresh();
        } finally { manualOperation = false; notify(); }
      } catch (err) {
        setError(err.message);
        if (request.action === 'install' && ['check-first', 'release-changed'].includes(err?.message)) {
          staleChecks.set(target, Date.now());
          await api({ action: 'check', name: target }).catch(() => {});
        }
        await refresh().catch(() => {});
      } finally { setWorking(false); }
    }
    async function showNotes() {
      if (notesOpen) { setNotesOpen(false); return; }
      setNotesOpen(true); setNotes(null); setLoadingNotes(true); setError('');
      try { setNotes(await api({ action: 'notes', name: target, version: row.release.version })); } catch (error) { setError(error.message); } finally { setLoadingNotes(false); }
    }
    if (inline && (!snapshot || !row || !original)) return null;
    if (!snapshot) return h('p', { className: 'dshw w-muted' }, t('Carregando o status de atualização…', 'Loading update status…'));
    if (!row || !original) return h(W.Status, null, t('Este plugin não está instalado no profile atual.', 'This plugin is not installed in the current profile.'));
    const title = language() === 'en' ? original.labelEn : original.label;
    const ownPage = pageState(true), unconfirmed = ['unknown', 'restore-failed'].includes(snapshot.job?.state);
    const staleWindows = (snapshot.pages.clients || []).some(client => !client.fresh);
    const pageBusy = ownPage.busy || (snapshot.pages.clients || []).some(client => client.id !== id && client.busy);
    const installLocked = working || activeJob() || unconfirmed || snapshot.updaterRestart || snapshot.preferenceError || !snapshot.activity.known
      || snapshot.activity.busy || snapshot.pages.dirty || ownPage.dirty || pageBusy || !snapshot.pages.known;
    const checkingThis = checking || snapshot.checkingNames?.includes(target);
    const managed = row.sourceKind === 'registry';
    const showUpdate = managed && row.available;
    const deferred = prefs.deferredUntil > Date.now();
    const ignored = !!row.release?.version && prefs.ignoredVersion === row.release.version;
    const actionableUpdate = showUpdate && !deferred && !ignored;
    const canConfirm = showUpdate && row.release?.version === selectedVersion && !installLocked && !row.loadError;
    const isSuite = target === '@stardustlc/dsh-suite';
    const jobResult = job?.outcome?.result;
    const jobReason = reasonOf(job);
    const jobActiveThis = !!job && ['verifying', 'installing', 'cancelling'].includes(job.state);
    const canCancel = jobActiveThis && !['applying', 'restoring'].includes(job.phase);
    const jobAttentionThis = !!job && ['restart-required', 'restored', 'restore-failed', 'unknown', 'failed'].includes(job.state) && (unconfirmed || dismissedJobId !== job.id);
    const jobJustCompleted = !!job && job.state === 'complete' && seenActiveJob.current === job.id && dismissedJobId !== job.id;
    const canSuggestAuto = !!job && job.state === 'complete' && !jobReason && job.mode !== 'automatic' && (!prefs.autoInstall || prefs.autoScope !== 'compatible') && managed && !snapshot.preferenceError && dismissedJobId !== job.id;
    const inlineJobVisible = jobActiveThis || jobAttentionThis || jobJustCompleted;
    if (inline && !actionableUpdate && !inlineJobVisible && !working && !checking && !error && !dialog && !notesOpen) return null;
    const notesSection = notesOpen && h('section', { className: 'updates-notes', 'aria-label': t('Notas da versão', 'Release notes') },
      h('strong', null, target + ' · ' + (notes?.version || row.release?.version || '')),
      loadingNotes ? h('p', { className: 'w-muted updates-note' }, t('Carregando…', 'Loading…'))
        : notes?.text ? h('pre', { tabIndex: 0, role: 'region', 'aria-label': t('Conteúdo das notas da versão', 'Release notes content') }, h('code', null, notes.text))
        : h('p', { className: 'w-muted updates-note' }, t('Nenhuma nota separada foi encontrada para esta versão.', 'No separate notes were found for this version.')),
      notes?.url && h('a', { href: notes.url, target: '_blank', rel: 'noreferrer noopener' }, t('Ver o changelog do repositório', 'View repository changelog')));
    const windowsDialog = dialog === 'windows' && h(W.Dialog, { title: t('As janelas desconectadas foram fechadas?', 'Are the disconnected windows closed?'), closeLabel: t('Fechar', 'Close'), onClose: () => setDialog(null) },
      h('div', { className: 'w-stack' }, h('p', null, t('Somente outras janelas sem resposta por mais de 45 segundos são removidas. Confirme que estão fechadas; janelas ainda em uso devem salvar e atualizar a página. A proteção das janelas atuais e das que ainda respondem permanece.', 'Only other windows silent for over 45 seconds are cleared. Confirm that they are closed; save and refresh windows still in use. Current and responsive windows remain protected.')), h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('Cancelar', 'Cancel')), h(W.Button, { onClick: () => { setDialog(null); void perform(() => api({ ...pageState(true), action: 'reconfirm-windows', confirmation: 'other-stale-windows-are-closed' })); } }, t('Estão fechadas; reconfirmar o estado', 'They are closed; reconfirm')))));
    const confirmDialog = ['automatic', 'install'].includes(dialog) && h(W.Dialog, { title: dialog === 'automatic' ? (isSuite ? t('Permitir atualizações automáticas ociosas do Suite?', 'Allow idle automatic updates for Suite?') : t('Permitir atualizações automáticas ociosas deste plugin?', 'Allow idle automatic updates for this plugin?')) : (isSuite ? t('Confirmar a atualização do pacote Suite', 'Confirm Suite bundle update') : t('Confirmar a atualização deste plugin', 'Confirm this plugin update')), closeLabel: t('Fechar', 'Close'), onClose: () => setDialog(null) },
      dialog === 'automatic' ? h('div', { className: 'w-stack' }, h('p', null, (language() === 'en' ? row.labelEn : row.label) + ' · ' + target), isSuite && h('p', null, t('Esta configuração aplica-se ao Suite inteiro (com seus 18 componentes). Outros plugins instalados separadamente não são afetados.', 'This setting applies to the whole Suite (including its 18 components). Other independently installed plugins are unaffected.')), h('p', null, t('Você está ativando explicitamente a instalação automática. Apenas versões estáveis compatíveis com o DSH e o Node atuais (incluindo versões menores e patches; saltos de versão principal ainda exigem confirmação manual) são aplicadas, e o processo é pausado por tarefas em execução, alterações não salvas, janelas desconhecidas ou uma reinicialização pendente.', 'You are explicitly enabling automatic installation for compatible stable releases (minor and patch updates matching this DSH and Node runtime; major upgrades still require manual confirmation). Running tasks, unsaved changes, unknown windows or a pending restart pause it.')), h('p', null, t('Recarrega a quente e no local quando possível e nunca reinicia o DSH automaticamente. Outros plugins permanecem inalterados; desative quando quiser.', 'Hot-reloads in place when supported and never restarts DSH automatically. Other plugins remain unchanged; turn it off anytime.')), h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('Manter desativado', 'Keep off')), h(W.Button, { variant: 'primary', onClick: () => { setDialog(null); void perform(() => save({ checkEnabled: true, autoInstall: true, autoScope: 'compatible' }, 'enable-idle-compatible-updates')); } }, t('Permitir atualizações automáticas ociosas', 'Allow idle automatic updates')))) :
      h('div', { className: 'w-stack' },
        isSuite && h('p', null, t('Esta ação aplica-se ao Suite inteiro, incluindo seus 18 componentes. Outros plugins instalados separadamente não são afetados.', 'This action applies to the whole Suite, including its 18 components. Other independently installed plugins are unaffected.')),
        h('p', { className: 'updates-version' }, target + ' · ' + row.version + ' → ' + selectedVersion),
        h('p', null, selectedVersion === row.release?.version ? t('O Harness atualiza a quente e recarrega no local. Se for necessário reiniciar manualmente, o resultado do host aparece na área de atualizações; o estado desativado é preservado.', 'Harness hot-updates and reloads in place. If a manual restart is needed, it appears in the update result; disabled status is preserved.') : (showUpdate && row.release?.version ? message('release-changed') : message('check-first'))),
        h('div', { className: 'w-toolbar' }, h(W.Button, { onClick: () => setDialog(null) }, t('Cancelar', 'Cancel')),
          showUpdate && row.release?.version && row.release.version !== selectedVersion
            ? h(W.Button, { variant: 'primary', disabled: installLocked || row.loadError, onClick: () => { setError(''); setSelectedVersion(row.release.version); } }, t('Atualizar para v', 'Use v') + row.release.version)
            : h(W.Button, { variant: 'primary', disabled: !canConfirm, onClick: () => runOperation({ action: 'install', name: target, version: selectedVersion, confirmation: 'update-installed-plugin' }) }, t('Instalar esta versão', 'Install this version')))));
    const checkButton = variant => h(W.Button, { variant, className: 'is-sm', icon: 'refresh', disabled: checkingThis || !managed, onClick: check }, checkingThis ? t('Verificando…', 'Checking…') : isSuite ? t('Verificar atualizações do Suite', 'Check Suite updates') : t('Verificar atualizações', 'Check for updates'));
    const recheckButton = variant => h(W.Button, { variant, className: 'is-sm', icon: 'refresh', disabled: checkingThis || !managed, onClick: check }, checkingThis ? t('Verificando…', 'Checking…') : t('Verificar novamente', 'Check again'));
    const primary = showUpdate
      ? h(W.Button, { variant: 'primary', className: 'is-sm', icon: 'download', disabled: installLocked || row.loadError, onClick: () => { setError(''); if (job && !jobActiveThis && !unconfirmed) setDismissedJobId(job.id); setSelectedVersion(row.release.version); setDialog('install'); } }, (isSuite ? t('Atualizar o Suite para v', 'Update Suite to v') : t('Atualizar para v', 'Update to v')) + row.release.version)
      : managed ? checkButton() : null;
    if (inline) {
      const lockHint = unconfirmed ? message('operation-unconfirmed')
        : snapshot.updaterRestart ? message('restart-required')
        : snapshot.preferenceError ? message('preferences-unreadable')
        : (snapshot.pages.dirty || ownPage.dirty) ? t('Salve as alterações antes de atualizar', 'Save changes before updating')
        : (snapshot.activity.busy || pageBusy) ? t('Conclua a tarefa ou o diálogo ativo para atualizar', 'Finish active task or dialog to update')
        : (!snapshot.activity.known || !snapshot.pages.known) ? t('Aguardando confirmação do estado das janelas', 'Waiting for window confirmation')
        : '';
      return h(FooterFrame, { name, label: title, inline: true, head: h('div', { className: 'updates-bar' },
        h('div', { className: 'updates-bar-info' },
          inlineJobVisible
            ? h(React.Fragment, null,
              h('span', { className: 'updates-pill' + (jobActiveThis ? ' is-accent' : ['failed', 'restore-failed', 'unknown', 'restored'].includes(job.state) ? ' is-error' : '') }, jobLabel(job)),
              job.to && h('span', { className: 'updates-mono' }, (isSuite ? 'dsh-suite ' : '') + job.from + ' → ' + job.to),
              jobReason && h('span', { className: 'updates-inline-msg is-error' }, message(jobReason)))
            : actionableUpdate ? h(React.Fragment, null,
              h('span', { className: 'updates-pill is-accent' }, isSuite ? t('Nova versão do Suite', 'Suite update') : t('Atualização disponível', 'Update available')),
              h('span', { className: 'updates-mono' }, (isSuite ? 'dsh-suite ' : '') + 'v' + row.version + ' → v' + row.release.version),
              lockHint && h('span', { className: 'w-muted' }, '· ' + lockHint)) : null,
          error && h('span', { className: 'updates-inline-msg is-error', role: 'alert' }, message(error))),
        h('div', { className: 'updates-bar-actions' },
          staleWindows && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDialog('windows') }, t('Confirmar janelas fechadas', 'Confirm closed windows')),
          canCancel && h(W.Button, { className: 'is-sm', disabled: job?.state === 'cancelling', onClick: () => perform(() => api({ action: 'cancel', id: job.id })) }, t('Cancelar atualização', 'Cancel update')),
          !jobActiveThis && error === 'check-first' && managed && recheckButton(actionableUpdate ? 'ghost' : 'primary'),
          !jobActiveThis && actionableUpdate && row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('Notas da versão', 'Release notes')),
          !jobActiveThis && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('Lembrar amanhã', 'Remind me tomorrow')),
          !jobActiveThis && actionableUpdate && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('Ignorar esta versão', 'Ignore')),
          !jobActiveThis && actionableUpdate && primary,
          !jobActiveThis && !actionableUpdate && canSuggestAuto && h(W.Button, { variant: 'primary', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('Ativar atualizações automáticas ociosas', 'Enable idle auto-updates')),
          !jobActiveThis && !actionableUpdate && !unconfirmed && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => { setError(''); setNotesOpen(false); if (job) setDismissedJobId(job.id); } }, t('Fechar', 'Dismiss')))) },
        notesSection, windowsDialog, confirmDialog);
    }
    function progress() {
      if (!job || (!jobActiveThis && !unconfirmed && dismissedJobId === job.id)) return null;
      if (job.state === 'complete' && !jobReason) {
        return job.to ? h('div', null,
          h('p', { className: 'w-muted updates-note' }, '✓ ' + jobLabel(job) + ' · ' + job.from + ' → ' + job.to + (job.mode === 'automatic' ? t(' · Atualização automática', ' · Automatic update') : '')),
          canSuggestAuto && h('div', { className: 'updates-auto-nudge' },
            h('span', null, t('Deseja instalar automaticamente atualizações compatíveis futuras quando ocioso?', 'Auto-install future compatible updates while idle?')),
            h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('Ativar atualizações automáticas ociosas', 'Enable idle auto-updates')),
            h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDismissedJobId(job.id) }, t('Fechar', 'Dismiss')))) : null;
      }
      return h('section', { className: 'w-section', role: 'status', 'aria-label': t('Progresso da atualização', 'Update progress') },
        h('h3', null, jobLabel(job)),
        job.to && h('p', { className: 'w-muted' }, job.from + ' → ' + job.to + (job.mode === 'automatic' ? t(' · Atualização automática', ' · Automatic update') : '')),
        job.state === 'restart-required' && jobResult?.restartReason === 'package-moved' && h('p', { className: 'w-muted updates-note' }, t('Nova versão pronta; como vários plugins independentes compartilham dependências, reinicie o DSH uma vez antes de atualizar outros plugins.', 'Installed; because standalone plugins share dependencies, restart DSH once before updating additional plugins.')),
        jobReason && h(W.Status, { tone: 'error' }, message(jobReason)),
        h('div', { className: 'updates-bar-actions', style: { marginTop: '6px' } },
          canCancel && h(W.Button, { className: 'is-sm', disabled: job.state === 'cancelling', onClick: () => perform(() => api({ action: 'cancel', id: job.id })) }, t('Cancelar atualização', 'Cancel update')),
          !jobActiveThis && !unconfirmed && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: () => setDismissedJobId(job.id) }, t('Dispensar', 'Dismiss'))));
    }
    function windowControls() {
      if (!staleWindows) return null;
      return h(W.Status, null, h('p', null, t('Uma janela desconectada pode conter alterações não salvas. Salve e atualize as janelas ainda em uso; se estiverem fechadas, confirme manualmente.', 'A disconnected window may contain unsaved changes. Save and refresh windows still in use. If they are closed, you can confirm that manually.')), h(W.Button, { className: 'is-sm', onClick: () => setDialog('windows') }, t('Reconfirmar janelas fechadas', 'Confirm closed windows')));
    }
    const incompatibleText = row.release && !row.release.compatible ? t('A versão mais recente é incompatível com este ambiente: ', 'Latest release is incompatible with this environment: ') + requirement(row.release) + (row.release.required ? ' (' + row.release.required + ')' : '') : '';
    const optionsSection = h('details', { className: 'updates-options' },
      h('summary', null, !original.bundledBy ? t('Atualização automática e lembretes', 'Auto-update & reminders') : t('Opções de atualização', 'Update options'), ' · ', prefs.checkEnabled ? t('Verificações: ativadas', 'Checks: on') : t('Verificações: desativadas', 'Checks: off'), ' · ', prefs.autoInstall ? (prefs.autoScope === 'compatible' ? t('Atualização automática ociosa: compatível', 'Idle auto-update: compatible') : t('Atualização automática ociosa: somente patches', 'Idle auto-update: patches')) : t('Atualização automática ociosa: desativada', 'Idle auto-update: off')),
      h('section', { className: 'updates-settings', 'aria-label': t('Preferências de atualização deste plugin', 'Update preferences for this plugin') },
        h('div', null, h(W.Switch, { label: isSuite ? t('Verificar automaticamente as atualizações do Suite', 'Automatically check Suite updates') : t('Verificar automaticamente as atualizações deste plugin', 'Automatically check this plugin'), checked: prefs.checkEnabled, disabled: working || !!snapshot.preferenceError || !managed, onChange: event => perform(() => save({ checkEnabled: event.target.checked })) }), h('p', { className: 'w-muted updates-note' }, t('Ativado por padrão, no máximo a cada 6 horas. Afeta apenas este pacote; a verificação manual continua disponível.', 'On by default, at most every 6 hours. This affects only this bundle; manual checks remain available.'))),
        h('div', null, h(W.Switch, { label: isSuite ? t('Instalar automaticamente atualizações compatíveis do Suite quando ocioso', 'Auto-install compatible Suite updates while idle') : t('Instalar automaticamente atualizações compatíveis quando ocioso', 'Auto-install compatible updates while idle'), checked: prefs.autoInstall, disabled: working || !!snapshot.preferenceError || !managed, onChange: event => event.target.checked ? (setError(''), setDialog('automatic')) : perform(() => save({ autoInstall: false })) }), h('p', { className: 'w-muted updates-note' }, t('Desativado por padrão. Quando ativado explicitamente, aplica a quente versões estáveis compatíveis (versões menores e patches, sem saltos de versão principal) apenas quando ocioso e sem alterações não salvas. As configurações dos outros plugins não mudam.', 'Off by default. Explicitly enable compatible stable updates (minor and patch, excluding major) while idle with no unsaved changes. Other plugins’ settings stay unchanged.')), prefs.autoInstall && prefs.autoScope !== 'compatible' && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => { setError(''); setDialog('automatic'); } }, t('Incluir versões menores compatíveis', 'Include compatible minor updates')))));
    const errorStatus = error && h(W.Status, { tone: 'error' }, error === 'check-first' && managed ? h('div', { className: 'updates-bar-actions' }, h('span', null, message(error)), recheckButton('ghost')) : message(error));
    const linksNav = (() => {
      const ownRepo = repoUrl(original.name), suiteRepo = repoUrl('@stardustlc/dsh-suite'), starRepo = isSuite ? suiteRepo : ownRepo;
      if (!ownRepo && !starRepo) return null;
      return h('nav', { className: 'updates-links', 'aria-label': t('Repositório e feedback', 'Repository and feedback') },
        starRepo && h('a', { href: starRepo, target: '_blank', rel: 'noreferrer noopener' }, isSuite ? t('★ Gostou? Deixe uma estrela no dsh-suite no GitHub', '★ Useful? Star dsh-suite on GitHub') : t('★ Gostou? Deixe uma estrela no GitHub', '★ Useful? Star on GitHub')),
        ownRepo && h('a', { href: ownRepo + '/issues', target: '_blank', rel: 'noreferrer noopener' }, t('Sugestões / problemas', 'Feedback & issues')),
        isSuite && original.name !== '@stardustlc/dsh-suite' && ownRepo && h('a', { href: ownRepo, target: '_blank', rel: 'noreferrer noopener' }, t('Repositório do componente', 'Component repo')),
        !isSuite && suiteRepo && h('a', { href: suiteRepo, target: '_blank', rel: 'noreferrer noopener' }, t('Conheça o dsh-suite (pacote 18 em 1)', 'Explore dsh-suite (18-in-1 bundle)')));
    })();
    if (!original.bundledBy) {
      // Native bundle detail pages in DSH already render their own Version & Source sections
      // ("Verificar novamente", version list & "Atualizar" button). Keep only non-duplicative auto-update preferences,
      // inline changelog notes, compatibility/error diagnostics, and GitHub feedback links here.
      return h(FooterFrame, { name, label: title, supplement: true, head: h('div', { className: 'updates-compact-bar' },
        optionsSection,
        (row.release || (showUpdate && (!deferred || !ignored))) && h('div', { className: 'updates-head-actions' },
          row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('Notas da versão', 'Release notes')),
          showUpdate && !deferred && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('Adiar por 24h', 'Snooze 24h')),
          showUpdate && !ignored && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('Silenciar lembrete', 'Mute reminder')))) },
        notesSection,
        incompatibleText && h(W.Status, null, incompatibleText),
        errorStatus, snapshot.preferenceError && h(W.Status, { tone: 'error' }, message('preferences-unreadable')),
        snapshot.pendingRestart && h(W.Status, null, snapshot.updaterRestart ? message('restart-required') : t('Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas. Reinicie o DSH uma vez antes de atualizar outros plugins que compartilham dependências.', 'An update awaits a manual restart; idle auto-updates are paused. Restart DSH once before updating other plugins that share dependencies.')),
        prefs.autoInstall && snapshot.autoReady === false && h(W.Status, null, message('page-not-ready')),
        (prefs.autoInstall || jobActiveThis) && windowControls(),
        jobActiveThis && (snapshot.pages.dirty || ownPage.dirty) && h(W.Status, null, message('page-dirty')),
        jobActiveThis && (snapshot.activity.busy || pageBusy) && h(W.Status, null, message(snapshot.activity.busy ? 'busy' : 'page-busy')),
        deferred && h('p', { className: 'w-muted updates-note' }, t('Os avisos de atualização deste plugin no workbench foram adiados por 24 horas.', 'Workbench update notices for this plugin are snoozed for 24 hours.')),
        unconfirmed && h(W.Status, { tone: 'error' }, message('operation-unconfirmed')),
        progress(),
        linksNav,
        windowsDialog, confirmDialog
      );
    }
    const status = !managed ? t('Fonte local / externa; mantenha o método de instalação original', 'Local / external source; keep original install method') : row.loadError ? t('Erro ao carregar; verifique o gerenciamento nativo de plugins', 'Loading error; check native plugin management') : row.error ? t('Falha na verificação; tente novamente', 'Check failed; retry available') : incompatibleText || (row.available ? (ignored ? t('Lembrete ignorado; atualização manual disponível', 'Reminder ignored; manual update available') : t('Atualização compatível disponível', 'Compatible update available')) : row.checkedAt ? t('Já está na versão estável mais recente', 'Latest stable version') : t('Ainda não verificado', 'Not checked yet'));
    return h(FooterFrame, { name, label: title, head: h('div', { className: 'updates-head' },
      h('div', null,
        h('div', { className: 'updates-title-row' }, h('h2', null, t('Gerenciado pelo pacote Suite', 'Managed via Suite bundle')), h('span', { className: 'updates-mono updates-badge' }, original.name + ' · v' + original.version)),
        h('p', { className: 'w-muted updates-meta-line' }, status, row.checkedAt ? ' · ' + t('Última verificação: ', 'Last checked: ') + new Date(row.checkedAt).toLocaleString(language() === 'en' ? 'en-US' : 'pt-BR') : ''),
        h('p', { className: 'updates-version updates-note' }, target + ' · v' + row.version, row.release?.version && row.release.version !== row.version ? ' → v' + row.release.version : '')),
      h('div', { className: 'updates-head-actions' },
        showUpdate && checkButton('ghost'),
        row.release && h(W.Button, { variant: 'ghost', className: 'is-sm', onClick: showNotes, 'aria-expanded': notesOpen }, t('Notas da versão', 'Release notes')),
        showUpdate && !deferred && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'later', name: target, revision: state.preferences.revision })) }, t('Lembrar amanhã', 'Remind me tomorrow')),
        showUpdate && !ignored && h(W.Button, { variant: 'ghost', className: 'is-sm', disabled: working, onClick: () => perform(() => api({ action: 'ignore', name: target, revision: state.preferences.revision, version: row.release.version })) }, t('Ignorar este lembrete', 'Ignore this reminder')),
        primary)) },
      notesSection,
      optionsSection,
      errorStatus, snapshot.preferenceError && h(W.Status, { tone: 'error' }, message('preferences-unreadable')),
      snapshot.pendingRestart && h(W.Status, null, snapshot.updaterRestart ? message('restart-required') : t('Há uma atualização aguardando reinicialização manual; as atualizações automáticas ociosas estão pausadas.', 'An update awaits a manual restart; idle auto-updates are paused.')),
      prefs.autoInstall && snapshot.autoReady === false && h(W.Status, null, message('page-not-ready')),
      windowControls(),
      (showUpdate || jobActiveThis) && (snapshot.pages.dirty || ownPage.dirty) && h(W.Status, null, message('page-dirty')),
      (showUpdate || jobActiveThis) && (snapshot.activity.busy || pageBusy) && h(W.Status, null, message(snapshot.activity.busy ? 'busy' : 'page-busy')),
      deferred && h(W.Status, null, t('Os lembretes e a instalação automática do Suite foram adiados por 24 horas. A atualização manual continua disponível.', 'Suite reminders and automatic installation are deferred for 24 hours. Manual updates remain available.')),
      unconfirmed && h(W.Status, { tone: 'error' }, message('operation-unconfirmed')),
      progress(),
      linksNav,
      windowsDialog, confirmDialog
    );
  }
  function InlineFooter({ name }) { return h(Panel, { name, inline: true }); }
  function NativeFooter({ subject }) {
    const snapshot = useSnapshot(), name = __stardustUpdatesDetailName(subject, snapshot?.rows || []);
    return name ? h(Panel, { name, inline: false }) : null;
  }
  function register() {
    if (!alive) return;
    if (!registered) {
      registered = true; pool.clients.add(client);
      ctx.slots.inject('plugins.detail.section', () => ctx.slots.register({ name: 'plugins.detail.section', id: 'stardustlc.plugin-update-footer', order: 1000 }, NativeFooter));
      notify();
    }
  }
  async function poll() {
    if (inPoll || !alive || !shared.refs.size) return;
    inPoll = true;
    try { await refresh(); register(); await heartbeat(); }
    catch { /* Owner-only controls stay absent for guests and unsupported hosts. */ }
    finally { inPoll = false; }
  }
  const timer = setInterval(() => { void poll(); }, 15000), first = setTimeout(() => { void poll(); }, 100);
  const client = { t, Footer: InlineFooter, NativeFooter, Button: W.Button, open(name) { const footer = [...document.querySelectorAll('[data-plugin-update-footer]')].find(node => node.getAttribute('data-plugin-update-footer') === name); if (!footer) return false; footer.scrollIntoView({ block: 'end', behavior: 'smooth' }); return true; }, has: name => registered && !!originalRow(name), row: rowFor, dispose() {
    close(); alive = false; clearTimeout(first); clearInterval(timer); pool.clients.delete(client);
    pool.listeners.delete(guardChanged); listeners.clear();
    for (const event of ['pointerdown', 'keydown', 'input']) document.removeEventListener(event, interaction, true);
    window.removeEventListener('pagehide', close);
    for (const controller of requests) controller.abort();
    for (const listener of pool.viewListeners) listener();
  } };
  return client;
}

/* STARDUSTLC_UPDATE_CLIENT_BODY_START */
window.__ModuleLoader__.load(__stardustUpdatesWrap({id:"@stardustlc/dsh-docker",factory:require=>({apply(){}})},{"name":"@stardustlc/dsh-docker","version":"0.1.0","hasWorkbench":false,"packageVersion":"0.5.25","label":"Docker","labelEn":"Docker","suiteComponent":true,"sectionIds":[],"iconData":"data:image/webp;base64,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"}));

/* STARDUSTLC_UPDATE_CLIENT_BODY_END */
})();
