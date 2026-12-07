import React, { useState } from 'react';
import { updateEntry, deleteEntry } from '../store.js';
import { Icon, Sheet, Seg, Stepper } from '../ui.jsx';
import { relabel } from '../actions.js';
import { fmt, fmtG, fmtServings } from '../lib/calc.js';
import { MEAL_SLOTS, MEAL_LABEL, SERVING_MIN, SERVING_STEP } from '../lib/constants.js';

export default function EntrySheet({ entry, isFuture, onClose }) {
  const [servings, setServings] = useState(entry.servings || 1);
  const [slot, setSlot] = useState(entry.mealSlot);
  const [status, setStatus] = useState(entry.status);
  const v = relabel(entry, servings);

  const save = async () => {
    const patch = { mealSlot: slot, status };
    if (servings !== entry.servings) Object.assign(patch, v);
    if (status === 'eaten' && entry.status === 'planned') patch.loggedAt = Date.now();
    await updateEntry(entry.id, patch);
    onClose();
  };
  const remove = async () => { onClose(); await deleteEntry(entry.id); };

  return (
    <Sheet open onClose={onClose} title={entry.name} labelHidden={false}
      footer={<button type="button" className="kf-btn kf-btn--block" onClick={save}>Done</button>}>
      <div className="kf-stack-lg">
        <p className="t2" style={{ margin: '-4px 0 0', fontSize: 15 }}>{v.servingLabel}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Stepper value={servings} onChange={setServings} step={SERVING_STEP} min={SERVING_MIN} format={fmtServings} label="servings" />
          <div style={{ textAlign: 'right' }}>
            <div className="kf-strong" style={{ fontSize: 22 }}>{fmt(v.kcal)}<span className="kf-unit" style={{ fontSize: 13 }}>kcal</span></div>
            <div className="kf-label t2">{fmtG(v.protein)} g protein</div>
          </div>
        </div>
        <div>
          <span className="kf-field-label">Meal</span>
          <Seg label="Meal" className="kf-seg--sm" options={MEAL_SLOTS.map((m) => [m, MEAL_LABEL[m]])} value={slot} onChange={setSlot} />
        </div>
        <div>
          <span className="kf-field-label">Status</span>
          <Seg label="Status" options={[['eaten', 'Eaten'], ['planned', 'Planned']]} value={status} onChange={setStatus} disabled={{ eaten: isFuture }} />
          {isFuture && <p className="kf-label t3" style={{ margin: '8px 4px 0' }}>Future days are for planning only.</p>}
        </div>
        <button type="button" className="kf-link" style={{ color: 'var(--over)', alignSelf: 'flex-start', gap: 8 }} onClick={remove}>
          <Icon n="trash" s={18} w={2} />Delete entry
        </button>
      </div>
    </Sheet>
  );
}
