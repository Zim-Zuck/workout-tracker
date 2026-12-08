import React, { useState } from 'react';
import { saveFood, deleteFood, notify } from '../store.js';
import { Icon, NavHead, NumField, TextField, ToggleRow, Sheet, num } from '../ui.jsx';
import { fmt, fmtG, round1 } from '../lib/calc.js';
import { go } from '../App.jsx';
import { uid } from '../store.js';

function PresetSheet({ preset, isBase, base, onSave, onDelete, onClose }) {
  const [name, setName] = useState(preset.name);
  const [mult, setMult] = useState(String(preset.multiplier));
  const m = isBase ? 1 : num(mult);
  const err = !name.trim() ? 'Give it a name.' : !m || m <= 0 || m > 20 ? 'Enter a multiplier between 0.05 and 20.' : null;
  const save = () => { if (!err) { onSave({ ...preset, name: name.trim(), multiplier: m }); onClose(); } };
  return (
    <Sheet open onClose={onClose} title={isBase ? 'Base serving' : 'Serving preset'} labelHidden={false}
      footer={<button type="button" className="kf-btn kf-btn--block" disabled={!!err} onClick={save}>Save</button>}>
      <div className="kf-stack-lg">
        <TextField label="Name" value={name} onChange={setName} placeholder="1 cup" autoFocus onEnter={save} />
        {!isBase && <NumField label="Multiplier of the base serving" value={mult} onChange={setMult} unit="×" onEnter={save} />}
        {m > 0 && <p className="t2" style={{ margin: 0 }}>{fmt(base.kcal * m)} kcal · {fmtG(base.protein * m)} g</p>}
        {!isBase && <button type="button" className="kf-link" style={{ color: 'var(--over)', alignSelf: 'flex-start', gap: 8 }} onClick={() => { onDelete(); onClose(); }}><Icon n="trash" s={18} w={2} />Remove preset</button>}
      </div>
    </Sheet>
  );
}

export default function FoodEdit({ data, id }) {
  const existing = id ? data.foods.find((f) => f.id === id && !f.deletedAt) : null;
  const [f, setF] = useState(() => existing
    ? { ...existing, kcal: String(existing.baseKcal), protein: String(existing.baseProtein) }
    : { name: '', kcal: '', protein: '', presets: [{ id: 'base', name: '1 serving', multiplier: 1 }], isFilling: false, isFavourite: false, isSnack: false, isPackaged: false });
  const [tried, setTried] = useState(false);
  const [editing, setEditing] = useState(null); // preset id or 'new'
  if (id && !existing) return <div className="kf-stack"><NavHead back="#/foods" backLabel="Foods" title="Edit food" /><p className="t2">This food no longer exists.</p></div>;

  const up = (k) => (v) => setF((x) => ({ ...x, [k]: v }));
  const kcal = num(f.kcal), prot = num(f.protein);
  const errs = {
    name: !f.name.trim() && 'Give it a name.',
    kcal: (kcal == null || kcal < 0 || kcal > 5000) && 'Enter calories per serving (0–5,000).',
    protein: (prot == null || prot < 0 || prot > 300) && 'Enter protein per serving (0–300 g).'
  };
  const ok = !errs.name && !errs.kcal && !errs.protein;
  const base = { kcal: kcal || 0, protein: prot || 0 };

  const save = async () => {
    setTried(true);
    if (!ok) return;
    const { kcal: _k, protein: _p, ...rest } = f;
    await saveFood({ ...rest, name: f.name.trim(), baseKcal: Math.round(kcal), baseProtein: round1(prot), isEstimate: false });
    notify(existing ? 'Food saved' : 'Food added');
    go('#/foods');
  };
  const remove = async () => { go('#/foods'); await deleteFood(existing.id); };
  const setPreset = (p) => setF((x) => ({ ...x, presets: x.presets.some((q) => q.id === p.id) ? x.presets.map((q) => (q.id === p.id ? p : q)) : [...x.presets, p] }));

  return (
    <div className="kf-stack-lg" style={{ paddingBottom: 60 }}>
      <NavHead back="#/foods" backLabel="Foods" title={existing ? 'Edit food' : 'New food'}
        right={existing && <button type="button" className="kf-icon" style={{ color: 'var(--over)' }} aria-label="Delete food" onClick={remove}><Icon n="trash" s={22} w={2} /></button>} />

      {existing?.isEstimate && (
        <div className="kf-inset kf-note" style={{ marginTop: -8 }}><Icon n="info" s={18} style={{ color: 'var(--warn)', marginTop: 1 }} /><span>Estimate: edit to match your portion. Saving clears this note.</span></div>
      )}

      <TextField label="Name" value={f.name} onChange={up('name')} placeholder="Beef stew" error={tried && errs.name} autoFocus={!existing} />
      <div className="kf-grid2">
        <NumField label="Calories per serving" unit="kcal" decimal={false} value={f.kcal} onChange={up('kcal')} error={(tried || f.kcal !== '') && errs.kcal} onEnter={save} />
        <NumField label="Protein per serving" unit="g" value={f.protein} onChange={up('protein')} error={(tried || f.protein !== '') && errs.protein} onEnter={save} />
      </div>

      <section>
        <h2 className="kf-micro" style={{ margin: '0 4px 8px' }}>Serving presets</h2>
        <div className="kf-glass kf-list">
          {f.presets.map((p, i) => (
            <div key={p.id} className="kf-row" style={{ paddingRight: 6 }}>
              <span className="kf-row-main">
                <span className="kf-row-name" style={{ display: 'block' }}>{p.name}</span>
                <span className="kf-row-sub" style={{ display: 'block' }}>{i === 0 ? 'Base serving · ×1' : `×${p.multiplier}`}</span>
              </span>
              <span className="kf-label t2">{fmt(base.kcal * p.multiplier)} kcal · {fmtG(base.protein * p.multiplier)} g</span>
              <button type="button" className="kf-icon" aria-label={`Rename ${p.name}`} onClick={() => setEditing(p.id)}><Icon n="pencil" s={20} /></button>
            </div>
          ))}
          <button type="button" className="kf-row" style={{ color: 'var(--acc)', fontWeight: 600, minHeight: 52 }} onClick={() => setEditing('new')}>Add preset<Icon n="plus" s={18} w={2.4} /></button>
        </div>
      </section>

      <div className="kf-glass kf-list">
        <ToggleRow on={f.isFilling} onChange={up('isFilling')} icon="star" iconOn title="Filling" sub="Marks foods that keep you full" />
        <ToggleRow on={f.isFavourite} onChange={up('isFavourite')} icon="heart" iconOn title="Favourite" />
        <ToggleRow on={f.isSnack} onChange={up('isSnack')} icon="cookie" title="Counts as a snack" sub="Always logs into Snacks" />
        <ToggleRow on={f.isPackaged} onChange={up('isPackaged')} icon="pkg" title="Packaged" />
      </div>

      <div className="kf-inset kf-note"><Icon n="info" s={18} style={{ marginTop: 1 }} /><span>Past entries keep the values they were logged with.</span></div>

      <div className="kf-stickyfoot">
        <div className="kf-stickyfoot-in" style={{ display: 'flex', gap: 12 }}>
          {existing && <button type="button" className="kf-btn-danger" onClick={remove}><Icon n="trash" s={18} w={2} />Delete</button>}
          <button type="button" className="kf-btn" style={{ flex: 1 }} onClick={save}>{existing ? 'Save changes' : 'Add food'}</button>
        </div>
      </div>

      {editing && (() => {
        const isNew = editing === 'new';
        const p = isNew ? { id: uid(), name: '', multiplier: 0.5 } : f.presets.find((x) => x.id === editing);
        return <PresetSheet preset={p} isBase={!isNew && f.presets[0].id === editing} base={base} onSave={setPreset}
          onDelete={() => setF((x) => ({ ...x, presets: x.presets.filter((q) => q.id !== p.id) }))} onClose={() => setEditing(null)} />;
      })()}
    </div>
  );
}
