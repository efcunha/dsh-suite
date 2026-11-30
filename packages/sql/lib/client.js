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
    if (!button.disabled && button.getAttribute('aria-disabled') !== 'true' && /^(?:\u4fdd\u5b58(?:\u66f4\u6539|\u8bbe\u7f6e|\u914d\u7f6e)?|Salvar(?: (?:alterações|configurações|conexão|proteções))?|Save(?: changes| settings| configuration)?)(?:\s+(?:Ctrl|⌘|Enter|↵).*)?$/i.test(label)) dirty = true;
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
// Generated from templates/client.js. Edit the source template.
// Editable browser settings UI for dsh-sql.
// Build with: node scripts/build-client.mjs && node scripts/build-updates.mjs
window.__ModuleLoader__.load(__stardustUpdatesWrap({
  id: 'dsh-sql',
  factory: require => {
    const React = require('react');
    const { useState, useEffect, useRef } = React;
    const h = React.createElement;

    const PRIMARY_ROUTE = 'api/dsh-sql/settings';
    const FALLBACK_ROUTE = '_dsh/dsh-sql/settings';
    const STYLE_ID = 'dsh-sql-settings-style';
    const BUILTIN_REDACT_PATTERNS = [
      'password', 'passwd', 'pwd', 'secret', 'token', 'api_key',
      'apikey', 'access_key', 'private_key', 'credential', 'auth_key', 'session_key',
    ];
    const SSL_MODES = ['disable', 'allow', 'prefer', 'require', 'verify-ca', 'verify-full'];

    let activeRoute = PRIMARY_ROUTE;
    let currentLang = 'pt';
    const langListeners = new Set();

    const STRINGS = {
      navTitle: ['Banco de dados', 'SQL Databases'],
      tabTitle: ['Banco de dados', 'SQL'],
      pageTitle: ['Banco de dados', 'SQL Databases'],
      pageSubtitle: [
        'Gerencie conexões SQLite / MySQL / PostgreSQL, teste a conectividade com um clique e configure proteções de somente leitura e mascaramento. As alterações entram em vigor imediatamente após salvar.',
        'Manage SQLite, MySQL, and PostgreSQL connections, test connectivity, and configure safety guardrails live.',
      ],
      bundleSummary: [
        'Gerencie conexões SQLite / MySQL / PostgreSQL, testes de conectividade e proteções de somente leitura/mascaramento',
        'Manage SQLite, MySQL, and PostgreSQL connections, connectivity tests, and safety guardrails',
      ],
      refresh: ['Atualizar', 'Refresh'],
      refreshing: ['Atualizando…', 'Refreshing…'],
      addConnection: ['Adicionar conexão', 'Add connection'],
      loading: ['Carregando as configurações do banco de dados…', 'Loading database settings…'],
      retry: ['Recarregar', 'Retry'],
      dismiss: ['Fechar', 'Dismiss'],
      readonlyBanner: [
        'As configurações estão em somente leitura no momento e não podem ser salvas nesta página. Você ainda pode inspecionar as conexões e testar a conectividade.',
        'Settings are currently read-only. You can still inspect connections and test connectivity.',
      ],
      memoryBanner: [
        'Usando o banco temporário :memory: integrado. Clique em "Adicionar conexão" abaixo para configurar seu próprio banco SQLite, MySQL ou PostgreSQL.',
        'Currently using the built-in :memory: temporary database. Click "Add connection" below to configure your own SQLite, MySQL, or PostgreSQL database.',
      ],
      connectionsHeading: ['Conexões de banco de dados', 'Database Connections'],
      connectionsCount: ['conexões', 'connections'],
      connectionCountOne: ['1 conexão', '1 connection'],
      emptyTitle: ['Nenhum banco de dados externo configurado', 'No external databases configured'],
      emptyHint: [
        'Clique em "Adicionar conexão" para configurar um arquivo SQLite local ou conectar-se a um banco MySQL / PostgreSQL (URIs de conexão são aceitas).',
        'Click "Add connection" to add a local SQLite file or connect to MySQL / PostgreSQL (connection URIs supported).',
      ],
      badgeReadOnly: ['Somente leitura', 'Read-only'],
      badgeSsl: ['SSL', 'SSL'],
      badgePwdSaved: ['Senha salva', 'Password saved'],
      badgePwdEnv: ['Senha via variável de ambiente', 'Env password'],
      badgeMemory: ['Banco temporário :memory:', 'Temporary :memory:'],
      btnTest: ['Testar conexão', 'Test'],
      btnTesting: ['Testando…', 'Testing…'],
      btnEdit: ['Editar', 'Edit'],
      btnDelete: ['Excluir', 'Delete'],
      btnConfirmDelete: ['Confirmar exclusão', 'Confirm delete'],
      btnCancel: ['Cancelar', 'Cancel'],
      deletePrompt: ['Remover conexão', 'Remove connection'],
      testOk: ['Conectado', 'Connected'],
      testFailed: ['Falha na conexão', 'Connection failed'],
      tablesUnit: ['tabelas', 'tables'],
      tableUnitOne: ['1 tabela', '1 table'],

      // Add / Edit form
      formAddTitle: ['Adicionar conexão de banco de dados', 'Add database connection'],
      formEditTitle: ['Editar conexão', 'Edit connection'],
      fieldName: ['Nome da conexão', 'Connection name'],
      fieldNamePlaceholder: ['ex.: local, prod, analytics', 'e.g. local, prod, analytics'],
      fieldEngine: ['Motor do banco de dados', 'Engine'],
      fieldUrl: ['URI de conexão (opcional)', 'Connection URI (optional)'],
      fieldUrlPlaceholderSqlite: ['sqlite:///E:/data/app.db (ou informe apenas o caminho de arquivo abaixo)', 'sqlite:///path/to/app.db (or use File path below)'],
      fieldUrlPlaceholderMysql: ['mysql://user:pass@127.0.0.1:3306/app?sslmode=require', 'mysql://user:pass@127.0.0.1:3306/app?sslmode=require'],
      fieldUrlPlaceholderPg: ['postgres://user:pass@db.example.com:5432/app?sslmode=verify-full', 'postgres://user:pass@db.example.com:5432/app?sslmode=verify-full'],
      fieldUrlHint: [
        'É possível colar a URI completa de um banco na nuvem (com suporte a ?sslmode=). Quando os campos individuais abaixo também forem preenchidos, eles têm precedência sobre as partes da URI.',
        'Paste a full connection URI (supports ?sslmode=). Explicit fields below take precedence over URI parts.',
      ],
      fieldFile: ['Caminho do arquivo SQLite', 'SQLite file path'],
      fieldFilePlaceholder: ['E:\\data\\app.db ou :memory:', '/path/to/app.db or :memory:'],
      fieldHost: ['Endereço do host (Host)', 'Host'],
      fieldHostPlaceholder: ['127.0.0.1 ou db.example.com', '127.0.0.1 or db.example.com'],
      fieldPort: ['Porta (Port)', 'Port'],
      fieldDatabase: ['Nome do banco de dados (Database)', 'Database'],
      fieldDatabasePlaceholder: ['app', 'app'],
      fieldUser: ['Usuário (User)', 'Username'],
      fieldUserPlaceholder: ['readonly_user', 'readonly_user'],
      fieldPassword: ['Senha (Password)', 'Password'],
      pwdPlaceholderKeep: ['Deixe em branco para manter a senha salva', 'Leave blank to keep saved password'],
      pwdPlaceholderEnv: ['Fornecida por variável de ambiente (preencha para substituir)', 'Provided by env var (enter to override)'],
      pwdPlaceholderNew: ['Opcional (recomendado usar variável de ambiente)', 'Optional (env var recommended)'],
      clearPasswordLabel: ['Limpar senha salva', 'Clear saved password'],
      pwdEnvHintPrefix: ['Ou defina a variável de ambiente', 'Or set environment variable'],
      pwdEnvHintSuffix: [' em vez de guardar a senha na configuração.', ' instead of storing it in config.'],
      fieldSsl: ['Modo TLS / SSL', 'TLS / SSL mode'],
      sslDefault: ['Padrão / desativado', 'Default / Off'],
      sslDisable: ['disable (sem TLS)', 'disable (no TLS)'],
      sslAllow: ['allow (preferir sem TLS)', 'allow (prefer non-TLS)'],
      sslPrefer: ['prefer (TLS quando disponível)', 'prefer (TLS if available)'],
      sslRequire: ['require (TLS obrigatório)', 'require (TLS required)'],
      sslVerifyCa: ['verify-ca (validar certificado CA)', 'verify-ca (verify CA cert)'],
      sslVerifyFull: ['verify-full (validar CA e host)', 'verify-full (verify CA & host)'],
      sslTrue: ['Habilitado (true)', 'Enabled (true)'],
      sslCustom: ['Objeto TLS personalizado (CA / rejectUnauthorized)', 'Custom TLS object (CA / rejectUnauthorized)'],
      sslRejectUnauthorized: ['Validar o certificado do servidor (rejectUnauthorized)', 'Verify server certificate (rejectUnauthorized)'],
      sslCaLabel: ['Caminho do certificado CA ou conteúdo PEM (opcional)', 'CA certificate path or PEM text (optional)'],
      sslCaPlaceholder: ['/path/to/ca.pem ou -----BEGIN CERTIFICATE-----', '/path/to/ca.pem or -----BEGIN CERTIFICATE-----'],
      fieldConnReadOnly: ['Conexão somente leitura (desativa o sql_exec nesta conexão)', 'Read-only connection (disable sql_exec on this connection)'],
      btnTestDraft: ['Testar rascunho', 'Test draft'],
      btnSaveConn: ['Salvar conexão', 'Save connection'],
      btnSaving: ['Salvando…', 'Saving…'],

      // Guardrails
      guardrailsHeading: ['Proteções de segurança', 'Safety Guardrails'],
      guardrailsSubtitle: [
        'Controle o bloqueio global de somente leitura, a aprovação de escritas, os limites de linhas e de tempo limite das consultas e o mascaramento de colunas sensíveis; as alterações entram em vigor imediatamente após salvar.',
        'Control global read-only lock, write approval, row and timeout limits, and sensitive column masking live.',
      ],
      grReadOnly: ['Modo somente leitura global', 'Global read-only mode'],
      grReadOnlyDesc: [
        'Quando ativado, desativa as operações de escrita via sql_exec em todas as conexões (ideal para cenários de análise somente leitura).',
        'Disable sql_exec write operations across every connection.',
      ],
      grWriteApproval: ['Aprovação de operações de escrita', 'Write approval gate'],
      grWriteApprovalDesc: [
        'Exige aprovação interativa com alertas de risco antes de escritas ou DDL (DROP / TRUNCATE / UPDATE ou DELETE sem WHERE).',
        'Require interactive approval with risk warnings before writes or DDL.',
      ],
      grWriteApprovalWarn: [
        'As escritas podem ser executadas sem aprovação no momento. Confirme que isso só é usado em um ambiente de teste controlado.',
        'Writes can run without approval while both global read-only and write approval are off.',
      ],
      grMaxRows: ['Máximo de linhas por consulta', 'Max rows per query'],
      grMaxRowsHint: ['Intervalo 1–10000 (padrão 1000)', 'Range 1–10000 (default 1000)'],
      grQueryTimeout: ['Tempo limite da consulta (ms)', 'Query timeout (ms)'],
      grQueryTimeoutHint: ['Intervalo 5000–600000 (padrão 60000)', 'Range 5000–600000 (default 60000)'],
      grExecTimeout: ['Tempo limite de escrita (ms)', 'Write timeout (ms)'],
      grExecTimeoutHint: ['Intervalo 5000–600000 (padrão 120000)', 'Range 5000–600000 (default 120000)'],
      grRedactMode: ['Mascaramento de colunas sensíveis (redactColumns)', 'Sensitive column redaction'],
      grRedactOff: ['Desativado', 'Off'],
      grRedactBuiltin: ['Ativar as 12 regras internas de colunas sensíveis', 'Enable built-in 12 sensitive column rules'],
      grRedactCustom: ['Nomes de coluna personalizados ou /regex/', 'Custom column substrings or /regex/'],
      grRedactBuiltinHint: [
        'Substrings de coluna internas: ',
        'Built-in column substrings: ',
      ],
      grRedactCustomLabel: ['Padrões de mascaramento (um por linha)', 'Redaction patterns (one per line)'],
      grRedactCustomPlaceholder: ['phone\nid_card\n/^secret_/i', 'phone\nssn\n/^secret_/i'],
      grRedactCustomHint: [
        'Texto simples corresponde a nomes de coluna como substring, sem diferenciar maiúsculas de minúsculas; /pattern/ ou /pattern/iu usa regex. As células correspondentes são exibidas como [REDACTED].',
        'Plain text matches column names case-insensitively; /pattern/ or /pattern/iu uses RegExp. Matched non-null cells display as [REDACTED].',
      ],
      unsavedBadge: ['Alterações não salvas', 'Unsaved changes'],
      btnReset: ['Restaurar', 'Reset'],
      btnSaveGuardrails: ['Salvar proteções', 'Save guardrails'],

      // Notices & errors
      noticeConnSaved: ['Conexão salva e aplicada imediatamente.', 'Connection saved and applied live.'],
      noticeConnRemoved: ['Conexão removida.', 'Connection removed.'],
      noticeGuardrailsSaved: ['Proteções de segurança salvas e aplicadas imediatamente.', 'Safety guardrails saved and applied live.'],
      errLoad: ['Não foi possível carregar as configurações do banco de dados. Confirme que o DSH está em execução e tente novamente.', 'Unable to load database settings. Make sure DSH is running and retry.'],
      errSession: ['A sessão do DSH expirou. Atualize a página e tente novamente.', 'DSH session expired. Reload the page and retry.'],
      errReadonly: ['As configurações estão em somente leitura e não podem ser alteradas.', 'Settings are read-only and cannot be modified.'],
      errConflict: ['As configurações foram alteradas em outra janela. Atualize para carregar a revisão mais recente antes de salvar.', 'Settings changed elsewhere. Refresh to load the latest revision before saving.'],
      errNotFound: ['Conexão não encontrada. Atualize a lista.', 'Connection not found. Refresh the list.'],
      errRequestFailed: ['Falha na operação. Tente novamente mais tarde.', 'Request failed. Please try again.'],
      errNameRequired: ['Informe um nome para a conexão.', 'Enter a connection name.'],
      errSqliteTarget: ['Informe um caminho de arquivo SQLite (por exemplo, :memory:) ou uma URI de conexão.', 'Enter a SQLite file path (e.g. :memory:) or connection URI.'],
      errRemoteTarget: ['Informe uma URI de conexão ou forneça o nome do banco de dados e as informações de host.', 'Enter a connection URI, or provide host and database details.'],
      errPortRange: ['A porta deve ser um número inteiro entre 1 e 65535.', 'Port must be an integer between 1 and 65535.'],
      errMaxRowsRange: ['O máximo de linhas deve ser um número inteiro entre 1 e 10000.', 'Max rows must be an integer between 1 and 10000.'],
      errQueryTimeoutRange: ['O tempo limite da consulta deve ser um número inteiro entre 5000 e 600000 ms.', 'Query timeout must be an integer between 5000 and 600000 ms.'],
      errExecTimeoutRange: ['O tempo limite de escrita deve ser um número inteiro entre 5000 e 600000 ms.', 'Write timeout must be an integer between 5000 and 600000 ms.'],
      errRedactCustomEmpty: ['Informe pelo menos um padrão para o mascaramento personalizado ou mude para "Desativado".', 'Enter at least one pattern for custom redaction, or switch to Off.'],
    };

    function textFor(key, lang) {
      const entry = STRINGS[key];
      if (!entry) return key;
      return entry[lang === 'en' ? 1 : 0];
    }

    // Projeto convertido para pt-BR: o painel é sempre exibido em português,
    // independentemente do idioma da interface do DSH (o catálogo nativo do DSH
    // oferece apenas zh/en, então qualquer preferência cairia em inglês).
    function readLocale(_ctx) {
      return 'pt';
    }

    function useLocale() {
      const [lang, setLang] = useState(currentLang);
      useEffect(() => {
        setLang(currentLang);
        const listener = next => setLang(next);
        langListeners.add(listener);
        return () => { langListeners.delete(listener); };
      }, []);
      return lang;
    }

    function passwordEnvName(name) {
      const cleaned = String(name || '').trim();
      return 'DSH_SQL_PASSWORD_' + (cleaned ? cleaned.toUpperCase().replace(/[^A-Z0-9_]/g, '_') : 'NAME');
    }

    function engineLabel(engine) {
      if (engine === 'mysql') return 'MySQL';
      if (engine === 'postgres') return 'PostgreSQL';
      return 'SQLite';
    }

    function formatTarget(conn) {
      if (conn.engine === 'sqlite') {
        return conn.file || ':memory:';
      }
      const userPart = conn.user ? conn.user + '@' : '';
      const hostPart = conn.host || 'localhost';
      const portPart = conn.port ? ':' + conn.port : '';
      const dbPart = conn.database ? '/' + conn.database : '';
      return userPart + hostPart + portPart + dbPart;
    }

    function formatSslBadge(ssl) {
      if (!ssl || ssl === false || ssl === 'disable' || ssl === 'allow') return '';
      if (typeof ssl === 'string') return 'SSL · ' + ssl;
      if (typeof ssl === 'object') {
        return ssl.rejectUnauthorized === false ? 'SSL · no-verify' : 'SSL · custom';
      }
      return 'SSL';
    }

    function draftFromConnection(conn) {
      if (!conn) {
        return {
          name: '',
          engine: 'sqlite',
          url: '',
          file: '',
          host: '',
          port: '',
          database: '',
          user: '',
          password: '',
          clearPassword: false,
          sslMode: '',
          sslRejectUnauthorized: true,
          sslCa: '',
          readOnly: false,
        };
      }
      let sslMode = '';
      let sslRejectUnauthorized = true;
      let sslCa = '';
      if (conn.ssl === true) {
        sslMode = 'true';
      } else if (conn.ssl === false) {
        sslMode = 'disable';
      } else if (typeof conn.ssl === 'string' && SSL_MODES.includes(conn.ssl)) {
        sslMode = conn.ssl;
      } else if (conn.ssl && typeof conn.ssl === 'object') {
        sslMode = 'custom';
        sslRejectUnauthorized = conn.ssl.rejectUnauthorized !== false;
        sslCa = typeof conn.ssl.ca === 'string' ? conn.ssl.ca : '';
      }
      return {
        name: conn.name || '',
        engine: conn.engine || 'sqlite',
        url: '',
        file: conn.file || '',
        host: conn.host || '',
        port: conn.port != null ? String(conn.port) : '',
        database: conn.database || '',
        user: conn.user || '',
        password: '',
        clearPassword: false,
        sslMode,
        sslRejectUnauthorized,
        sslCa,
        readOnly: Boolean(conn.readOnly),
      };
    }

    function guardrailsDraftFromSnapshot(guardrails) {
      const g = guardrails || {};
      const mode = g.redactMode === 'builtin' || g.redactMode === 'custom' ? g.redactMode : 'off';
      return {
        readOnly: Boolean(g.readOnly),
        writeApproval: g.writeApproval !== false,
        maxRows: String(g.maxRows ?? 1000),
        queryTimeoutMs: String(g.queryTimeoutMs ?? 60000),
        execTimeoutMs: String(g.execTimeoutMs ?? 120000),
        redactMode: mode,
        redactText: mode === 'custom' && Array.isArray(g.redactColumns) ? g.redactColumns.join('\n') : '',
      };
    }

    function parseCustomRedactLines(text) {
      return String(text || '')
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);
    }

    function isGuardrailsDirty(draft, snapshot) {
      if (!draft || !snapshot || !snapshot.guardrails) return false;
      const base = guardrailsDraftFromSnapshot(snapshot.guardrails);
      if (draft.readOnly !== base.readOnly) return true;
      if (draft.writeApproval !== base.writeApproval) return true;
      if (String(draft.maxRows).trim() !== base.maxRows) return true;
      if (String(draft.queryTimeoutMs).trim() !== base.queryTimeoutMs) return true;
      if (String(draft.execTimeoutMs).trim() !== base.execTimeoutMs) return true;
      if (draft.redactMode !== base.redactMode) return true;
      if (draft.redactMode === 'custom') {
        const a = parseCustomRedactLines(draft.redactText);
        const b = parseCustomRedactLines(base.redactText);
        if (a.length !== b.length || a.some((v, i) => v !== b[i])) return true;
      }
      return false;
    }

    function buildConnectionPayload(draft, t) {
      const name = String(draft.name || '').trim();
      if (!name) return { error: t('errNameRequired') };

      const engine = draft.engine === 'mysql' || draft.engine === 'postgres' ? draft.engine : 'sqlite';
      const url = String(draft.url || '').trim();
      const conn = {
        name,
        engine,
        readOnly: Boolean(draft.readOnly),
      };
      if (url) conn.url = url;

      if (engine === 'sqlite') {
        const file = String(draft.file || '').trim();
        if (!file && !url) return { error: t('errSqliteTarget') };
        if (file) conn.file = file;
      } else {
        const host = String(draft.host || '').trim();
        const portRaw = String(draft.port || '').trim();
        const database = String(draft.database || '').trim();
        const user = String(draft.user || '').trim();
        if (!url && !database) return { error: t('errRemoteTarget') };
        if (host) conn.host = host;
        if (portRaw) {
          const portNum = Number(portRaw);
          if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
            return { error: t('errPortRange') };
          }
          conn.port = portNum;
        }
        if (database) conn.database = database;
        if (user) conn.user = user;
        if (draft.password && !draft.clearPassword) {
          conn.password = draft.password;
        }
        if (draft.sslMode === 'true') {
          conn.ssl = true;
        } else if (SSL_MODES.includes(draft.sslMode)) {
          conn.ssl = draft.sslMode;
        } else if (draft.sslMode === 'custom') {
          const sslObj = { rejectUnauthorized: Boolean(draft.sslRejectUnauthorized) };
          const ca = String(draft.sslCa || '').trim();
          if (ca) sslObj.ca = ca;
          conn.ssl = sslObj;
        }
      }

      return { connection: conn };
    }

    function buildGuardrailsPayload(draft, revision, t) {
      const maxRows = Number(String(draft.maxRows || '').trim());
      if (!Number.isInteger(maxRows) || maxRows < 1 || maxRows > 10000) {
        return { error: t('errMaxRowsRange') };
      }
      const queryTimeoutMs = Number(String(draft.queryTimeoutMs || '').trim());
      if (!Number.isInteger(queryTimeoutMs) || queryTimeoutMs < 5000 || queryTimeoutMs > 600000) {
        return { error: t('errQueryTimeoutRange') };
      }
      const execTimeoutMs = Number(String(draft.execTimeoutMs || '').trim());
      if (!Number.isInteger(execTimeoutMs) || execTimeoutMs < 5000 || execTimeoutMs > 600000) {
        return { error: t('errExecTimeoutRange') };
      }
      let redactColumns = false;
      if (draft.redactMode === 'builtin') {
        redactColumns = true;
      } else if (draft.redactMode === 'custom') {
        const patterns = parseCustomRedactLines(draft.redactText);
        if (patterns.length === 0) {
          return { error: t('errRedactCustomEmpty') };
        }
        redactColumns = patterns;
      }
      return {
        payload: {
          maxRows,
          readOnly: Boolean(draft.readOnly),
          writeApproval: Boolean(draft.writeApproval),
          queryTimeoutMs,
          execTimeoutMs,
          redactColumns,
          revision,
        },
      };
    }

    function resolveApiUrl(route) {
      const base = (typeof document !== 'undefined' && document && document.baseURI)
        ? document.baseURI
        : 'http://127.0.0.1/';
      return new URL(route, base).toString();
    }

    async function apiRequest(action, args, lang, signal) {
      const t = key => textFor(key, lang);
      const makeInit = () => (action
        ? {
            method: 'POST',
            credentials: 'same-origin',
            cache: 'no-store',
            headers: {
              'Content-Type': 'application/json',
              'X-DSH-SQL': '1',
            },
            body: JSON.stringify({ action, ...(args || {}) }),
            signal,
          }
        : {
            method: 'GET',
            credentials: 'same-origin',
            cache: 'no-store',
            headers: { 'X-DSH-SQL': '1' },
            signal,
          });

      async function send(route) {
        const response = await fetch(resolveApiUrl(route), makeInit());
        const contentType = String(response.headers?.get?.('content-type') || '').toLowerCase();
        let data = null;
        let parsedJson = false;
        try {
          data = await response.json();
          parsedJson = data !== null && typeof data === 'object';
        } catch {
          parsedJson = false;
        }
        return { response, data, parsedJson, contentType };
      }

      let result = await send(activeRoute);
      const isRouteMissing404 =
        result.response.status === 404 &&
        activeRoute === PRIMARY_ROUTE &&
        (!action || !result.parsedJson || (!result.data?.error && !result.data?.code && !result.data?.snapshot));

      if (isRouteMissing404) {
        const fallback = await send(FALLBACK_ROUTE);
        if (fallback.response.status !== 404 || fallback.parsedJson) {
          activeRoute = FALLBACK_ROUTE;
          result = fallback;
        }
      }

      const { response, data, parsedJson } = result;
      if (!parsedJson) {
        throw new Error(response.status === 401 ? t('errSession') : t('errLoad'));
      }
      if (!response.ok) {
        let message = data.error || '';
        if (data.code === 'conflict') message = t('errConflict');
        else if (data.code === 'readonly') message = t('errReadonly');
        else if (data.code === 'not_found' && lang === 'en') message = t('errNotFound');
        if (!message) message = t('errRequestFailed');
        const err = new Error(message);
        err.code = data.code;
        err.status = response.status;
        if (data.snapshot) err.snapshot = data.snapshot;
        throw err;
      }
      return data;
    }

    const SETTINGS_CSS = `
.dsh-sql-root {
  --sql-text: var(--dsw-alias-label-primary, #1f2329);
  --sql-text-secondary: var(--dsw-alias-label-secondary, #646a73);
  --sql-text-tertiary: var(--dsw-alias-label-tertiary, #8f959e);
  --sql-card-fill: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1, rgba(127, 127, 127, 0.04)));
  --sql-card-stroke: var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l3, rgba(127, 127, 127, 0.22)));
  --sql-surface: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-2, rgba(127, 127, 127, 0.08)));
  --sql-hover: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, 0.12));
  --sql-accent: var(--dsw-alias-border-selected, var(--dsh-plugin-workbench-accent, #4f6bdb));
  --sql-error: var(--dsw-alias-state-error-primary, #cf3636);
  --sql-success: var(--dsw-alias-state-success-primary, #1f884d);
  --sql-warning: var(--dsw-alias-state-warning-primary, #b26a00);
  --sql-radius: var(--dsw-radius-xl, 12px);
  --sql-input-bg: var(--dsw-specific-input-major, var(--dsw-alias-bg-base, transparent));
  box-sizing: border-box;
  color: var(--sql-text);
  font-family: var(--dsh-font-family-content, system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif);
  font-size: 14px;
  line-height: 1.55;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  padding: 20px 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.dsh-sql-root[data-surface="bundle"] {
  max-width: 100%;
  padding: 6px 0 8px;
}
.dsh-sql-root *, .dsh-sql-root *::before, .dsh-sql-root *::after {
  box-sizing: border-box;
}
@media (prefers-color-scheme: dark) {
  .dsh-sql-root {
    --sql-text: var(--dsw-alias-label-primary, #eceef2);
    --sql-text-secondary: var(--dsw-alias-label-secondary, #a2a9b5);
    --sql-text-tertiary: var(--dsw-alias-label-tertiary, #7b8391);
  }
}
.dsh-sql-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px 16px;
}
.dsh-sql-header-text {
  min-width: 0;
  flex: 1 1 280px;
}
.dsh-sql-title {
  margin: 0;
  font-size: 20px;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: -0.015em;
  color: var(--sql-text);
}
.dsh-sql-root[data-surface="bundle"] .dsh-sql-title {
  font-size: 16px;
}
.dsh-sql-subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--sql-text-secondary);
}
.dsh-sql-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.dsh-sql-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 32px;
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid var(--sql-card-stroke);
  background: var(--sql-card-fill);
  color: var(--sql-text);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease, opacity 0.14s ease;
}
.dsh-sql-btn:hover:not(:disabled) {
  background: var(--sql-hover);
}
.dsh-sql-btn:focus-visible {
  outline: 2px solid var(--sql-accent);
  outline-offset: 2px;
}
.dsh-sql-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}
.dsh-sql-btn.is-primary {
  background: var(--sql-accent);
  border-color: var(--sql-accent);
  color: #fff;
}
.dsh-sql-btn.is-primary:hover:not(:disabled) {
  background: var(--sql-accent);
  opacity: 0.9;
}
.dsh-sql-btn.is-danger {
  color: var(--sql-error);
  border-color: color-mix(in srgb, var(--sql-error) 35%, var(--sql-card-stroke));
}
.dsh-sql-btn.is-danger:hover:not(:disabled) {
  background: color-mix(in srgb, var(--sql-error) 12%, transparent);
}
.dsh-sql-btn.is-danger-solid {
  background: var(--sql-error);
  border-color: var(--sql-error);
  color: #fff;
}
.dsh-sql-btn.is-danger-solid:hover:not(:disabled) {
  opacity: 0.9;
}
.dsh-sql-btn.is-sm {
  min-height: 28px;
  padding: 3px 10px;
  font-size: 12px;
}
.dsh-sql-banner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid var(--sql-card-stroke);
  background: var(--sql-surface);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.dsh-sql-banner.is-info {
  border-color: color-mix(in srgb, var(--sql-accent) 32%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-accent) 9%, var(--sql-card-fill));
}
.dsh-sql-banner.is-success {
  color: var(--sql-success);
  border-color: color-mix(in srgb, var(--sql-success) 35%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-success) 10%, var(--sql-card-fill));
}
.dsh-sql-banner.is-error {
  color: var(--sql-error);
  border-color: color-mix(in srgb, var(--sql-error) 40%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-error) 10%, var(--sql-card-fill));
}
.dsh-sql-banner.is-warn {
  color: var(--sql-warning);
  border-color: color-mix(in srgb, var(--sql-warning) 35%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-warning) 10%, var(--sql-card-fill));
}
.dsh-sql-banner-body {
  flex: 1 1 auto;
  min-width: 0;
}
.dsh-sql-banner-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.dsh-sql-section {
  border: 1px solid var(--sql-card-stroke);
  border-radius: var(--sql-radius);
  background: var(--sql-card-fill);
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.dsh-sql-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}
.dsh-sql-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: var(--sql-text);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.dsh-sql-section-desc {
  margin: 2px 0 0;
  font-size: 12.5px;
  color: var(--sql-text-secondary);
}
.dsh-sql-count {
  font-size: 12px;
  font-weight: 500;
  color: var(--sql-text-secondary);
  background: var(--sql-surface);
  padding: 1px 8px;
  border-radius: 999px;
}
.dsh-sql-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dsh-sql-conn-card {
  border: 1px solid var(--sql-card-stroke);
  border-radius: 10px;
  background: var(--sql-surface);
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.dsh-sql-conn-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}
.dsh-sql-conn-meta {
  min-width: 0;
  flex: 1 1 240px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.dsh-sql-conn-name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.dsh-sql-conn-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--sql-text);
  overflow-wrap: anywhere;
}
.dsh-sql-conn-target {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  color: var(--sql-text-secondary);
  overflow-wrap: anywhere;
}
.dsh-sql-pill {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.5;
  background: var(--sql-card-fill);
  border: 1px solid var(--sql-card-stroke);
  color: var(--sql-text-secondary);
}
.dsh-sql-pill.is-sqlite {
  color: #3b6ea5;
  border-color: color-mix(in srgb, #3b6ea5 32%, transparent);
  background: color-mix(in srgb, #3b6ea5 12%, transparent);
}
.dsh-sql-pill.is-mysql {
  color: #b06c12;
  border-color: color-mix(in srgb, #b06c12 32%, transparent);
  background: color-mix(in srgb, #b06c12 12%, transparent);
}
.dsh-sql-pill.is-postgres {
  color: var(--sql-accent);
  border-color: color-mix(in srgb, var(--sql-accent) 35%, transparent);
  background: color-mix(in srgb, var(--sql-accent) 12%, transparent);
}
.dsh-sql-pill.is-warn {
  color: var(--sql-warning);
  border-color: color-mix(in srgb, var(--sql-warning) 30%, transparent);
  background: color-mix(in srgb, var(--sql-warning) 10%, transparent);
}
.dsh-sql-pill.is-ok {
  color: var(--sql-success);
  border-color: color-mix(in srgb, var(--sql-success) 30%, transparent);
  background: color-mix(in srgb, var(--sql-success) 10%, transparent);
}
.dsh-sql-test-result {
  font-size: 12.5px;
  line-height: 1.5;
  padding: 7px 10px;
  border-radius: 8px;
  overflow-wrap: anywhere;
  border: 1px solid var(--sql-card-stroke);
  background: var(--sql-card-fill);
}
.dsh-sql-test-result.is-ok {
  color: var(--sql-success);
  border-color: color-mix(in srgb, var(--sql-success) 32%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-success) 8%, var(--sql-card-fill));
}
.dsh-sql-test-result.is-err {
  color: var(--sql-error);
  border-color: color-mix(in srgb, var(--sql-error) 35%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-error) 8%, var(--sql-card-fill));
}
.dsh-sql-confirm-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--sql-error) 35%, var(--sql-card-stroke));
  background: color-mix(in srgb, var(--sql-error) 7%, var(--sql-card-fill));
  font-size: 12.5px;
}
.dsh-sql-empty {
  text-align: center;
  padding: 24px 16px;
  border: 1px dashed var(--sql-card-stroke);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.dsh-sql-empty-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.dsh-sql-empty-hint {
  margin: 0;
  font-size: 12.5px;
  color: var(--sql-text-secondary);
  max-width: 480px;
}
.dsh-sql-form-card {
  border: 1px solid color-mix(in srgb, var(--sql-accent) 45%, var(--sql-card-stroke));
  border-radius: 10px;
  background: var(--sql-surface);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.dsh-sql-form-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dsh-sql-form-title {
  margin: 0;
  font-size: 14.5px;
  font-weight: 600;
}
.dsh-sql-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  align-items: start;
  gap: 12px;
}
.dsh-sql-grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  align-items: start;
  gap: 12px;
}
.dsh-sql-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.dsh-sql-label {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--sql-text);
}
.dsh-sql-input,
.dsh-sql-select,
.dsh-sql-textarea {
  width: 100%;
  min-width: 0;
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid var(--sql-card-stroke);
  background: var(--sql-input-bg);
  color: var(--sql-text);
  font: inherit;
  font-size: 13px;
  line-height: 1.45;
}
.dsh-sql-input,
.dsh-sql-select {
  min-height: 34px;
}
.dsh-sql-textarea {
  min-height: 82px;
  resize: vertical;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12.5px;
}
.dsh-sql-input:focus,
.dsh-sql-select:focus,
.dsh-sql-textarea:focus {
  outline: none;
  border-color: var(--sql-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--sql-accent) 20%, transparent);
}
.dsh-sql-input:disabled,
.dsh-sql-select:disabled,
.dsh-sql-textarea:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.dsh-sql-hint {
  font-size: 12px;
  color: var(--sql-text-tertiary);
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.dsh-sql-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
}
.dsh-sql-checkbox-row {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--sql-text);
  cursor: pointer;
  user-select: none;
}
.dsh-sql-checkbox-row input[type="checkbox"] {
  width: 15px;
  height: 15px;
  margin: 0;
  accent-color: var(--sql-accent);
  flex-shrink: 0;
}
.dsh-sql-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--sql-surface);
  border: 1px solid var(--sql-card-stroke);
}
.dsh-sql-toggle-copy {
  min-width: 0;
  flex: 1 1 auto;
}
.dsh-sql-toggle-title {
  font-size: 13.5px;
  font-weight: 550;
  color: var(--sql-text);
}
.dsh-sql-toggle-desc {
  margin-top: 2px;
  font-size: 12px;
  color: var(--sql-text-secondary);
  line-height: 1.45;
}
.dsh-sql-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;
}
.dsh-sql-switch input {
  position: absolute;
  opacity: 0;
  width: 38px;
  height: 22px;
  margin: 0;
  cursor: pointer;
}
.dsh-sql-switch-track {
  width: 38px;
  height: 22px;
  border-radius: 999px;
  background: var(--sql-card-stroke);
  padding: 2px;
  display: block;
  transition: background-color 0.15s ease;
}
.dsh-sql-switch-track::before {
  content: "";
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
  transition: transform 0.15s ease;
}
.dsh-sql-switch input:checked + .dsh-sql-switch-track {
  background: var(--sql-accent);
}
.dsh-sql-switch input:checked + .dsh-sql-switch-track::before {
  transform: translateX(16px);
}
.dsh-sql-switch input:focus-visible + .dsh-sql-switch-track {
  outline: 2px solid var(--sql-accent);
  outline-offset: 2px;
}
.dsh-sql-switch input:disabled + .dsh-sql-switch-track {
  opacity: 0.45;
  cursor: not-allowed;
}
.dsh-sql-form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding-top: 4px;
}
.dsh-sql-loading {
  padding: 32px 16px;
  text-align: center;
  color: var(--sql-text-secondary);
  font-size: 13.5px;
}
.dsh-sql-summary {
  font-size: 13px;
  color: var(--dsw-alias-label-secondary, #646a73);
}
`;

    function ensureStyleInjected() {
      if (typeof document === 'undefined' || !document || !document.head) return null;
      const existing = document.getElementById(STYLE_ID);
      if (existing) return existing;
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = SETTINGS_CSS;
      document.head.appendChild(style);
      return style;
    }

    function SqlSettingsPanel({ surface = 'section' } = {}) {
      const lang = useLocale();
      const t = key => textFor(key, lang);

      const [snapshot, setSnapshot] = useState(null);
      const [loading, setLoading] = useState(true);
      const [busy, setBusy] = useState('');
      const [error, setError] = useState('');
      const [errorCode, setErrorCode] = useState('');
      const [notice, setNotice] = useState('');

      // Connection add/edit form state
      const [formOpen, setFormOpen] = useState(false);
      const [editingOriginalName, setEditingOriginalName] = useState(null);
      const [editingPasswordSource, setEditingPasswordSource] = useState('none');
      const [connDraft, setConnDraft] = useState(() => draftFromConnection(null));
      const [formError, setFormError] = useState('');
      const [draftTest, setDraftTest] = useState(null);

      // Per-connection test results & inline delete confirmation
      const [connTests, setConnTests] = useState({});
      const [confirmDeleteName, setConfirmDeleteName] = useState('');

      // Guardrails draft
      const [grDraft, setGrDraft] = useState(() => guardrailsDraftFromSnapshot(null));
      const [grError, setGrError] = useState('');

      const mountedRef = useRef(true);
      const loadAbortRef = useRef(null);

      const grDirty = isGuardrailsDirty(grDraft, snapshot);
      const isDirty = formOpen || grDirty;
      const anyConnTesting = Object.values(connTests).some(item => item && item.loading);

      // Always invoke unconditionally at top level for React hook rules.
      if (typeof __stardustUpdatesGuard === 'function') {
        __stardustUpdatesGuard(React, 'dsh-sql', { dirty: isDirty, busy: !!busy || anyConnTesting });
      }

      useEffect(() => {
        ensureStyleInjected();
        mountedRef.current = true;
        return () => {
          mountedRef.current = false;
          if (loadAbortRef.current) {
            try { loadAbortRef.current.abort(); } catch {}
          }
        };
      }, []);

      async function loadSnapshot({ resetGuardrails = true } = {}) {
        if (loadAbortRef.current) {
          try { loadAbortRef.current.abort(); } catch {}
        }
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        loadAbortRef.current = controller;
        setLoading(prev => prev || !snapshot);
        setBusy('refresh');
        setError('');
        setErrorCode('');
        try {
          const data = await apiRequest(null, null, currentLang, controller?.signal);
          if (!mountedRef.current) return;
          const nextSnap = data.snapshot || null;
          setSnapshot(nextSnap);
          if (nextSnap && (resetGuardrails || !isGuardrailsDirty(grDraft, nextSnap))) {
            setGrDraft(guardrailsDraftFromSnapshot(nextSnap.guardrails));
          }
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          if (!mountedRef.current) return;
          setError(err?.message || t('errLoad'));
          setErrorCode(err?.code || '');
        } finally {
          if (mountedRef.current) {
            setLoading(false);
            setBusy(prev => (prev === 'refresh' ? '' : prev));
          }
        }
      }

      useEffect(() => {
        void loadSnapshot({ resetGuardrails: true });
      }, []);

      const writable = snapshot ? snapshot.writable !== false : false;
      const connections = Array.isArray(snapshot?.connections) ? snapshot.connections : [];

      function openAddForm() {
        setFormError('');
        setDraftTest(null);
        setConfirmDeleteName('');
        setEditingOriginalName(null);
        setEditingPasswordSource('none');
        setConnDraft(draftFromConnection(null));
        setFormOpen(true);
      }

      function openEditForm(conn) {
        setFormError('');
        setDraftTest(null);
        setConfirmDeleteName('');
        const isSyntheticDefault = Boolean(snapshot?.implicitMemoryDefault);
        setEditingOriginalName(isSyntheticDefault ? null : conn.name);
        setEditingPasswordSource(isSyntheticDefault ? 'none' : (conn.passwordSource || 'none'));
        setConnDraft(draftFromConnection(conn));
        setFormOpen(true);
      }

      function closeForm() {
        setFormOpen(false);
        setFormError('');
        setDraftTest(null);
        setEditingOriginalName(null);
        setEditingPasswordSource('none');
      }

      function updateConnField(key, value) {
        setConnDraft(prev => ({ ...prev, [key]: value }));
        setFormError('');
      }

      async function handleTestSaved(connName) {
        setConnTests(prev => ({ ...prev, [connName]: { loading: true } }));
        try {
          const data = await apiRequest('testConnection', { name: connName }, currentLang);
          if (!mountedRef.current) return;
          const test = data.test || { ok: false, error: t('errRequestFailed') };
          setConnTests(prev => ({ ...prev, [connName]: { loading: false, ...test } }));
          if (data.snapshot) setSnapshot(data.snapshot);
        } catch (err) {
          if (!mountedRef.current) return;
          setConnTests(prev => ({
            ...prev,
            [connName]: { loading: false, ok: false, error: err?.message || t('errRequestFailed') },
          }));
        }
      }

      async function handleTestDraft() {
        const built = buildConnectionPayload(connDraft, t);
        if (built.error) {
          setFormError(built.error);
          return;
        }
        setFormError('');
        setDraftTest({ loading: true });
        setBusy('test-draft');
        try {
          const payload = { connection: built.connection };
          if (editingOriginalName) payload.originalName = editingOriginalName;
          if (connDraft.clearPassword) payload.clearPassword = true;
          const data = await apiRequest('testConnection', payload, currentLang);
          if (!mountedRef.current) return;
          const test = data.test || { ok: false, error: t('errRequestFailed') };
          setDraftTest({ loading: false, ...test });
          if (data.snapshot) setSnapshot(data.snapshot);
        } catch (err) {
          if (!mountedRef.current) return;
          setDraftTest({ loading: false, ok: false, error: err?.message || t('errRequestFailed') });
        } finally {
          if (mountedRef.current) setBusy('');
        }
      }

      async function handleSaveConnection(event) {
        if (event && typeof event.preventDefault === 'function') event.preventDefault();
        if (!writable || !snapshot) return;
        const built = buildConnectionPayload(connDraft, t);
        if (built.error) {
          setFormError(built.error);
          return;
        }
        setFormError('');
        setError('');
        setErrorCode('');
        setNotice('');
        setBusy('save-conn');
        try {
          const payload = {
            connection: built.connection,
            revision: snapshot.revision,
          };
          if (editingOriginalName) payload.originalName = editingOriginalName;
          if (connDraft.clearPassword) payload.clearPassword = true;
          const data = await apiRequest('saveConnection', payload, currentLang);
          if (!mountedRef.current) return;
          if (data.snapshot) {
            setSnapshot(data.snapshot);
            if (!grDirty) {
              setGrDraft(guardrailsDraftFromSnapshot(data.snapshot.guardrails));
            }
          }
          setConnTests(prev => {
            const next = { ...prev };
            delete next[built.connection.name];
            if (editingOriginalName) delete next[editingOriginalName];
            return next;
          });
          closeForm();
          setNotice(t('noticeConnSaved'));
        } catch (err) {
          if (!mountedRef.current) return;
          if (err?.code === 'conflict') {
            setError(err.message);
            setErrorCode('conflict');
          } else {
            setFormError(err?.message || t('errRequestFailed'));
          }
        } finally {
          if (mountedRef.current) setBusy('');
        }
      }

      async function handleRemoveConnection(connName) {
        if (!writable || !snapshot) return;
        setError('');
        setErrorCode('');
        setNotice('');
        setBusy('remove-conn');
        try {
          const data = await apiRequest('removeConnection', {
            name: connName,
            revision: snapshot.revision,
          }, currentLang);
          if (!mountedRef.current) return;
          if (data.snapshot) {
            setSnapshot(data.snapshot);
            if (!grDirty) {
              setGrDraft(guardrailsDraftFromSnapshot(data.snapshot.guardrails));
            }
          }
          setConfirmDeleteName('');
          if (editingOriginalName === connName) closeForm();
          setConnTests(prev => {
            const next = { ...prev };
            delete next[connName];
            return next;
          });
          setNotice(t('noticeConnRemoved'));
        } catch (err) {
          if (!mountedRef.current) return;
          setError(err?.message || t('errRequestFailed'));
          setErrorCode(err?.code || '');
        } finally {
          if (mountedRef.current) setBusy('');
        }
      }

      async function handleSaveGuardrails(event) {
        if (event && typeof event.preventDefault === 'function') event.preventDefault();
        if (!writable || !snapshot) return;
        const built = buildGuardrailsPayload(grDraft, snapshot.revision, t);
        if (built.error) {
          setGrError(built.error);
          return;
        }
        setGrError('');
        setError('');
        setErrorCode('');
        setNotice('');
        setBusy('save-guardrails');
        try {
          const data = await apiRequest('saveGuardrails', built.payload, currentLang);
          if (!mountedRef.current) return;
          if (data.snapshot) {
            setSnapshot(data.snapshot);
            setGrDraft(guardrailsDraftFromSnapshot(data.snapshot.guardrails));
          }
          setNotice(t('noticeGuardrailsSaved'));
        } catch (err) {
          if (!mountedRef.current) return;
          if (err?.code === 'conflict') {
            setError(err.message);
            setErrorCode('conflict');
          } else {
            setGrError(err?.message || t('errRequestFailed'));
          }
        } finally {
          if (mountedRef.current) setBusy('');
        }
      }

      function renderTestOutcome(state) {
        if (!state) return null;
        if (state.loading) {
          return h('div', { className: 'dsh-sql-test-result', role: 'status' }, t('btnTesting'));
        }
        if (state.ok) {
          const parts = ['✅ ' + t('testOk')];
          if (typeof state.durationMs === 'number') parts.push(state.durationMs + 'ms');
          if (typeof state.tableCount === 'number') {
            parts.push(
              state.tableCount === 1
                ? t('tableUnitOne')
                : state.tableCount + ' ' + t('tablesUnit')
            );
          }
          return h('div', { className: 'dsh-sql-test-result is-ok', role: 'status' }, parts.join(' · '));
        }
        const duration = typeof state.durationMs === 'number' ? ' (' + state.durationMs + 'ms)' : '';
        return h(
          'div',
          { className: 'dsh-sql-test-result is-err', role: 'alert' },
          '❌ ' + t('testFailed') + duration + (state.error ? ': ' + state.error : '')
        );
      }

      function renderConnectionForm() {
        if (!formOpen) return null;
        const isSqlite = connDraft.engine === 'sqlite';
        const portPlaceholder = connDraft.engine === 'mysql' ? '3306' : '5432';
        const urlPlaceholder = isSqlite
          ? t('fieldUrlPlaceholderSqlite')
          : connDraft.engine === 'mysql'
            ? t('fieldUrlPlaceholderMysql')
            : t('fieldUrlPlaceholderPg');
        const showClearPassword = Boolean(editingOriginalName) && editingPasswordSource === 'config';
        const passwordPlaceholder = editingOriginalName
          ? (editingPasswordSource === 'config'
              ? t('pwdPlaceholderKeep')
              : editingPasswordSource === 'env'
                ? t('pwdPlaceholderEnv')
                : t('pwdPlaceholderNew'))
          : t('pwdPlaceholderNew');
        const envVarHint = passwordEnvName(connDraft.name);

        return h(
          'form',
          { className: 'dsh-sql-form-card', onSubmit: handleSaveConnection },
          h(
            'div',
            { className: 'dsh-sql-form-head' },
            h(
              'h4',
              { className: 'dsh-sql-form-title' },
              editingOriginalName ? t('formEditTitle') + ' · ' + editingOriginalName : t('formAddTitle')
            ),
            h(
              'button',
              { type: 'button', className: 'dsh-sql-btn is-sm', disabled: !!busy, onClick: closeForm },
              t('btnCancel')
            )
          ),
          formError
            ? h('div', { className: 'dsh-sql-banner is-error', role: 'alert' }, h('div', { className: 'dsh-sql-banner-body' }, formError))
            : null,
          h(
            'div',
            { className: 'dsh-sql-grid-2' },
            h(
              'label',
              { className: 'dsh-sql-field' },
              h('span', { className: 'dsh-sql-label' }, t('fieldName')),
              h('input', {
                type: 'text',
                className: 'dsh-sql-input',
                value: connDraft.name,
                placeholder: t('fieldNamePlaceholder'),
                disabled: !!busy,
                onChange: e => updateConnField('name', e.target.value),
              })
            ),
            h(
              'label',
              { className: 'dsh-sql-field' },
              h('span', { className: 'dsh-sql-label' }, t('fieldEngine')),
              h(
                'select',
                {
                  className: 'dsh-sql-select',
                  value: connDraft.engine,
                  disabled: !!busy,
                  onChange: e => updateConnField('engine', e.target.value),
                },
                h('option', { value: 'sqlite' }, 'SQLite'),
                h('option', { value: 'mysql' }, 'MySQL'),
                h('option', { value: 'postgres' }, 'PostgreSQL')
              )
            )
          ),
          h(
            'label',
            { className: 'dsh-sql-field' },
            h('span', { className: 'dsh-sql-label' }, t('fieldUrl')),
            h('input', {
              type: 'text',
              className: 'dsh-sql-input dsh-sql-mono',
              value: connDraft.url,
              placeholder: urlPlaceholder,
              disabled: !!busy,
              onChange: e => updateConnField('url', e.target.value),
            }),
            h('span', { className: 'dsh-sql-hint' }, t('fieldUrlHint'))
          ),
          isSqlite
            ? h(
                'label',
                { className: 'dsh-sql-field' },
                h('span', { className: 'dsh-sql-label' }, t('fieldFile')),
                h('input', {
                  type: 'text',
                  className: 'dsh-sql-input dsh-sql-mono',
                  value: connDraft.file,
                  placeholder: t('fieldFilePlaceholder'),
                  disabled: !!busy,
                  onChange: e => updateConnField('file', e.target.value),
                })
              )
            : h(
                React.Fragment,
                null,
                h(
                  'div',
                  { className: 'dsh-sql-grid-3' },
                  h(
                    'label',
                    { className: 'dsh-sql-field' },
                    h('span', { className: 'dsh-sql-label' }, t('fieldHost')),
                    h('input', {
                      type: 'text',
                      className: 'dsh-sql-input dsh-sql-mono',
                      value: connDraft.host,
                      placeholder: t('fieldHostPlaceholder'),
                      disabled: !!busy,
                      onChange: e => updateConnField('host', e.target.value),
                    })
                  ),
                  h(
                    'label',
                    { className: 'dsh-sql-field' },
                    h('span', { className: 'dsh-sql-label' }, t('fieldPort')),
                    h('input', {
                      type: 'number',
                      min: 1,
                      max: 65535,
                      step: 1,
                      className: 'dsh-sql-input dsh-sql-mono',
                      value: connDraft.port,
                      placeholder: portPlaceholder,
                      disabled: !!busy,
                      onChange: e => updateConnField('port', e.target.value),
                    })
                  ),
                  h(
                    'label',
                    { className: 'dsh-sql-field' },
                    h('span', { className: 'dsh-sql-label' }, t('fieldDatabase')),
                    h('input', {
                      type: 'text',
                      className: 'dsh-sql-input dsh-sql-mono',
                      value: connDraft.database,
                      placeholder: t('fieldDatabasePlaceholder'),
                      disabled: !!busy,
                      onChange: e => updateConnField('database', e.target.value),
                    })
                  )
                ),
                h(
                  'div',
                  { className: 'dsh-sql-grid-2' },
                  h(
                    'label',
                    { className: 'dsh-sql-field' },
                    h('span', { className: 'dsh-sql-label' }, t('fieldUser')),
                    h('input', {
                      type: 'text',
                      className: 'dsh-sql-input',
                      value: connDraft.user,
                      placeholder: t('fieldUserPlaceholder'),
                      autoComplete: 'username',
                      disabled: !!busy,
                      onChange: e => updateConnField('user', e.target.value),
                    })
                  ),
                  h(
                    'div',
                    { className: 'dsh-sql-field' },
                    h('label', { className: 'dsh-sql-label' }, t('fieldPassword')),
                    h('input', {
                      type: 'password',
                      className: 'dsh-sql-input',
                      value: connDraft.clearPassword ? '' : connDraft.password,
                      placeholder: passwordPlaceholder,
                      autoComplete: 'new-password',
                      disabled: !!busy || connDraft.clearPassword,
                      onChange: e => updateConnField('password', e.target.value),
                    }),
                    showClearPassword
                      ? h(
                          'label',
                          { className: 'dsh-sql-checkbox-row' },
                          h('input', {
                            type: 'checkbox',
                            checked: connDraft.clearPassword,
                            disabled: !!busy,
                            onChange: e => {
                              const checked = Boolean(e.target.checked);
                              setConnDraft(prev => ({
                                ...prev,
                                clearPassword: checked,
                                password: checked ? '' : prev.password,
                              }));
                            },
                          }),
                          h('span', null, t('clearPasswordLabel'))
                        )
                      : null,
                    h(
                      'span',
                      { className: 'dsh-sql-hint' },
                      t('pwdEnvHintPrefix') + ' ',
                      h('code', { className: 'dsh-sql-mono' }, envVarHint),
                      t('pwdEnvHintSuffix')
                    )
                  )
                ),
                h(
                  'label',
                  { className: 'dsh-sql-field' },
                  h('span', { className: 'dsh-sql-label' }, t('fieldSsl')),
                  h(
                    'select',
                    {
                      className: 'dsh-sql-select',
                      value: connDraft.sslMode,
                      disabled: !!busy,
                      onChange: e => updateConnField('sslMode', e.target.value),
                    },
                    h('option', { value: '' }, t('sslDefault')),
                    h('option', { value: 'disable' }, t('sslDisable')),
                    h('option', { value: 'allow' }, t('sslAllow')),
                    h('option', { value: 'prefer' }, t('sslPrefer')),
                    h('option', { value: 'require' }, t('sslRequire')),
                    h('option', { value: 'verify-ca' }, t('sslVerifyCa')),
                    h('option', { value: 'verify-full' }, t('sslVerifyFull')),
                    connDraft.sslMode === 'true' ? h('option', { value: 'true' }, t('sslTrue')) : null,
                    h('option', { value: 'custom' }, t('sslCustom'))
                  )
                ),
                connDraft.sslMode === 'custom'
                  ? h(
                      'div',
                      { className: 'dsh-sql-list' },
                      h(
                        'label',
                        { className: 'dsh-sql-checkbox-row' },
                        h('input', {
                          type: 'checkbox',
                          checked: connDraft.sslRejectUnauthorized,
                          disabled: !!busy,
                          onChange: e => updateConnField('sslRejectUnauthorized', Boolean(e.target.checked)),
                        }),
                        h('span', null, t('sslRejectUnauthorized'))
                      ),
                      h(
                        'label',
                        { className: 'dsh-sql-field' },
                        h('span', { className: 'dsh-sql-label' }, t('sslCaLabel')),
                        h('textarea', {
                          className: 'dsh-sql-textarea',
                          rows: 3,
                          value: connDraft.sslCa,
                          placeholder: t('sslCaPlaceholder'),
                          disabled: !!busy,
                          onChange: e => updateConnField('sslCa', e.target.value),
                        })
                      )
                    )
                  : null
              ),
          h(
            'label',
            { className: 'dsh-sql-checkbox-row' },
            h('input', {
              type: 'checkbox',
              checked: connDraft.readOnly,
              disabled: !!busy,
              onChange: e => updateConnField('readOnly', Boolean(e.target.checked)),
            }),
            h('span', null, t('fieldConnReadOnly'))
          ),
          renderTestOutcome(draftTest),
          h(
            'div',
            { className: 'dsh-sql-form-footer' },
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-sql-btn',
                disabled: !!busy,
                onClick: handleTestDraft,
              },
              busy === 'test-draft' ? t('btnTesting') : t('btnTestDraft')
            ),
            h(
              'div',
              { className: 'dsh-sql-actions' },
              h(
                'button',
                { type: 'button', className: 'dsh-sql-btn', disabled: !!busy, onClick: closeForm },
                t('btnCancel')
              ),
              h(
                'button',
                {
                  type: 'submit',
                  className: 'dsh-sql-btn is-primary',
                  disabled: !writable || !!busy,
                },
                busy === 'save-conn' ? t('btnSaving') : t('btnSaveConn')
              )
            )
          )
        );
      }

      function renderConnectionCard(conn) {
        const testState = connTests[conn.name];
        const sslBadge = formatSslBadge(conn.ssl);
        const isSyntheticDefault = Boolean(snapshot?.implicitMemoryDefault);
        const isDeleting = confirmDeleteName === conn.name;

        return h(
          'article',
          { key: conn.name, className: 'dsh-sql-conn-card' },
          h(
            'div',
            { className: 'dsh-sql-conn-top' },
            h(
              'div',
              { className: 'dsh-sql-conn-meta' },
              h(
                'div',
                { className: 'dsh-sql-conn-name-row' },
                h('strong', { className: 'dsh-sql-conn-name' }, conn.name),
                h('span', { className: 'dsh-sql-pill is-' + conn.engine }, engineLabel(conn.engine)),
                isSyntheticDefault ? h('span', { className: 'dsh-sql-pill is-warn' }, t('badgeMemory')) : null,
                conn.readOnly ? h('span', { className: 'dsh-sql-pill is-warn' }, t('badgeReadOnly')) : null,
                sslBadge ? h('span', { className: 'dsh-sql-pill is-ok' }, sslBadge) : null,
                conn.passwordSource === 'config'
                  ? h('span', { className: 'dsh-sql-pill' }, t('badgePwdSaved'))
                  : conn.passwordSource === 'env'
                    ? h('span', { className: 'dsh-sql-pill', title: conn.passwordEnvVar || passwordEnvName(conn.name) }, t('badgePwdEnv'))
                    : null
              ),
              h('div', { className: 'dsh-sql-conn-target' }, formatTarget(conn))
            ),
            h(
              'div',
              { className: 'dsh-sql-actions' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-sql-btn is-sm',
                  disabled: Boolean(testState?.loading) || (busy !== '' && busy !== 'refresh'),
                  onClick: () => handleTestSaved(conn.name),
                },
                testState?.loading ? t('btnTesting') : t('btnTest')
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-sql-btn is-sm',
                  disabled: !writable || !!busy,
                  onClick: () => openEditForm(conn),
                },
                t('btnEdit')
              ),
              !isSyntheticDefault
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-sql-btn is-sm is-danger',
                      disabled: !writable || !!busy,
                      onClick: () => setConfirmDeleteName(isDeleting ? '' : conn.name),
                    },
                    t('btnDelete')
                  )
                : null
            )
          ),
          isDeleting
            ? h(
                'div',
                { className: 'dsh-sql-confirm-bar', role: 'alert' },
                h('span', null, t('deletePrompt') + ' “' + conn.name + '”?'),
                h(
                  'div',
                  { className: 'dsh-sql-actions' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-sql-btn is-sm',
                      disabled: !!busy,
                      onClick: () => setConfirmDeleteName(''),
                    },
                    t('btnCancel')
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dsh-sql-btn is-sm is-danger-solid',
                      disabled: !writable || !!busy,
                      onClick: () => handleRemoveConnection(conn.name),
                    },
                    t('btnConfirmDelete')
                  )
                )
              )
            : null,
          renderTestOutcome(testState)
        );
      }

      const countBadge = connections.length === 1
        ? t('connectionCountOne')
        : connections.length + ' ' + t('connectionsCount');

      return h(
        'section',
        { className: 'dsh-sql-root', 'data-surface': surface },
        h(
          'header',
          { className: 'dsh-sql-header' },
          h(
            'div',
            { className: 'dsh-sql-header-text' },
            h('h2', { className: 'dsh-sql-title' }, t('pageTitle')),
            h('p', { className: 'dsh-sql-subtitle' }, t('pageSubtitle'))
          ),
          h(
            'div',
            { className: 'dsh-sql-actions' },
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-sql-btn',
                disabled: busy === 'refresh',
                onClick: () => loadSnapshot({ resetGuardrails: true }),
              },
              busy === 'refresh' ? t('refreshing') : t('refresh')
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'dsh-sql-btn is-primary',
                disabled: !writable || !!busy,
                onClick: openAddForm,
              },
              '+ ' + t('addConnection')
            )
          )
        ),

        error
          ? h(
              'div',
              { className: 'dsh-sql-banner is-error', role: 'alert' },
              h('div', { className: 'dsh-sql-banner-body' }, error),
              h(
                'div',
                { className: 'dsh-sql-banner-actions' },
                errorCode === 'conflict' || !snapshot
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-sql-btn is-sm',
                        onClick: () => loadSnapshot({ resetGuardrails: !grDirty }),
                      },
                      t('retry')
                    )
                  : null,
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-sql-btn is-sm',
                    onClick: () => { setError(''); setErrorCode(''); },
                  },
                  t('dismiss')
                )
              )
            )
          : null,

        notice
          ? h(
              'div',
              { className: 'dsh-sql-banner is-success', role: 'status' },
              h('div', { className: 'dsh-sql-banner-body' }, notice),
              h(
                'button',
                { type: 'button', className: 'dsh-sql-btn is-sm', onClick: () => setNotice('') },
                t('dismiss')
              )
            )
          : null,

        snapshot && !writable
          ? h('div', { className: 'dsh-sql-banner is-warn', role: 'status' }, h('div', { className: 'dsh-sql-banner-body' }, t('readonlyBanner')))
          : null,

        snapshot && snapshot.implicitMemoryDefault
          ? h('div', { className: 'dsh-sql-banner is-info', role: 'status' }, h('div', { className: 'dsh-sql-banner-body' }, t('memoryBanner')))
          : null,

        loading && !snapshot
          ? h('div', { className: 'dsh-sql-loading', role: 'status' }, t('loading'))
          : snapshot
            ? h(
                React.Fragment,
                null,
                // Connections card
                h(
                  'div',
                  { className: 'dsh-sql-section' },
                  h(
                    'div',
                    { className: 'dsh-sql-section-head' },
                    h(
                      'h3',
                      { className: 'dsh-sql-section-title' },
                      t('connectionsHeading'),
                      h('span', { className: 'dsh-sql-count' }, countBadge)
                    ),
                    !formOpen
                      ? h(
                          'button',
                          {
                            type: 'button',
                            className: 'dsh-sql-btn is-sm',
                            disabled: !writable || !!busy,
                            onClick: openAddForm,
                          },
                          '+ ' + t('addConnection')
                        )
                      : null
                  ),
                  renderConnectionForm(),
                  connections.length > 0
                    ? h('div', { className: 'dsh-sql-list' }, connections.map(renderConnectionCard))
                    : h(
                        'div',
                        { className: 'dsh-sql-empty' },
                        h('p', { className: 'dsh-sql-empty-title' }, t('emptyTitle')),
                        h('p', { className: 'dsh-sql-empty-hint' }, t('emptyHint')),
                        !formOpen
                          ? h(
                              'button',
                              {
                                type: 'button',
                                className: 'dsh-sql-btn is-primary',
                                disabled: !writable || !!busy,
                                onClick: openAddForm,
                              },
                              '+ ' + t('addConnection')
                            )
                          : null
                      )
                ),

                // Safety Guardrails card
                h(
                  'form',
                  { className: 'dsh-sql-section', onSubmit: handleSaveGuardrails },
                  h(
                    'div',
                    { className: 'dsh-sql-section-head' },
                    h(
                      'div',
                      null,
                      h(
                        'h3',
                        { className: 'dsh-sql-section-title' },
                        t('guardrailsHeading'),
                        grDirty ? h('span', { className: 'dsh-sql-pill is-warn' }, t('unsavedBadge')) : null
                      ),
                      h('p', { className: 'dsh-sql-section-desc' }, t('guardrailsSubtitle'))
                    )
                  ),

                  grError
                    ? h('div', { className: 'dsh-sql-banner is-error', role: 'alert' }, h('div', { className: 'dsh-sql-banner-body' }, grError))
                    : null,

                  h(
                    'div',
                    { className: 'dsh-sql-toggle-row' },
                    h(
                      'div',
                      { className: 'dsh-sql-toggle-copy' },
                      h('div', { className: 'dsh-sql-toggle-title' }, t('grReadOnly')),
                      h('div', { className: 'dsh-sql-toggle-desc' }, t('grReadOnlyDesc'))
                    ),
                    h(
                      'label',
                      { className: 'dsh-sql-switch' },
                      h('input', {
                        type: 'checkbox',
                        role: 'switch',
                        'aria-label': t('grReadOnly'),
                        checked: grDraft.readOnly,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, readOnly: Boolean(e.target.checked) }));
                        },
                      }),
                      h('span', { className: 'dsh-sql-switch-track', 'aria-hidden': true })
                    )
                  ),

                  h(
                    'div',
                    { className: 'dsh-sql-toggle-row' },
                    h(
                      'div',
                      { className: 'dsh-sql-toggle-copy' },
                      h('div', { className: 'dsh-sql-toggle-title' }, t('grWriteApproval')),
                      h('div', { className: 'dsh-sql-toggle-desc' }, t('grWriteApprovalDesc'))
                    ),
                    h(
                      'label',
                      { className: 'dsh-sql-switch' },
                      h('input', {
                        type: 'checkbox',
                        role: 'switch',
                        'aria-label': t('grWriteApproval'),
                        checked: grDraft.writeApproval,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, writeApproval: Boolean(e.target.checked) }));
                        },
                      }),
                      h('span', { className: 'dsh-sql-switch-track', 'aria-hidden': true })
                    )
                  ),

                  !grDraft.readOnly && !grDraft.writeApproval
                    ? h('div', { className: 'dsh-sql-banner is-warn', role: 'status' }, h('div', { className: 'dsh-sql-banner-body' }, t('grWriteApprovalWarn')))
                    : null,

                  h(
                    'div',
                    { className: 'dsh-sql-grid-3' },
                    h(
                      'label',
                      { className: 'dsh-sql-field' },
                      h('span', { className: 'dsh-sql-label' }, t('grMaxRows')),
                      h('input', {
                        type: 'number',
                        min: 1,
                        max: 10000,
                        step: 1,
                        className: 'dsh-sql-input dsh-sql-mono',
                        value: grDraft.maxRows,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, maxRows: e.target.value }));
                        },
                      }),
                      h('span', { className: 'dsh-sql-hint' }, t('grMaxRowsHint'))
                    ),
                    h(
                      'label',
                      { className: 'dsh-sql-field' },
                      h('span', { className: 'dsh-sql-label' }, t('grQueryTimeout')),
                      h('input', {
                        type: 'number',
                        min: 5000,
                        max: 600000,
                        step: 1,
                        className: 'dsh-sql-input dsh-sql-mono',
                        value: grDraft.queryTimeoutMs,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, queryTimeoutMs: e.target.value }));
                        },
                      }),
                      h('span', { className: 'dsh-sql-hint' }, t('grQueryTimeoutHint'))
                    ),
                    h(
                      'label',
                      { className: 'dsh-sql-field' },
                      h('span', { className: 'dsh-sql-label' }, t('grExecTimeout')),
                      h('input', {
                        type: 'number',
                        min: 5000,
                        max: 600000,
                        step: 1,
                        className: 'dsh-sql-input dsh-sql-mono',
                        value: grDraft.execTimeoutMs,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, execTimeoutMs: e.target.value }));
                        },
                      }),
                      h('span', { className: 'dsh-sql-hint' }, t('grExecTimeoutHint'))
                    )
                  ),

                  h(
                    'label',
                    { className: 'dsh-sql-field' },
                    h('span', { className: 'dsh-sql-label' }, t('grRedactMode')),
                    h(
                      'select',
                      {
                        className: 'dsh-sql-select',
                        value: grDraft.redactMode,
                        disabled: !writable || !!busy,
                        onChange: e => {
                          setGrError('');
                          setGrDraft(prev => ({ ...prev, redactMode: e.target.value }));
                        },
                      },
                      h('option', { value: 'off' }, t('grRedactOff')),
                      h('option', { value: 'builtin' }, t('grRedactBuiltin')),
                      h('option', { value: 'custom' }, t('grRedactCustom'))
                    ),
                    grDraft.redactMode === 'builtin'
                      ? h(
                          'span',
                          { className: 'dsh-sql-hint' },
                          t('grRedactBuiltinHint'),
                          h('code', { className: 'dsh-sql-mono' }, BUILTIN_REDACT_PATTERNS.join(', '))
                        )
                      : null
                  ),

                  grDraft.redactMode === 'custom'
                    ? h(
                        'label',
                        { className: 'dsh-sql-field' },
                        h('span', { className: 'dsh-sql-label' }, t('grRedactCustomLabel')),
                        h('textarea', {
                          className: 'dsh-sql-textarea',
                          value: grDraft.redactText,
                          placeholder: t('grRedactCustomPlaceholder'),
                          disabled: !writable || !!busy,
                          onChange: e => {
                            setGrError('');
                            setGrDraft(prev => ({ ...prev, redactText: e.target.value }));
                          },
                        }),
                        h('span', { className: 'dsh-sql-hint' }, t('grRedactCustomHint'))
                      )
                    : null,

                  h(
                    'div',
                    { className: 'dsh-sql-form-footer' },
                    h('span', { className: 'dsh-sql-hint' }, ''),
                    h(
                      'div',
                      { className: 'dsh-sql-actions' },
                      grDirty
                        ? h(
                            'button',
                            {
                              type: 'button',
                              className: 'dsh-sql-btn',
                              disabled: !!busy,
                              onClick: () => {
                                setGrError('');
                                setGrDraft(guardrailsDraftFromSnapshot(snapshot.guardrails));
                              },
                            },
                            t('btnReset')
                          )
                        : null,
                      h(
                        'button',
                        {
                          type: 'submit',
                          className: 'dsh-sql-btn is-primary',
                          disabled: !writable || !!busy,
                        },
                        busy === 'save-guardrails' ? t('btnSaving') : t('btnSaveGuardrails')
                      )
                    )
                  )
                )
              )
            : null,

        surface !== 'bundle' && typeof __stardustUpdatesFooter === 'function'
          ? __stardustUpdatesFooter(React, 'dsh-sql')
          : null
      );
    }

    function SectionPanel(props) {
      return h(SqlSettingsPanel, { ...(props || {}), surface: 'section' });
    }

    function TabPanel(props) {
      return h(SqlSettingsPanel, { ...(props || {}), surface: 'tab' });
    }

    function BundleSummary() {
      const lang = useLocale();
      return h('span', { className: 'dsh-sql-summary' }, textFor('bundleSummary', lang));
    }

    function BundleConfigPanel(props) {
      if (props && props.view === 'summary') {
        return h(BundleSummary, null);
      }
      return h(SqlSettingsPanel, { ...(props || {}), surface: 'bundle' });
    }

    function apply(ctx) {
      if (ctx && typeof ctx.effect === 'function') {
        ctx.effect(() => {
          const service = (typeof ctx.get === 'function' ? ctx.get('locale') : null) || ctx.locale;
          const update = () => {
            currentLang = readLocale(ctx);
            for (const notify of langListeners) {
              try { notify(currentLang); } catch {}
            }
          };
          update();
          return (service && typeof service.subscribe === 'function' ? service.subscribe(update) : null) || (() => {});
        }, 'dsh-sql: locale');

        ctx.effect(() => {
          const style = ensureStyleInjected();
          return () => {
            if (style && typeof style.remove === 'function') {
              try { style.remove(); } catch {}
            }
          };
        }, 'dsh-sql: styles');
      } else {
        currentLang = readLocale(ctx);
      }

      const registerSlot = (slotName, registerFn) => {
        if (!ctx || !ctx.slots || typeof ctx.slots.inject !== 'function' || typeof ctx.slots.register !== 'function') {
          return;
        }
        try {
          ctx.slots.inject(slotName, () => {
            try {
              return registerFn();
            } catch {
              return undefined;
            }
          });
        } catch {
          // Optional slot may not exist on older hosts.
        }
      };

      registerSlot('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'dsh-sql',
        order: 57,
        label: () => textFor('navTitle', readLocale(ctx)),
        inject: () => ({}),
      }, SectionPanel));

      registerSlot('settings.plugins.tab', () => ctx.slots.register({
        name: 'settings.plugins.tab',
        id: 'dsh-sql',
        order: 57,
        label: () => textFor('tabTitle', readLocale(ctx)),
        inject: () => ({}),
      }, TabPanel));

      registerSlot('plugins.bundle.config', () => ctx.slots.register({
        name: 'plugins.bundle.config',
        key: 'dsh-sql',
        inject: () => ({}),
      }, BundleConfigPanel));
    }

    return { apply, inject: ['slots', 'locale'] };
  },
},{"name":"dsh-sql","version":"0.1.0","hasWorkbench":true,"packageVersion":"0.9.6-ptbr.1","label":"Banco de dados","labelEn":"SQL","suiteComponent":true,"sectionIds":["dsh-sql"],"iconData":"data:image/webp;base64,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"}));

/* STARDUSTLC_UPDATE_CLIENT_BODY_END */
})();
