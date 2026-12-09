import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Icon, Sheet, Seg, Stepper, num } from '../ui.jsx';
import { foodEntry, mealEntry, customEntry, logWithUndo, yesterdaysLunch, lastSnack, copyEntry } from '../actions.js';
import { rankRecents, searchItems, servingValues, mealTotals, mealSlotForTime, fmt, fmtG, fmtServings, normalize } from '../lib/calc.js';
import { MEAL_SLOTS, MEAL_LABEL, SERVING_MIN, SERVING_STEP } from '../lib/constants.js';

function Highlight({ text, query }) {
  const q = normalize(query);
  const i = q ? text.toLowerCase().indexOf(q) : -1;
  if (i < 0) return text;
  return <>{text.slice(0, i)}<span className="kf-mark">{text.slice(i, i + q.length)}</span>{text.slice(i + q.length)}</>;
}

/** One result row: "+" logs one serving; tapping the row opens a stepper in place. */
export function ResultRow({ item, expanded, onToggle, onLog, query }) {
  const [servings, setServings] = useState(1);
  const [presetId, setPresetId] = useState(item.food?.presets[0].id);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef(0);
  useEffect(() => () => clearTimeout(addedTimer.current), []);
  // Log, then flash a checkmark (and a light haptic where supported) on the + button.
  const logItem = async (...args) => {
    await onLog(item, ...args);
    navigator.vibrate?.(10);
    setAdded(true);
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setAdded(false), 1200);
  };
  const isMeal = !!item.meal;
  const base = isMeal ? item.totals : servingValues(item.food, presetId, 1);
  const preset = item.food?.presets.find((p) => p.id === presetId);
  const unit = isMeal ? 'meal' : (preset?.name || '').replace(/^1 /, '');
  const kcal = Math.round(base.kcal * servings), prot = base.protein * servings;
  const sub = isMeal
    ? `${item.totals.parts.map((p) => p.food.name).join(' · ')} · ${fmt(base.kcal)} kcal · ${fmtG(base.protein)} g`
    : `${preset.name} · ${fmt(base.kcal)} kcal · ${fmtG(base.protein)} g`;
  if (expanded) {
    return (
      <div className="kf-glass" style={{ padding: '12px 14px 14px', borderColor: 'var(--acc-bd)', background: 'color-mix(in srgb, var(--acc) 8%, transparent)', borderRadius: 20, margin: '4px 0' }}>
        <button type="button" onClick={onToggle} style={{ display: 'flex', width: '100%', gap: 12, alignItems: 'flex-start' }} aria-expanded="true">
          <span className="kf-row-main" style={{ textAlign: 'left' }}>
            <span className="kf-row-name" style={{ display: 'block' }}>{item.name}</span>
            <span className="kf-row-sub" style={{ display: 'block', color: 'var(--c-ink-secondary)' }}>{fmtServings(servings)} {unit} · {fmt(kcal)} kcal · {fmtG(prot)} g</span>
          </span>
          <span className="kf-strong" style={{ fontSize: 19 }}>{fmt(kcal)}<span className="kf-unit">kcal</span></span>
        </button>
        {!isMeal && item.food.presets.length > 1 && (
          <div className="kf-hscroll" style={{ margin: '10px -14px 0', padding: '0 14px' }} role="group" aria-label="Serving">
            {item.food.presets.map((p) => (
              <button key={p.id} type="button" className="kf-fchip" style={{ height: 36, fontSize: 14 }} aria-pressed={p.id === presetId} onClick={() => setPresetId(p.id)}>{p.name}</button>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <Stepper value={servings} onChange={setServings} step={SERVING_STEP} min={SERVING_MIN} unit={unit} format={fmtServings} />
          <button type="button" className="kf-btn" style={{ height: 52, padding: '0 22px' }} onClick={() => logItem(servings, presetId)}><Icon n={added ? 'check' : 'plus'} s={20} w={2.4} />{added ? 'Added' : 'Add'}</button>
        </div>
      </div>
    );
  }
  return (
    <div className="kf-row" style={{ padding: '8px 0 8px 2px' }}>
      <button type="button" className="kf-row-main" style={{ textAlign: 'left', minHeight: 44 }} onClick={onToggle} aria-expanded="false" aria-label={`${item.name}, ${sub}. Adjust amount`}>
        <span className="kf-row-name" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}><Highlight text={item.name} query={query} /></span>
          {isMeal && <span className="kf-chip kf-chip--neutral" style={{ height: 22, fontSize: 11, padding: '0 8px' }}>Saved meal</span>}
        </span>
        <span className="kf-row-sub" style={{ display: 'block' }}>{sub}</span>
      </button>
      <button type="button" className={`kf-plus${added ? ' kf-plus--done' : ''}`} aria-label={added ? `${item.name} added` : `Log ${item.name}`} onClick={() => logItem(1, presetId)}><Icon n={added ? 'check' : 'plus'} s={22} w={2.4} /></button>
    </div>
  );
}

export default function QuickAdd({ data, model, dayKey, todayKey, slot, onClose }) {
  const isFuture = dayKey > todayKey;
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('recents');
  const [mode, setMode] = useState(isFuture ? 'planned' : 'eaten');
  const [open, setOpen] = useState(null);
  const [custom, setCustom] = useState({ name: '', kcal: '', protein: '' });
  const [customSlot, setCustomSlot] = useState(slot || mealSlotForTime(new Date()));
  const [customErr, setCustomErr] = useState('');
  const kcalRef = useRef(null);
  const sheet = useRef(null);
  const [loggedIds, setLoggedIds] = useState([]);
  const [customAdded, setCustomAdded] = useState(false);

  const foods = data.foods.filter((f) => !f.deletedAt);
  const foodsById = useMemo(() => new Map(data.foods.map((f) => [f.id, f])), [data.foods]);
  const meals = data.savedMeals.filter((m) => !m.deletedAt);
  const items = useMemo(() => [
    ...foods.map((f) => ({ key: `f:${f.id}`, name: f.name, food: f })),
    ...meals.map((m) => ({ key: `m:${m.id}`, name: m.name, meal: m, totals: mealTotals(m, foodsById) }))
  ], [data.foods, data.savedMeals]);
  const byKey = useMemo(() => new Map(items.map((i) => [i.key, i])), [items]);
  const recents = useMemo(() => rankRecents(data.entries), [data.entries]);
  const recentScore = useMemo(() => new Map(recents.map((r) => [r.key, r.score])), [recents]);

  let list;
  if (q.trim()) list = searchItems(q, items, recentScore);
  else if (tab === 'recents') {
    list = recents.map((r) => byKey.get(r.key)).filter(Boolean);
    if (list.length < 6) {
      const have = new Set(list.map((i) => i.key));
      const extra = items.filter((i) => i.food && !have.has(i.key)).sort((a, b) => (b.food.isFavourite - a.food.isFavourite) || a.name.localeCompare(b.name));
      list = [...list, ...extra].slice(0, 20);
    }
  } else if (tab === 'meals') list = items.filter((i) => i.meal);
  else list = items.filter((i) => i.food).sort((a, b) => a.name.localeCompare(b.name));

  const ctx = { dayKey, status: mode, slot };
  const lunch = yesterdaysLunch(data.entries, dayKey);
  const snack = lastSnack(data.entries);

  // Entries logged from this sheet that still exist, so Undo lowers the count.
  const live = new Set(data.entries.filter((e) => !e.deletedAt).map((e) => e.id));
  const added = loggedIds.filter((id) => live.has(id)).length;
  const logAndCount = async (list, label) => {
    const recs = await logWithUndo(list, label);
    setLoggedIds((ids) => [...ids, ...recs.map((r) => r.id)]);
  };
  // Stays open so several items can go into one meal; the + button confirms, Undo is on the toast.
  const log = async (item, servings, presetId) => {
    if (item.meal) await logAndCount([mealEntry(item.meal, foodsById, ctx)], item.name);
    else await logAndCount([foodEntry(item.food, presetId, servings, ctx)], item.name);
    setOpen(null);
  };
  const addCustom = async () => {
    const k = num(custom.kcal);
    if (k == null || k <= 0) { setCustomErr('Enter calories.'); kcalRef.current?.focus(); return; }
    if (k > 5000) { setCustomErr('That is more than 5,000 kcal. Check the number.'); return; }
    if (customAdded) return;
    setCustomAdded(true);
    await logAndCount([customEntry({ name: custom.name, kcal: k, protein: num(custom.protein) || 0 }, { ...ctx, slot: customSlot })], custom.name.trim() || 'Custom entry');
    setCustomErr('');
    navigator.vibrate?.(10);
    // A custom entry is a deliberate one-off: show the checkmark, then leave.
    setTimeout(() => sheet.current?.close(), 350);
  };

  return (
    <Sheet ref={sheet} open onClose={onClose} title={isFuture ? 'Plan food' : 'Log food'} tall
      footer={
        <div className="kf-stack" style={{ gap: 10 }}>
          <Seg label="When" options={[['eaten', 'Eat now'], ['planned', 'Plan for later']]} value={mode} onChange={setMode} disabled={{ eaten: isFuture }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
            <span className="kf-micro">Custom entry</span>
            <label className="kf-label t2" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>to
              <select value={customSlot} onChange={(e) => setCustomSlot(e.target.value)} aria-label="Meal for custom entry"
                style={{ background: 'transparent', border: 0, color: 'var(--acc)', fontWeight: 600, fontSize: 13, minHeight: 32 }}>
                {MEAL_SLOTS.map((m) => <option key={m} value={m} style={{ background: '#0A2328' }}>{MEAL_LABEL[m]}</option>)}
              </select>
            </label>
          </div>
          <form style={{ display: 'flex', gap: 8 }} onSubmit={(e) => { e.preventDefault(); addCustom(); }}>
            <div className="kf-input" style={{ flex: 2.2, minWidth: 0 }}><input aria-label="Custom entry name" placeholder="Name" value={custom.name} maxLength={60} enterKeyHint="next" onChange={(e) => setCustom({ ...custom, name: e.target.value })} /></div>
            <div className="kf-input" style={{ flex: 1, minWidth: 0, padding: '0 10px' }}><input ref={kcalRef} aria-label="Custom entry calories" placeholder="kcal" inputMode="numeric" value={custom.kcal} onFocus={(e) => e.target.select()} onChange={(e) => { setCustomErr(''); setCustom({ ...custom, kcal: e.target.value.replace(/[^0-9]/g, '') }); }} /></div>
            <div className="kf-input" style={{ flex: 0.8, minWidth: 0, padding: '0 10px' }}><input aria-label="Custom entry protein grams" placeholder="g" inputMode="decimal" value={custom.protein} onFocus={(e) => e.target.select()} onChange={(e) => setCustom({ ...custom, protein: e.target.value.replace(',', '.').replace(/[^0-9.]/g, '') })} /></div>
            <button type="submit" className="kf-plus kf-plus--white" style={{ width: 48, height: 48 }} aria-label={customAdded ? 'Custom entry added' : 'Add custom entry'}><Icon n={customAdded ? 'check' : 'plus'} s={22} w={2.6} /></button>
          </form>
          {customErr && <div className="kf-err" role="alert" style={{ marginTop: 0 }}><Icon n="alert" s={14} w={2} />{customErr}</div>}
          <button type="button" className="kf-btn kf-btn--block" onClick={() => sheet.current?.close()}>{added ? `Done · ${added} added` : 'Done'}</button>
        </div>
      }>
      <div className="kf-stack">
        <div className="kf-input" style={{ borderRadius: 9999, height: 48, padding: '0 6px 0 16px' }}>
          <Icon n="search" s={20} style={{ color: 'var(--c-ink-secondary)' }} />
          <input type="search" aria-label="Search foods and meals" placeholder="Search foods and meals" value={q} enterKeyHint="search" style={{ fontWeight: 400 }}
            onChange={(e) => { setQ(e.target.value); setOpen(null); }} />
          {q && <button type="button" className="kf-icon" style={{ width: 40, height: 40 }} aria-label="Clear search" onClick={() => setQ('')}><Icon n="x" s={18} /></button>}
        </div>

        {!q.trim() && <>
          <div className="kf-hscroll">
            <button type="button" className="kf-fchip" disabled={!lunch.length} onClick={async () => { await logWithUndo(lunch.map((e) => copyEntry(e, { ...ctx, slot: 'lunch' })), 'Repeated yesterday’s lunch'); sheet.current?.close(); }}>
              <Icon n="repeat" s={17} w={2} />{lunch.length ? 'Repeat yesterday’s lunch' : 'No lunch logged yesterday'}
            </button>
            <button type="button" className="kf-fchip" disabled={!snack} onClick={async () => { await logWithUndo([copyEntry(snack, { ...ctx, slot: 'snacks' })], snack.name); sheet.current?.close(); }}>
              <Icon n="repeat" s={17} w={2} />{snack ? 'Repeat last snack' : 'No snacks logged yet'}
            </button>
          </div>
          <Seg label="Browse" className="kf-seg--tall" options={[['recents', 'Recents'], ['meals', 'Saved meals'], ['foods', 'Foods']]} value={tab} onChange={(t) => { setTab(t); setOpen(null); }} />
        </>}

        {q.trim() && <div className="kf-label t2" style={{ display: 'flex', justifyContent: 'space-between' }}><span>{list.length} {list.length === 1 ? 'match' : 'matches'}</span><span>Recents first</span></div>}

        <div>
          {list.map((item) => (
            <ResultRow key={item.key} item={item} query={q} expanded={open === item.key} onToggle={() => setOpen(open === item.key ? null : item.key)} onLog={log} />
          ))}
          {!list.length && !q.trim() && <p className="t3" style={{ textAlign: 'center' }}>{tab === 'meals' ? 'No saved meals yet. Make one from Foods.' : 'Nothing here yet.'}</p>}
        </div>

        {q.trim() && (
          <button type="button" className="kf-glass" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 52, padding: '0 14px', borderRadius: 16, boxShadow: 'none' }}
            onClick={() => { setCustom({ ...custom, name: q.trim() }); setQ(''); setTimeout(() => kcalRef.current?.focus(), 0); }}>
            <span>Not here? Add “{q.trim()}” as a custom entry</span><Icon n="chevR" s={18} />
          </button>
        )}
      </div>
    </Sheet>
  );
}
