// Kun Fuel UI primitives. Icon paths are taken from the Kun Fuel design files.
import React, { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef } from 'react';

const P = (...d) => d.map((x, i) => <path key={i} d={x} />);
const ICONS = {
  plus: P('M12 5v14', 'M5 12h14'), minus: P('M5 12h14'), check: P('M20 6 9 17l-5-5'), x: P('M18 6 6 18', 'M6 6l12 12'),
  chevR: P('m9 18 6-6-6-6'), chevL: P('m15 18-6-6 6-6'), chevD: P('m6 9 6 6 6-6'),
  search: <><circle cx="11" cy="11" r="8" />{P('m21 21-4.3-4.3')}</>,
  sliders: P('M21 4h-7', 'M10 4H3', 'M21 12h-9', 'M8 12H3', 'M21 20h-5', 'M12 20H3', 'M14 2v4', 'M8 10v4', 'M16 18v4'),
  calcheck: <><rect x="3" y="4" width="18" height="18" rx="2" />{P('M16 2v4', 'M8 2v4', 'M3 10h18', 'm9 16 2 2 4-4')}</>,
  bars: P('M12 20V10', 'M18 20V4', 'M6 20v-4'),
  scale: <><rect x="3" y="3" width="18" height="18" rx="5" />{P('M8.5 9.5a5 5 0 0 1 7 0', 'M12 14l1.8-3.2')}</>,
  utensils: P('M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2', 'M7 2v20', 'M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7'),
  star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
  trash: P('M3 6h18', 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6', 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2'),
  pencil: P('M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z'),
  up: P('M12 19V5', 'm5 12 7-7 7 7'), down: P('M12 5v14', 'm19 12-7 7-7-7'),
  dash: <circle cx="12" cy="12" r="9" strokeDasharray="3 3.6" />,
  half: <><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18Z" style={{ fill: 'currentColor' }} /></>,
  dot: <circle cx="12" cy="12" r="4" style={{ fill: 'currentColor' }} />,
  clock: <><circle cx="12" cy="12" r="9" />{P('M12 7v5l3 2')}</>,
  repeat: P('m17 2 4 4-4 4', 'M3 11v-1a4 4 0 0 1 4-4h14', 'm7 22-4-4 4-4', 'M21 13v1a4 4 0 0 1-4 4H3'),
  info: <><circle cx="12" cy="12" r="10" />{P('M12 16v-4', 'M12 8h.01')}</>,
  alert: P('M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z', 'M12 9v4', 'M12 17h.01'),
  dumbbell: P('M6.5 6.5v11', 'M17.5 6.5v11', 'M3.5 9v6', 'M20.5 9v6', 'M6.5 12h11'),
  moon: P('M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'),
  download: P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5', 'M12 15V3'),
  upload: P('M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm17 8-5-5-5 5', 'M12 3v12'),
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" />{P('M8 11V7a4 4 0 0 1 8 0v4')}</>,
  bookmark: P('m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'),
  heart: P('M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z'),
  shield: P('M20 13c0 5-3.5 7.5-7.7 8.9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z', 'm9 12 2 2 4-4'),
  pkg: P('m7.5 4.3 9 5.2', 'M21 8v8l-9 5-9-5V8l9-5z', 'M3.3 7 12 12l8.7-5', 'M12 22V12'),
  cookie: <><circle cx="12" cy="12" r="9" />{P('M8.5 9h.01', 'M15 8.5h.01', 'M10 14.5h.01', 'M14.5 14h.01')}</>,
  target: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
  checkc: <><circle cx="12" cy="12" r="10" />{P('m9 12 2 2 4-4')}</>,
  undo: P('M3 7v6h6', 'M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13'),
  layout: <><rect x="3" y="3" width="18" height="18" rx="2" />{P('M3 9h18', 'M9 21V9')}</>
};

export function Icon({ n, s = 20, w = 1.8, style, className, fill }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" style={{ flex: 'none', display: 'block', ...style }} className={className}>
      {ICONS[n]}
    </svg>
  );
}

// ---------- Status ----------

export const HERO = {
  onTrack: { label: 'On track', icon: 'check', tone: 'ok' },
  approaching: { label: 'Approaching', icon: 'alert', tone: 'warn' },
  over: { label: 'Over target', icon: 'up', tone: 'over' }
};
export const DAY = {
  onTarget: { icon: 'check', label: 'On target' },
  under: { icon: 'down', label: 'Under' },
  over: { icon: 'up', label: 'Over' },
  partial: { icon: 'half', label: 'Partial' },
  notLogged: { icon: 'dash', label: 'Not logged' },
  future: { icon: 'dash', label: 'Upcoming' }
};

export function Chip({ tone = 'neutral', icon, children, style }) {
  return <span className={`kf-chip kf-chip--${tone}`} style={{ paddingLeft: icon ? 8 : 12, ...style }}>{icon && <Icon n={icon} s={15} w={2.2} />}{children}</span>;
}

export function StatusDot({ status, today, selected, size = 32 }) {
  if (today) return <span className={`kf-dot kf-dot--today${selected ? ' kf-dot--sel' : ''}`} style={{ width: size, height: size }}><Icon n="dot" s={12} /></span>;
  const d = DAY[status];
  return (
    <span className={`kf-dot kf-dot--${status}${selected ? ' kf-dot--sel' : ''}`} style={{ width: size, height: size }}>
      <Icon n={d.icon} s={size * 0.5} w={status === 'partial' || status === 'notLogged' || status === 'future' ? 1.8 : 2.4} />
    </span>
  );
}

// ---------- Bars ----------

export function Bar({ pct, planned = 0, color = 'var(--acc)', h = 8, label }) {
  const p = Math.max(0, Math.min(100, pct));
  const pl = Math.max(0, Math.min(100 - p, planned));
  return (
    <div className="kf-bar" style={{ height: h, '--bc': color }} role="img" aria-label={label}>
      <i style={{ width: `${p}%` }} />
      {pl > 0 && <b style={{ left: `${p}%`, width: `${pl}%` }} />}
    </div>
  );
}

/** Ring hero: eaten fill plus thin planned arc. Over: full coral ring. */
export function Ring({ eaten, planned, target, over, size = 188, stroke = 14 }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, m = size / 2;
  const e = Math.min(1, target ? eaten / target : 0);
  const p = Math.min(1 - e, target ? planned / target : 0);
  const arc = (from, to, color, w = stroke, op = 1, cap = 'round') => (
    <circle cx={m} cy={m} r={r} fill="none" stroke={color} strokeWidth={w} strokeLinecap={cap}
      strokeDasharray={`${Math.max(0.1, (to - from) * c)} ${c}`} strokeDashoffset={-from * c} opacity={op} />
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={m} cy={m} r={r} fill="none" stroke="var(--track)" strokeWidth={stroke} />
      {over ? arc(0, 1, 'var(--over)') : <>
        {eaten > 0 && arc(0, e, 'var(--acc)')}
        {p > 0 && arc(e, e + p, 'var(--acc)', 6, 0.5, 'butt')}
      </>}
    </svg>
  );
}

// ---------- Form controls ----------

/** Numeric input: select-all on focus, Enter submits, decimal keyboard. */
export function NumField({ label, value, onChange, unit, decimal = true, placeholder, error, onEnter, id: idIn, autoFocus, inputRef, min, max, ariaLabel, style }) {
  const gen = useId();
  const id = idIn || gen;
  return (
    <div style={style}>
      {label && <label className="kf-field-label" htmlFor={id}>{label}</label>}
      <div className="kf-input" data-invalid={!!error}>
        <input id={id} ref={inputRef} type="text" inputMode={decimal ? 'decimal' : 'numeric'} enterKeyHint="done" autoComplete="off"
          value={value ?? ''} placeholder={placeholder} aria-label={ariaLabel} aria-invalid={!!error} autoFocus={autoFocus}
          aria-describedby={error ? `${id}-err` : undefined} min={min} max={max}
          onFocus={(e) => e.target.select()}
          onChange={(e) => onChange(e.target.value.replace(',', '.').replace(decimal ? /[^0-9.]/g : /[^0-9]/g, ''))}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }} />
        {unit && <span className="kf-input-unit">{unit}</span>}
      </div>
      {error && <div className="kf-err" id={`${id}-err`}><Icon n="alert" s={14} w={2} />{error}</div>}
    </div>
  );
}

export function TextField({ label, value, onChange, placeholder, error, onEnter, autoFocus, ariaLabel, style, maxLength = 60 }) {
  const id = useId();
  return (
    <div style={style}>
      {label && <label className="kf-field-label" htmlFor={id}>{label}</label>}
      <div className="kf-input" data-invalid={!!error}>
        <input id={id} type="text" value={value} placeholder={placeholder} aria-label={ariaLabel} autoFocus={autoFocus} maxLength={maxLength}
          autoComplete="off" enterKeyHint="done" aria-invalid={!!error}
          onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); onEnter?.(); } }} />
      </div>
      {error && <div className="kf-err"><Icon n="alert" s={14} w={2} />{error}</div>}
    </div>
  );
}

export const num = (s) => (s === '' || s == null || Number.isNaN(Number(s)) ? null : Number(s));

export function Stepper({ value, onChange, step = 0.5, min = 0.5, max = 99, unit, label = 'servings', format = (v) => v }) {
  const dec = () => onChange(Math.max(min, Math.round((value - step) * 100) / 100));
  const inc = () => onChange(Math.min(max, Math.round((value + step) * 100) / 100));
  return (
    <div className="kf-stepper" role="group" aria-label={label}>
      <button type="button" onClick={dec} disabled={value <= min} aria-label={`Less ${label}`}><Icon n="minus" s={18} w={2.4} /></button>
      <span className="kf-stepper-val" aria-live="polite">{format(value)}{unit && <span className="kf-unit" style={{ fontSize: 13 }}>{unit}</span>}</span>
      <button type="button" onClick={inc} disabled={value >= max} aria-label={`More ${label}`}><Icon n="plus" s={18} w={2.4} /></button>
    </div>
  );
}

export function Seg({ options, value, onChange, label, className = '', disabled = {} }) {
  return (
    <div className={`kf-seg ${className}`} role="group" aria-label={label}>
      {options.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={value === v} disabled={!!disabled[v]} onClick={() => onChange(v)}>{l}</button>
      ))}
    </div>
  );
}

export function ToggleRow({ on, onChange, title, sub, icon, iconOn, height = 60 }) {
  return (
    <button type="button" role="switch" aria-checked={!!on} className="kf-togrow" style={{ minHeight: height }} onClick={() => onChange(!on)}>
      {icon && <span style={{ color: on ? 'var(--acc)' : 'var(--c-ink-secondary)' }}><Icon n={icon} s={22} w={2} fill={on && iconOn ? 'currentColor' : undefined} /></span>}
      <span className="kf-row-main" style={{ textAlign: 'left' }}>
        <span className="kf-strong" style={{ display: 'block' }}>{title}</span>
        {sub && <span className="kf-row-sub" style={{ display: 'block' }}>{sub}</span>}
      </span>
      <span className="kf-toggle" aria-hidden="true" />
    </button>
  );
}

// ---------- Sheet (dialog) ----------

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

const CLOSE_MS = 250;           // enter, exit and spring-back all share this
const DISMISS_FRACTION = 0.25;  // dragged past this share of the height: dismiss
const DISMISS_VELOCITY = 0.5;   // px/ms: a flick down dismisses at any distance
const DRAG_SLOP = 6;            // px before a touch is read as a drag or a scroll

// Several sheets can stack; the page unlocks only when the last one closes.
let scrollLocks = 0;
let scrollBefore = '';
function lockScroll() {
  if (scrollLocks++ === 0) { scrollBefore = document.body.style.overflow; document.body.style.overflow = 'hidden'; }
}
function unlockScroll() {
  if (--scrollLocks === 0) document.body.style.overflow = scrollBefore;
}

/** Bottom sheet. Closes by Escape, backdrop tap, swipe down (handle, header
 *  area, or the list when it is scrolled to the top) or `ref.current.close()`.
 *  Every route plays the exit animation, then calls `onClose`. */
export const Sheet = forwardRef(function Sheet({ open, onClose, title, children, footer, tall, labelHidden = true }, handle) {
  const sheetRef = useRef(null);
  const scrimRef = useRef(null);
  const closing = useRef(false);
  const closeTimer = useRef(0);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const titleId = useId();

  const close = useCallback(() => {
    const el = sheetRef.current, scrim = scrimRef.current;
    if (!el || closing.current) return;
    closing.current = true;
    // Drop the keyboard first so the layout is settled before the sheet slides away.
    const a = document.activeElement;
    if (a && el.contains(a) && a.matches('input, select, textarea')) a.blur();
    el.style.transition = `transform ${CLOSE_MS}ms ease-out`;
    scrim.style.transition = `opacity ${CLOSE_MS}ms ease-out`;
    el.style.transform = 'translate3d(0, 100%, 0)';
    scrim.style.opacity = '0';
    closeTimer.current = setTimeout(() => onCloseRef.current(), CLOSE_MS);
  }, []);
  useImperativeHandle(handle, () => ({ close }), [close]);

  // Focus, Escape, focus trap, scroll lock.
  useEffect(() => {
    if (!open) return;
    closing.current = false;
    const prev = document.activeElement;
    const el = sheetRef.current;
    const first = el?.querySelector('[autofocus]') || el?.querySelector(FOCUSABLE);
    first?.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab' || !el) return;
      const f = [...el.querySelectorAll(FOCUSABLE)].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    lockScroll();
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener('keydown', onKey);
      unlockScroll();
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  // Swipe down to dismiss. Touch drives the whole sheet; a mouse drags the handle only.
  useEffect(() => {
    if (!open) return;
    const el = sheetRef.current, scrim = scrimRef.current;
    let g = null;
    const begin = (x, y, target) => {
      if (closing.current || target.closest('input[type="range"]')) return;
      const body = target.closest('.kf-sheet-body');
      g = { x, y, y0: y, dy: 0, mode: 'pending', atTop: !body || body.scrollTop <= 0, samples: [] };
    };
    const move = (x, y, e) => {
      if (!g || g.mode === 'ignore') return;
      if (g.mode === 'pending') {
        const dx = x - g.x, dy = y - g.y;
        if (Math.abs(dx) < DRAG_SLOP && Math.abs(dy) < DRAG_SLOP) return;
        // Only a mostly-vertical pull down, from the top of the list, moves the sheet.
        g.mode = g.atTop && dy > 0 && Math.abs(dy) > Math.abs(dx) ? 'drag' : 'ignore';
        if (g.mode === 'ignore') return;
        g.y0 = y;
        el.style.transition = 'none';
        scrim.style.transition = 'none';
      }
      if (e.cancelable) e.preventDefault();
      const now = performance.now();
      g.dy = Math.max(0, y - g.y0);
      g.samples.push({ y, t: now });
      while (g.samples.length > 1 && now - g.samples[0].t > 100) g.samples.shift();
      el.style.transform = `translate3d(0, ${g.dy}px, 0)`;
      scrim.style.opacity = String(1 - Math.min(1, g.dy / el.offsetHeight));
    };
    const end = () => {
      const d = g; g = null;
      if (!d || d.mode !== 'drag') return;
      const [a, z] = [d.samples[0], d.samples[d.samples.length - 1]];
      const v = z && a && z.t > a.t ? (z.y - a.y) / (z.t - a.t) : 0;
      if (d.dy > el.offsetHeight * DISMISS_FRACTION || v > DISMISS_VELOCITY) { close(); return; }
      el.style.transition = `transform ${CLOSE_MS}ms ease-out`;
      scrim.style.transition = `opacity ${CLOSE_MS}ms ease-out`;
      el.style.transform = '';
      scrim.style.opacity = '';
    };
    const onTouchStart = (e) => { const t = e.touches[0]; if (e.touches.length === 1) begin(t.clientX, t.clientY, e.target); else g = null; };
    const onTouchMove = (e) => { const t = e.touches[0]; move(t.clientX, t.clientY, e); };
    const onPointerDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !e.target.closest('.kf-grab')) return;
      e.preventDefault();
      begin(e.clientX, e.clientY, e.target);
      const onMove = (m) => move(m.clientX, m.clientY, m);
      const onUp = () => { window.removeEventListener('pointermove', onMove); end(); };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp, { once: true });
    };
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    el.addEventListener('pointerdown', onPointerDown);
    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', end);
      el.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, close]);

  if (!open) return null;
  return (
    <>
      <div ref={scrimRef} className="kf-scrim" onClick={close} aria-hidden="true" />
      <div ref={sheetRef} className={`kf-sheet${tall ? ' kf-sheet--tall' : ''}`} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="kf-grab" />
        <h2 id={titleId} className={labelHidden ? 'kf-sr' : 'kf-h'} style={labelHidden ? undefined : { padding: '4px 16px 0' }}>{title}</h2>
        <div className="kf-sheet-body">{children}</div>
        {footer && <div className="kf-sheet-foot">{footer}</div>}
      </div>
    </>
  );
});

// ---------- Misc ----------

export function NavHead({ back, backLabel, title, right }) {
  return (
    <header className="kf-navhead">
      <a className="kf-back" href={back}><Icon n="chevL" s={24} w={2} />{backLabel}</a>
      <h1 className="kf-navtitle" style={{ margin: 0 }}>{title}</h1>
      <div>{right}</div>
    </header>
  );
}

export function Empty({ icon, title, children, action }) {
  return (
    <div className="kf-empty">
      <span className="kf-empty-icon"><Icon n={icon} s={24} w={2} /></span>
      <h2 className="kf-h" style={{ fontSize: 20 }}>{title}</h2>
      <p className="t2" style={{ margin: 0, fontSize: 15 }}>{children}</p>
      {action}
    </div>
  );
}
