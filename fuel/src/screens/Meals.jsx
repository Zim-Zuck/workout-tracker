import React, { useMemo, useState } from 'react';
import { saveMeal, deleteMeal, notify } from '../store.js';
import { Icon, NavHead, Seg, Sheet, Stepper, TextField } from '../ui.jsx';
import { mealEntry, logWithUndo } from '../actions.js';
import { mealTotals, servingValues, searchItems, fmt, fmtG, fmtServings } from '../lib/calc.js';
import { SERVING_MIN, SERVING_STEP } from '../lib/constants.js';
import { go } from '../App.jsx';

const useFoodsById = (data) => useMemo(() => new Map(data.foods.map((f) => [f.id, f])), [data.foods]);

export function SavedMeals({ data, todayKey }) {
  const byId = useFoodsById(data);
  const meals = data.savedMeals.filter((m) => !m.deletedAt).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="kf-stack">
      <NavHead back="#/foods" backLabel="Foods" title="Saved meals" right={<a href="#/meals/new" className="kf-icon" style={{ color: 'var(--acc)' }} aria-label="New saved meal"><Icon n="plus" s={24} w={2.2} /></a>} />
      {meals.length ? (
        <div className="kf-glass kf-list">
          {meals.map((m) => {
            const t = mealTotals(m, byId);
            return (
              <div key={m.id} className="kf-row" style={{ paddingRight: 10, alignItems: 'center' }}>
                <a href={`#/meals/${m.id}`} className="kf-row-main" style={{ textDecoration: 'none', padding: '6px 0' }}>
                  <span className="kf-strong" style={{ display: 'block' }}>{m.name}</span>
                  <span className="kf-row-sub" style={{ display: 'block' }}>{t.parts.map((p) => p.food.name).join(' · ') || 'No foods'}</span>
                  <span className="kf-label t2" style={{ display: 'block', marginTop: 2 }}><b className="kf-strong" style={{ color: 'var(--c-ink)' }}>{fmt(t.kcal)} kcal</b> · {fmtG(t.protein)} g protein</span>
                </a>
                <button type="button" className="kf-plus" aria-label={`Log ${m.name} now`} disabled={!t.parts.length}
                  onClick={() => logWithUndo([mealEntry(m, byId, { dayKey: todayKey, status: 'eaten' })], m.name)}><Icon n="plus" s={22} w={2.4} /></button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="kf-glass kf-empty">
          <span className="kf-empty-icon"><Icon n="bookmark" s={24} w={2} /></span>
          <h2 className="kf-h" style={{ fontSize: 20 }}>No saved meals</h2>
          <p className="t2" style={{ margin: 0, fontSize: 15 }}>Group the foods you eat together, then log them in one tap.</p>
          <a href="#/meals/new" className="kf-btn" style={{ textDecoration: 'none' }}><Icon n="plus" s={20} w={2.2} />New saved meal</a>
        </div>
      )}
      <p className="kf-label t3" style={{ textAlign: 'center', margin: '4px 0 0' }}>Tap “+” to log a meal in one tap, or tap the row to open it.</p>
    </div>
  );
}

function ItemServingSheet({ item, food, onSave, onClose }) {
  const [servings, setServings] = useState(item.servings);
  const [presetId, setPresetId] = useState(item.presetId || food.presets[0].id);
  const v = servingValues(food, presetId, servings);
  return (
    <Sheet open onClose={onClose} title={food.name} labelHidden={false}
      footer={<button type="button" className="kf-btn kf-btn--block" onClick={() => { onSave({ ...item, servings, presetId }); onClose(); }}>Done</button>}>
      <div className="kf-stack-lg">
        {food.presets.length > 1 && <Seg label="Serving" options={food.presets.map((p) => [p.id, p.name])} value={presetId} onChange={setPresetId} />}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Stepper value={servings} onChange={setServings} step={SERVING_STEP} min={SERVING_MIN} format={fmtServings} />
          <div style={{ textAlign: 'right' }}><div className="kf-strong" style={{ fontSize: 22 }}>{fmt(v.kcal)}<span className="kf-unit" style={{ fontSize: 13 }}>kcal</span></div><div className="kf-label t2">{fmtG(v.protein)} g</div></div>
        </div>
      </div>
    </Sheet>
  );
}

function ContainsList({ items, byId, onTap, onRemove }) {
  return (
    <div className="kf-glass kf-list">
      {items.map((it, i) => {
        const food = byId.get(it.foodId);
        if (!food || food.deletedAt) return null;
        const v = servingValues(food, it.presetId, it.servings);
        return (
          <div key={i} className="kf-row" style={{ paddingRight: onRemove ? 4 : 12 }}>
            <button type="button" style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 12, minWidth: 0, minHeight: 44 }} onClick={() => onTap(i)} aria-label={`${food.name}, ${v.servingLabel}. Change serving`}>
              <span className="kf-row-main" style={{ textAlign: 'left' }}>
                <span className="kf-row-name" style={{ display: 'block' }}>{food.name}</span>
                <span className="kf-row-sub" style={{ display: 'block' }}>{v.servingLabel}</span>
              </span>
              <span className="kf-row-nums">
                <span className="kf-strong" style={{ display: 'block' }}>{fmt(v.kcal)}<span className="kf-unit">kcal</span></span>
                <span className="kf-label t2" style={{ display: 'block', marginTop: 2 }}>{fmtG(v.protein)} g</span>
              </span>
              {!onRemove && <span className="t3"><Icon n="chevR" s={18} w={2} /></span>}
            </button>
            {onRemove && <button type="button" className="kf-icon" aria-label={`Remove ${food.name}`} onClick={() => onRemove(i)}><Icon n="x" s={18} /></button>}
          </div>
        );
      })}
    </div>
  );
}

export function MealDetail({ data, id, todayKey }) {
  const byId = useFoodsById(data);
  const meal = data.savedMeals.find((m) => m.id === id && !m.deletedAt);
  const [items, setItems] = useState(meal?.items || []);
  const [mode, setMode] = useState('eaten');
  const [tap, setTap] = useState(null);
  if (!meal) return <div className="kf-stack"><NavHead back="#/meals" backLabel="Saved meals" title="" /><p className="t2">This meal no longer exists.</p></div>;
  const t = mealTotals({ ...meal, items }, byId);
  const changed = JSON.stringify(items) !== JSON.stringify(meal.items);
  return (
    <div className="kf-stack-lg" style={{ paddingBottom: 120 }}>
      <NavHead back="#/meals" backLabel="Saved meals" title="" right={<a href={`#/meals/${id}/edit`} className="kf-icon" aria-label="Edit saved meal"><Icon n="pencil" s={22} /></a>} />
      <div style={{ marginTop: -12 }}>
        <h1 className="kf-h">{meal.name}</h1>
        <p className="t2" style={{ margin: '4px 0 0', fontSize: 15 }}>{t.parts.map((p) => p.food.name).join(', ')}</p>
      </div>
      <section className="kf-hero" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '16px 20px' }}>
        <div><div className="kf-micro">Calories</div><div style={{ marginTop: 6 }}><span className="kf-display" style={{ fontSize: 34 }}>{fmt(t.kcal)}</span><span className="kf-unit" style={{ fontSize: 13 }}>kcal</span></div></div>
        <div style={{ borderLeft: '1px solid var(--c-hairline)', paddingLeft: 20 }}><div className="kf-micro">Protein</div><div style={{ marginTop: 6 }}><span className="kf-display" style={{ fontSize: 34 }}>{fmtG(t.protein)}</span><span className="kf-unit" style={{ fontSize: 13 }}>g</span></div></div>
      </section>
      <section>
        <h2 className="kf-micro" style={{ margin: '0 4px 8px' }}>Contains</h2>
        <ContainsList items={items} byId={byId} onTap={setTap} />
        <p className="kf-label t3" style={{ margin: '8px 4px 0' }}>{changed ? 'Changed for this meal only. ' : ''}Tap a food to change its serving for this meal only.</p>
      </section>
      <div className="kf-stickyfoot">
        <div className="kf-stickyfoot-in kf-stack">
          <Seg label="When" options={[['eaten', 'Eat now'], ['planned', 'Plan for later']]} value={mode} onChange={setMode} />
          <button type="button" className="kf-btn kf-btn--block" disabled={!t.parts.length} onClick={async () => {
            await logWithUndo([mealEntry(meal, byId, { dayKey: todayKey, status: mode, items })], meal.name);
            go('#/');
          }}><Icon n="plus" s={20} w={2.4} />Log this meal</button>
        </div>
      </div>
      {tap != null && <ItemServingSheet item={items[tap]} food={byId.get(items[tap].foodId)} onClose={() => setTap(null)}
        onSave={(it) => setItems(items.map((x, i) => (i === tap ? it : x)))} />}
    </div>
  );
}

function FoodPicker({ foods, onPick, onClose }) {
  const [q, setQ] = useState('');
  const list = q.trim() ? searchItems(q, foods.map((f) => ({ key: f.id, name: f.name, food: f }))).map((r) => r.food) : [...foods].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <Sheet open onClose={onClose} title="Add a food" tall labelHidden={false}>
      <div className="kf-input" style={{ borderRadius: 9999, marginBottom: 8 }}>
        <Icon n="search" s={20} style={{ color: 'var(--c-ink-secondary)' }} />
        <input type="search" aria-label="Search foods" placeholder="Search foods" value={q} autoFocus style={{ fontWeight: 400 }} onChange={(e) => setQ(e.target.value)} />
      </div>
      {list.map((f) => (
        <button key={f.id} type="button" className="kf-row" onClick={() => { onPick(f); onClose(); }}>
          <span className="kf-row-main"><span className="kf-row-name" style={{ display: 'block' }}>{f.name}</span><span className="kf-row-sub" style={{ display: 'block' }}>{f.presets[0].name} · {fmt(f.baseKcal)} kcal · {fmtG(f.baseProtein)} g</span></span>
          <span className="kf-acc"><Icon n="plus" s={20} w={2.4} /></span>
        </button>
      ))}
    </Sheet>
  );
}

export function MealEdit({ data, id }) {
  const byId = useFoodsById(data);
  const meal = id ? data.savedMeals.find((m) => m.id === id && !m.deletedAt) : null;
  const [name, setName] = useState(meal?.name || '');
  const [items, setItems] = useState(meal?.items.filter((it) => byId.get(it.foodId) && !byId.get(it.foodId).deletedAt) || []);
  const [picking, setPicking] = useState(false);
  const [tap, setTap] = useState(null);
  const [tried, setTried] = useState(false);
  const foods = data.foods.filter((f) => !f.deletedAt);
  const t = mealTotals({ items }, byId);
  const err = !name.trim() ? 'Give it a name.' : !items.length ? 'Add at least one food.' : null;
  const back = meal ? `#/meals/${meal.id}` : '#/meals';
  const save = async () => {
    setTried(true);
    if (err) return;
    const rec = await saveMeal({ ...(meal || {}), name: name.trim(), items });
    notify(meal ? 'Saved meal updated' : 'Saved meal added');
    go(`#/meals/${rec.id}`);
  };
  return (
    <div className="kf-stack-lg" style={{ paddingBottom: 60 }}>
      <NavHead back={back} backLabel={meal ? meal.name.slice(0, 14) : 'Saved meals'} title={meal ? 'Edit meal' : 'New meal'} />
      <TextField label="Name" value={name} onChange={setName} placeholder="Usual dinner" autoFocus={!meal} error={tried && !name.trim() && 'Give it a name.'} />
      <section>
        <h2 className="kf-micro" style={{ margin: '0 4px 8px' }}>Contains · {fmt(t.kcal)} kcal · {fmtG(t.protein)} g</h2>
        {items.length > 0 && <ContainsList items={items} byId={byId} onTap={setTap} onRemove={(i) => setItems(items.filter((_, j) => j !== i))} />}
        <button type="button" className="kf-btn2 kf-btn2--block" style={{ marginTop: 10 }} onClick={() => setPicking(true)}><Icon n="plus" s={18} w={2.4} />Add food</button>
        {tried && err && <div className="kf-err"><Icon n="alert" s={14} w={2} />{err}</div>}
      </section>
      <div className="kf-stickyfoot">
        <div className="kf-stickyfoot-in" style={{ display: 'flex', gap: 12 }}>
          {meal && <button type="button" className="kf-btn-danger" onClick={async () => { go('#/meals'); await deleteMeal(meal.id); }}><Icon n="trash" s={18} w={2} />Delete</button>}
          <button type="button" className="kf-btn" style={{ flex: 1 }} onClick={save}>{meal ? 'Save changes' : 'Save meal'}</button>
        </div>
      </div>
      {picking && <FoodPicker foods={foods} onClose={() => setPicking(false)} onPick={(f) => setItems([...items, { foodId: f.id, presetId: f.presets[0].id, servings: 1 }])} />}
      {tap != null && <ItemServingSheet item={items[tap]} food={byId.get(items[tap].foodId)} onClose={() => setTap(null)} onSave={(it) => setItems(items.map((x, i) => (i === tap ? it : x)))} />}
    </div>
  );
}
