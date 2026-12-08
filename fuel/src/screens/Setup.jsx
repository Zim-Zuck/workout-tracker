import React, { useId, useMemo, useState } from 'react';
import { saveSettings } from '../store.js';
import { NumField, Seg, ToggleRow, Icon, num } from '../ui.jsx';
import * as C from '../lib/constants.js';
import { computeTargets, clampRate, fmt, round5 } from '../lib/calc.js';
import { go } from '../App.jsx';

const LIMITS = { height: [120, 230], weight: [35, 250], age: [13, 90] };
const inRange = (v, [a, b]) => v != null && v >= a && v <= b;

const RATE_GUIDE = {
  intro: 'How fast you want the scale to move. Faster means a bigger daily deficit (about 1,100 kcal per kg a week, split over 7 days).',
  rows: [
    ['0.25 to 0.4', 'Gentle', 'About 275 to 450 kcal under maintenance. Easiest to stick to and best for keeping muscle. Good if you are already lean or training hard.'],
    ['0.5', 'Steady', 'About 550 kcal under. The usual sweet spot for most people with a fair amount to lose.'],
    ['0.6 and up', 'Fast', 'About 650+ kcal under. Hunger, low energy and muscle loss rise. Best for short stretches or higher body weights.']
  ],
  tip: 'Not sure? Start at 0.5 and adjust after 2 to 3 weeks based on how you feel and what the scale does. A good rule is no more than 1% of your body weight per week.'
};
const PROTEIN_GUIDE = {
  intro: 'Daily protein per kg of body weight. It helps you keep muscle and feel full while eating less.',
  rows: [
    ['1.6', 'Minimum', 'Enough to protect muscle for most people. Pick this if high protein is hard to eat or you train lightly.'],
    ['2.0', 'Recommended', 'A solid default when losing weight and lifting. Works for almost everyone.'],
    ['2.2 to 2.4', 'High', 'For lean people, bigger deficits or very hard training, when muscle is most at risk. Higher costs more calories and food volume.']
  ],
  tip: 'Not sure? Leave it at 2.0. Going above 2.4 adds little benefit.'
};

function InfoGuide({ title, guide }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" className="kf-icon" style={{ width: 32, height: 32, marginLeft: 2 }} aria-expanded={open} aria-controls={id} aria-label={`${open ? 'Hide' : 'Show'} guide: ${title}`} onClick={() => setOpen((o) => !o)}>
        <Icon n="info" s={18} w={open ? 2.4 : 1.8} style={open ? { color: 'var(--acc)' } : undefined} />
      </button>
      {open && (
        <div id={id} className="kf-glass" role="region" aria-label={`${title} guide`} style={{ flexBasis: '100%', order: 5, borderRadius: 16, padding: 14, margin: '6px 0 4px' }}>
          <p className="kf-label t2" style={{ margin: 0 }}>{guide.intro}</p>
          <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
            {guide.rows.map(([v, name, text]) => (
              <div key={v}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{v} <span className="t2" style={{ fontWeight: 500 }}>· {name}</span></div>
                <div className="kf-label t2" style={{ marginTop: 2 }}>{text}</div>
              </div>
            ))}
          </div>
          <p className="kf-label t3" style={{ margin: '10px 0 0' }}>{guide.tip}</p>
        </div>
      )}
    </>
  );
}

function Slider({ label, value, min, max, step, onChange, display, left, right, warn, guide }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
        <span className="kf-label t2" id={`l-${label}`}>{label}</span>
        {guide && <InfoGuide title={label} guide={guide} />}
        <span className="kf-strong" style={{ fontSize: 19, marginLeft: 'auto', color: warn ? 'var(--over)' : undefined }}>{display}</span>
      </div>
      <input className="kf-range" type="range" min={min} max={max} step={step} value={value} aria-labelledby={`l-${label}`} aria-valuetext={display}
        style={{ '--p': `${p}%`, '--rc': warn ? 'var(--over)' : 'var(--acc)' }} onChange={(e) => onChange(Number(e.target.value))} />
      <div className="kf-label t3" style={{ display: 'flex', justifyContent: 'space-between', marginTop: -6 }}><span>{left}</span><span>{right}</span></div>
    </div>
  );
}

export default function Setup({ data, firstRun }) {
  const s = data.settings || {};
  const lastW = [...data.weights].sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1))[0]?.kg;
  const [f, setF] = useState(() => ({
    height: s.heightCm != null ? String(s.heightCm) : '',
    weight: lastW != null ? String(lastW) : s.currentWeightKgAtSetup != null ? String(s.currentWeightKgAtSetup) : '',
    age: s.age != null ? String(s.age) : '',
    sex: s.sex || null,
    activity: s.activityLevel || 'moderate',
    goal: s.goalWeightKg != null ? String(s.goalWeightKg) : '',
    rate: s.rateKgPerWeek ?? C.RATE_DEFAULT,
    perKg: s.proteinPerKg ?? C.PROTEIN_PER_KG_DEFAULT,
    trainOn: !!s.trainingTargetEnabled,
    trainTarget: s.trainingCalorieTarget ? String(s.trainingCalorieTarget) : ''
  }));
  const [tried, setTried] = useState(false);
  const up = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const h = num(f.height), w = num(f.weight), age = num(f.age), goal = num(f.goal);
  const errs = {
    height: !inRange(h, LIMITS.height) && `Enter a height between ${LIMITS.height[0]} and ${LIMITS.height[1]} cm.`,
    weight: !inRange(w, LIMITS.weight) && `Enter a weight between ${LIMITS.weight[0]} and ${LIMITS.weight[1]} kg.`,
    age: !inRange(age, LIMITS.age) && `Enter an age between ${LIMITS.age[0]} and ${LIMITS.age[1]}.`,
    sex: !f.sex && 'Choose one. The formula needs it.',
    goal: !inRange(goal, LIMITS.weight) ? 'Enter a goal weight in kg.' : w != null && goal >= w ? 'Goal must be below your current weight.' : false
  };
  const ready = !errs.height && !errs.weight && !errs.age && !errs.sex;
  const rate = ready ? clampRate(f.rate, w) : f.rate;
  const t = useMemo(() => (ready ? computeTargets({ weightKg: w, heightCm: h, age, sex: f.sex, activityLevel: f.activity, rateKgPerWeek: rate, proteinPerKg: f.perKg }) : null), [ready, w, h, age, f.sex, f.activity, rate, f.perKg]);
  const trainVal = num(f.trainTarget) ?? (t ? t.calorieTarget + C.TRAINING_TARGET_BUMP : null);
  const trainErr = f.trainOn && t && (trainVal == null || trainVal < t.floor) && `Must be at least ${fmt(t.floor)} kcal.`;
  const canSave = t && !t.belowFloor && !errs.goal && !trainErr;
  const show = (k) => (tried || f[k] !== '') && errs[k];

  const save = async () => {
    setTried(true);
    if (!canSave) return;
    await saveSettings({
      heightCm: h, age, sex: f.sex, activityLevel: f.activity, currentWeightKgAtSetup: w, goalWeightKg: goal,
      rateKgPerWeek: rate, proteinPerKg: f.perKg, calorieTarget: t.calorieTarget, proteinTarget: t.proteinTarget,
      trainingTargetEnabled: f.trainOn, trainingCalorieTarget: f.trainOn ? round5(trainVal) : (s.trainingCalorieTarget ?? null)
    });
    go(firstRun ? '#/' : '#/settings');
  };

  return (
    <div className="kf-stack-lg" style={{ paddingBottom: 140 }}>
      <header style={{ paddingTop: 8 }}>
        {!firstRun && <a className="kf-back" href="#/settings" style={{ marginLeft: -12 }}><Icon n="chevL" s={24} w={2} />Settings</a>}
        <h1 className="kf-title" style={{ marginTop: firstRun ? 16 : 4 }}>Set your targets</h1>
        <p className="t2" style={{ margin: '6px 0 0' }}>One minute. You can change anything later.</p>
      </header>

      <div className="kf-grid3">
        <NumField label="Height" unit="cm" value={f.height} onChange={up('height')} decimal={false} error={show('height')} />
        <NumField label="Weight" unit="kg" value={f.weight} onChange={up('weight')} error={show('weight')} />
        <NumField label="Age" value={f.age} onChange={up('age')} decimal={false} error={show('age')} />
      </div>

      <div>
        <span className="kf-field-label">Sex (used for the estimate)</span>
        <Seg label="Sex" className="kf-seg--tall" options={[['male', 'Male'], ['female', 'Female']]} value={f.sex} onChange={up('sex')} />
        {tried && errs.sex && <div className="kf-err"><Icon n="alert" s={14} w={2} />{errs.sex}</div>}
      </div>

      <div>
        <span className="kf-field-label">Activity level</span>
        <Seg label="Activity level" className="kf-seg--tall kf-seg--sm" options={C.ACTIVITY_KEYS.map((k) => [k, C.ACTIVITY[k].label])} value={f.activity} onChange={up('activity')} />
        <p className="kf-label t3" style={{ margin: '8px 0 0' }}>{C.ACTIVITY[f.activity].hint}{t ? ` · maintenance ≈ ${fmt(round5(t.tdee))}` : ''}</p>
      </div>

      <NumField label="Goal weight" unit="kg" value={f.goal} onChange={up('goal')} error={(tried || f.goal !== '') && errs.goal} />

      <Slider label="Rate of loss" value={rate} min={C.RATE_MIN} max={t ? t.maxRate : C.RATE_MAX_ABS} step={C.RATE_STEP} onChange={up('rate')}
        display={`${rate.toFixed(2)} kg / week`} left="0.25 gentle" right={`${(t ? t.maxRate : C.RATE_MAX_ABS).toFixed(2)} fastest allowed`} warn={t?.belowFloor} guide={RATE_GUIDE} />

      {t?.belowFloor && (
        <div className="kf-callout kf-callout--over" role="alert" style={{ display: 'flex', gap: 10 }}>
          <span className="kf-over" style={{ marginTop: 2 }}><Icon n="alert" s={20} w={2} /></span>
          <div>
            <div className="kf-strong kf-over">Below the safe minimum.</div>
            <p style={{ margin: '4px 0 0', fontSize: 15 }}>
              At {rate.toFixed(2)} kg/week your target would be {fmt(t.calorieTarget)} kcal. The floor is {fmt(t.floor)}.
              {t.safeRate ? ` Slow to ${t.safeRate.toFixed(2)} kg/week or lower to save.` : ' Raise your activity level only if it is accurate.'}
            </p>
            {t.safeRate && <button type="button" className="kf-link" onClick={() => up('rate')(t.safeRate)}>Set to {t.safeRate.toFixed(2)} kg/week<Icon n="chevR" s={16} w={2.2} /></button>}
          </div>
        </div>
      )}

      <Slider label="Protein per kg" value={f.perKg} min={C.PROTEIN_PER_KG_MIN} max={C.PROTEIN_PER_KG_MAX} step={C.PROTEIN_PER_KG_STEP} onChange={(v) => up('perKg')(Math.round(v * 10) / 10)}
        display={`${f.perKg.toFixed(1)} g/kg`} left="1.6" right="2.4" guide={PROTEIN_GUIDE} />

      <div className="kf-glass" style={{ borderRadius: 20, overflow: 'hidden' }}>
        <ToggleRow on={f.trainOn} onChange={up('trainOn')} title="Different target on training days" sub="Training days come from Kun Workouts" />
        {f.trainOn && (
          <div style={{ padding: '4px 16px 16px' }}>
            <NumField label="Training-day target" unit="kcal" decimal={false} value={f.trainTarget} placeholder={trainVal ? String(trainVal) : ''} onChange={up('trainTarget')} error={trainErr} />
          </div>
        )}
      </div>

      <div className="kf-stickyfoot">
        <div className="kf-stickyfoot-in">
          <div className="kf-grid2" style={{ marginBottom: 12 }}>
            <div>
              <div className="kf-micro">Daily target</div>
              <div style={{ fontSize: 22, fontWeight: 600, marginTop: 4, color: t?.belowFloor ? 'var(--over)' : undefined, display: 'flex', alignItems: 'center', gap: 6 }}>
                {t?.belowFloor && <Icon n="alert" s={20} w={2} />}{t ? fmt(t.calorieTarget) : '–'}<span className="kf-unit" style={{ fontSize: 13 }}>kcal</span>
              </div>
            </div>
            <div style={{ borderLeft: '1px solid var(--c-hairline)', paddingLeft: 16 }}>
              <div className="kf-micro">Protein target</div>
              <div style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>{t ? t.proteinTarget : '–'}<span className="kf-unit" style={{ fontSize: 13 }}>g</span></div>
            </div>
          </div>
          <button type="button" className="kf-btn kf-btn--block" onClick={save} disabled={!!t && !canSave && (t.belowFloor || !!trainErr)}>
            {t?.belowFloor ? `Can’t save below ${fmt(t.floor)} kcal` : 'Save targets'}
          </button>
        </div>
      </div>
    </div>
  );
}
