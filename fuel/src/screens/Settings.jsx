import React, { useRef, useState } from 'react';
import { saveSettings, exportBackup, markExported, importData, notify } from '../store.js';
import { Icon, NavHead, NumField, Seg, Sheet, ToggleRow, num } from '../ui.jsx';
import { validateBackup, backupFileName } from '../lib/backup.js';
import { fmt, round5 } from '../lib/calc.js';
import * as C from '../lib/constants.js';

export function downloadJSON(obj, name) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const ago = (ts) => {
  if (!ts) return 'Never';
  const d = Math.floor((Date.now() - ts) / 86400000);
  return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`;
};

function Row({ icon, title, sub, value, onClick, href, chevron = true }) {
  const inner = (
    <>
      {icon && <span className="t2"><Icon n={icon} s={20} w={1.8} /></span>}
      <span className="kf-row-main" style={{ textAlign: 'left' }}>
        <span className="kf-strong" style={{ display: 'block' }}>{title}</span>
        {sub && <span className="kf-row-sub" style={{ display: 'block' }}>{sub}</span>}
      </span>
      {value != null && <span className="t2" style={{ flex: 'none' }}>{value}</span>}
      {chevron && <span className="t3"><Icon n="chevR" s={18} w={2} /></span>}
    </>
  );
  return href
    ? <a className="kf-row kf-row--tap" href={href} style={{ textDecoration: 'none' }}>{inner}</a>
    : <button type="button" className="kf-row" onClick={onClick}>{inner}</button>;
}

const Section = ({ title, children }) => (
  <section>
    <h2 className="kf-micro" style={{ margin: '0 4px 8px' }}>{title}</h2>
    <div className="kf-glass kf-list">{children}</div>
  </section>
);

function EditNumberSheet({ open, onClose, title, unit, initial, min, minMsg, note, onSave }) {
  const [v, setV] = useState(String(initial ?? ''));
  const n = num(v);
  const err = n == null ? 'Enter a number.' : min != null && n < min ? minMsg : null;
  const save = () => { if (!err) { onSave(n); onClose(); } };
  return (
    <Sheet open={open} onClose={onClose} title={title} labelHidden={false}
      footer={<button type="button" className="kf-btn kf-btn--block" disabled={!!err} onClick={save}>Save</button>}>
      <NumField ariaLabel={title} unit={unit} value={v} onChange={setV} decimal={false} autoFocus onEnter={save} error={v !== '' && err} />
      {note && <p className="kf-label t3" style={{ margin: '10px 4px 0' }}>{note}</p>}
    </Sheet>
  );
}

export default function Settings({ data, model, training }) {
  const s = data.settings;
  const [edit, setEdit] = useState(null);
  const [pending, setPending] = useState(null); // validated import awaiting confirmation
  const [importErr, setImportErr] = useState('');
  const fileRef = useRef(null);
  const floor = model.floor;
  const stale = (s.lastExportAt ? Date.now() - s.lastExportAt : Date.now() - (s.createdAt || Date.now())) > C.STALE_EXPORT_DAYS * 86400000;

  const doExport = async () => {
    downloadJSON(exportBackup(), backupFileName());
    await markExported();
    notify('Backup exported');
  };
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setImportErr('');
    try {
      const v = validateBackup(JSON.parse(await file.text()));
      if (!v.ok) { setImportErr(v.error); return; }
      setPending(v.data);
    } catch { setImportErr('That file could not be read as a backup.'); }
  };

  return (
    <div className="kf-stack-lg">
      <NavHead back="#/" backLabel="Today" title="Settings" />

      {stale && (
        <div className="kf-callout" role="note" style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span className="kf-warn" style={{ marginTop: 2 }}><Icon n="info" s={20} w={2} /></span>
          <div style={{ flex: 1 }}>
            <div className="kf-strong">{s.lastExportAt ? `Last backup ${ago(s.lastExportAt).toLowerCase()}` : 'No backup yet'}</div>
            <p className="t2" style={{ margin: '2px 0 0', fontSize: 15 }}>Everything lives on this phone. Export a copy now and then.</p>
          </div>
        </div>
      )}

      <Section title="Targets">
        <Row icon="target" title="Daily target" value={`${fmt(s.calorieTarget)} kcal`} onClick={() => setEdit('cal')} />
        <Row icon="dumbbell" title="Protein target" value={`${s.proteinTarget} g`} onClick={() => setEdit('prot')} />
        <Row icon="moon" title="Training-day target" value={s.trainingTargetEnabled ? `${fmt(s.trainingCalorieTarget)} kcal` : 'Off'} onClick={() => setEdit('train')} />
        <Row icon="cookie" title="Snack budget" value={`${s.snackBudgetKcal} kcal`} onClick={() => setEdit('snack')} />
        <Row icon="sliders" title="Edit setup" sub="Height, weight, goal, rate" href="#/setup" />
      </Section>

      <section>
        <h2 className="kf-micro" style={{ margin: '0 4px 8px' }}>Today layout</h2>
        <Seg label="Today layout" className="kf-seg--tall" options={[['ring', 'Ring'], ['numeral', 'Numeral']]} value={s.todayLayout || 'ring'} onChange={(v) => saveSettings({ todayLayout: v })} />
      </section>

      <Section title="Backup">
        <Row icon="download" title="Export backup" sub={`Last export: ${ago(s.lastExportAt).toLowerCase()}`} value="JSON" chevron={false} onClick={doExport} />
        <Row icon="upload" title="Import backup" sub="Replaces data on this device" onClick={() => fileRef.current?.click()} />
      </Section>
      <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={onFile} />
      {importErr && <div className="kf-err" role="alert" style={{ marginTop: -12 }}><Icon n="alert" s={14} w={2} />{importErr}</div>}

      <Section title="Source">
        <Row icon="dumbbell" title="Training days" sub="Read-only, shown on Today" value={training.available ? 'Kun Workouts' : 'Not found'} chevron={false} onClick={() => {}} />
      </Section>

      <p className="kf-label t3" style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', margin: 0 }}>
        <Icon n="lock" s={15} w={2} />All data stays on this device. No account, no sync.
      </p>

      {edit === 'cal' && <EditNumberSheet open onClose={() => setEdit(null)} title="Daily target" unit="kcal" initial={s.calorieTarget} min={floor}
        minMsg={`Can’t go below your floor of ${fmt(floor)} kcal.`} note={`Floor: ${fmt(floor)} kcal. Edit setup to recalculate from your stats.`}
        onSave={(v) => saveSettings({ calorieTarget: round5(v) })} />}
      {edit === 'prot' && <EditNumberSheet open onClose={() => setEdit(null)} title="Protein target" unit="g" initial={s.proteinTarget} min={20} minMsg="Enter at least 20 g."
        onSave={(v) => saveSettings({ proteinTarget: Math.round(v) })} />}
      {edit === 'snack' && <EditNumberSheet open onClose={() => setEdit(null)} title="Snack budget" unit="kcal" initial={s.snackBudgetKcal} min={0} minMsg="Enter 0 or more."
        note="Part of your daily target, not on top of it." onSave={(v) => saveSettings({ snackBudgetKcal: Math.round(v) })} />}
      {edit === 'train' && <TrainingSheet s={s} floor={floor} onClose={() => setEdit(null)} />}

      <Sheet open={!!pending} onClose={() => setPending(null)} title="Replace all data?" labelHidden={false}
        footer={<div className="kf-stack">
          <button type="button" className="kf-btn-danger" onClick={async () => { await importData(pending); setPending(null); notify('Backup imported'); }}>Replace data on this device</button>
          <button type="button" className="kf-btn2 kf-btn2--block" onClick={() => setPending(null)}>Cancel</button>
        </div>}>
        {pending && <p className="t2" style={{ margin: 0 }}>
          This backup has {pending.entries.length} entries, {pending.foods.length} foods, {pending.savedMeals.length} saved meals and {pending.weights.length} weigh-ins.
          Everything currently in Kun Fuel on this device will be replaced. Export first if you want to keep it.
        </p>}
      </Sheet>
    </div>
  );
}

function TrainingSheet({ s, floor, onClose }) {
  const [on, setOn] = useState(!!s.trainingTargetEnabled);
  const [v, setV] = useState(String(s.trainingCalorieTarget || s.calorieTarget + C.TRAINING_TARGET_BUMP));
  const n = num(v);
  const err = on && (n == null || n < floor) ? `Must be at least ${fmt(floor)} kcal.` : null;
  const save = async () => { if (err) return; await saveSettings({ trainingTargetEnabled: on, trainingCalorieTarget: n ? round5(n) : s.trainingCalorieTarget }); onClose(); };
  return (
    <Sheet open onClose={onClose} title="Training-day target" labelHidden={false}
      footer={<button type="button" className="kf-btn kf-btn--block" disabled={!!err} onClick={save}>Save</button>}>
      <div className="kf-glass kf-list" style={{ marginBottom: 12 }}>
        <ToggleRow on={on} onChange={setOn} title="Different target on training days" sub="Days with a finished workout in Kun Workouts" />
      </div>
      {on && <NumField label="Training-day target" unit="kcal" decimal={false} value={v} onChange={setV} onEnter={save} error={err} />}
    </Sheet>
  );
}
