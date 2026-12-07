import React, { useMemo, useState } from 'react';
import { saveWeight, saveSettings, notify } from '../store.js';
import { Icon, Chip, num } from '../ui.jsx';
import { weightTrend, regressionRate, projectGoal, suggestedTarget, fmt, fmtKg } from '../lib/calc.js';
import { addDays, daysBetween, dayMonth, partOfMonth } from '../lib/dates.js';
import { TREND_MIN_WEIGHINS, WEIGHT_STEP } from '../lib/constants.js';

const rel = (k, today) => { const d = daysBetween(k, today); return d === 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`; };

function WeighIn({ weights, todayKey, fallback }) {
  const sorted = [...weights].sort((a, b) => (a.dateKey < b.dateKey ? -1 : 1));
  const todays = sorted.find((w) => w.dateKey === todayKey);
  const prev = [...sorted].reverse().find((w) => w.dateKey < todayKey);
  const [v, setV] = useState(() => fmtKg(todays?.kg ?? prev?.kg ?? fallback));
  const n = num(v);
  const err = n == null || n < 30 || n > 300 ? 'Enter a weight between 30 and 300 kg.' : null;
  const step = (d) => setV(fmtKg(Math.max(30, Math.min(300, (n ?? fallback) + d))));
  const save = async () => { if (err) return; await saveWeight(todayKey, Math.round(n * 10) / 10); notify(todays ? 'Weigh-in updated' : 'Weigh-in saved'); };
  return (
    <section className="kf-hero" style={{ padding: '16px 16px 18px' }} aria-label="Today's weigh-in">
      <div className="kf-micro">Today’s weigh-in</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '12px 0 4px' }}>
        <button type="button" className="kf-plus" style={{ width: 54, height: 54, color: 'var(--c-ink)' }} aria-label="Decrease by 0.1 kg" onClick={() => step(-WEIGHT_STEP)}><Icon n="minus" s={22} w={2.4} /></button>
        <label style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', flex: 1 }}>
          <span className="kf-sr">Weight in kilograms</span>
          <input className="kf-display" type="text" inputMode="decimal" enterKeyHint="done" value={v} aria-invalid={!!err}
            onFocus={(e) => e.target.select()} onChange={(e) => setV(e.target.value.replace(',', '.').replace(/[^0-9.]/g, ''))}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }}
            style={{ width: `${Math.max(3, v.length) + 0.3}ch`, background: 'none', border: 0, padding: 0, textAlign: 'right', outline: 'none', fontSize: 56 }} />
          <span className="t2" style={{ fontSize: 22, fontWeight: 600, marginLeft: 4 }}>kg</span>
        </label>
        <button type="button" className="kf-plus" style={{ width: 54, height: 54, color: 'var(--c-ink)' }} aria-label="Increase by 0.1 kg" onClick={() => step(WEIGHT_STEP)}><Icon n="plus" s={22} w={2.4} /></button>
      </div>
      <p className="kf-label t2" style={{ textAlign: 'center', margin: '0 0 14px' }}>
        {err && v !== '' ? <span className="kf-warn">{err}</span>
          : todays ? `Saved today: ${fmtKg(todays.kg)} kg. Saving again replaces it.`
            : prev ? `Last: ${fmtKg(prev.kg)} kg · ${rel(prev.dateKey, todayKey)}` : 'Type your first weigh-in. Same time each morning works best.'}
      </p>
      <button type="button" className="kf-btn kf-btn--block" disabled={!!err} onClick={save}><Icon n="check" s={20} w={2.4} />{todays ? 'Update weigh-in' : sorted.length ? 'Save weigh-in' : 'Save first weigh-in'}</button>
    </section>
  );
}

function Chart({ pts, goal, projection, todayKey }) {
  const W = 340, H = 200, l = 6, r = 30, t = 14, b = 26;
  const start = addDays(todayKey, -55);
  const shown = pts.filter((p) => p.dateKey >= start);
  const end = projection?.date || todayKey;
  const span = Math.max(1, daysBetween(start, end));
  const x = (k) => l + ((W - l - r) * daysBetween(start, k)) / span;
  const vals = [...shown.map((p) => p.kg), ...(projection ? [goal] : [])];
  const lo = Math.floor(Math.min(...vals) - 0.5), hi = Math.ceil(Math.max(...vals) + 0.5);
  const y = (v) => t + ((H - t - b) * (hi - v)) / Math.max(0.1, hi - lo);
  const trend = shown.filter((p) => p.trend != null);
  const last = trend[trend.length - 1];
  const ticks = [hi, Math.round((hi + lo) / 2), lo];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Weight over the last 8 weeks${last ? `, trend ${fmtKg(last.trend)} kg` : ''}`}>
      {ticks.map((v) => <g key={v}><line x1={l} x2={W - r} y1={y(v)} y2={y(v)} stroke="rgba(255,255,255,.06)" /><text x={W - r + 4} y={y(v) + 4} fontSize="10" fill="var(--c-ink-tertiary)">{v}</text></g>)}
      {projection && goal >= lo && goal <= hi && <>
        <line x1={l} x2={W - r} y1={y(goal)} y2={y(goal)} stroke="rgba(255,255,255,.4)" strokeDasharray="3 4" />
        <text x={l + 2} y={y(goal) - 5} fontSize="10" fill="var(--c-ink-secondary)">Goal {fmtKg(goal)}</text>
      </>}
      {shown.map((p) => <circle key={p.dateKey} cx={x(p.dateKey)} cy={y(p.kg)} r="2.6" fill="rgba(255,255,255,.45)" />)}
      {trend.length > 1 && <polyline points={trend.map((p) => `${x(p.dateKey)},${y(p.trend)}`).join(' ')} fill="none" stroke="var(--acc)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />}
      {projection && last && <>
        <line x1={x(last.dateKey)} y1={y(last.trend)} x2={x(projection.date)} y2={y(goal)} stroke="var(--acc)" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
        <circle cx={x(projection.date)} cy={y(goal)} r="4" fill="none" stroke="var(--acc)" strokeWidth="2" />
      </>}
      {last && <circle cx={x(last.dateKey)} cy={y(last.trend)} r="5" fill="var(--acc)" stroke="#0A2328" strokeWidth="2" />}
      <text x={l} y={H - 6} fontSize="10" fill="var(--c-ink-tertiary)">{dayMonth(start)}</text>
      <text x={x(todayKey)} y={H - 6} fontSize="10" fill="var(--c-ink-tertiary)" textAnchor={projection ? 'middle' : 'end'}>Today</text>
      {projection && <text x={W - r} y={H - 6} fontSize="10" fill="var(--c-ink-tertiary)" textAnchor="end">~ {dayMonth(projection.date)}</text>}
    </svg>
  );
}

const CONF = { low: ['warn', 'alert', 'Low confidence'], medium: ['acc', 'info', 'Medium confidence'], high: ['ok', 'check', 'High confidence'] };

function Maintenance({ model }) {
  const m = model.maintenance();
  const x = suggestedTarget(m, model.settings, model.floor);
  if (m.kind === 'formula') {
    return (
      <section className="kf-glass kf-pad" aria-label="Estimated maintenance">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="kf-micro">Estimated maintenance</span><Chip tone="neutral">Formula estimate</Chip>
        </div>
        <div style={{ margin: '10px 0 8px' }}><span style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-.025em' }}>{fmt(m.formula)}</span><span className="t2"> kcal / day</span></div>
        <p className="t2" style={{ margin: 0, fontSize: 15 }}>From your height, weight, age and activity. A measured estimate needs at least 7 complete days of logging and 5 weigh-ins across a week. You have {m.completeDays} complete {m.completeDays === 1 ? 'day' : 'days'} and {m.weighIns} weigh-ins in the last 4 weeks.</p>
      </section>
    );
  }
  const [tone, icon, label] = CONF[m.confidence];
  const filled = { low: 1, medium: 2, high: 3 }[m.confidence];
  return (
    <section className="kf-glass kf-pad" aria-label="Estimated maintenance">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="kf-micro">Estimated maintenance</span><Chip tone={tone} icon={icon}>{label}</Chip>
      </div>
      <div style={{ margin: '10px 0 10px' }}><span style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-.025em' }}>{fmt(m.estimate)}</span><span className="t2"> kcal / day</span></div>
      <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i < filled ? `var(--${tone === 'acc' ? 'acc' : tone})` : 'var(--track)' }} />)}
      </div>
      <div className="kf-label t2" style={{ margin: '8px 0 10px' }}>Based on {m.completeDays} complete days of data</div>
      <p className="t2" style={{ margin: 0, fontSize: 15 }}>Worked out from your logged intake and weight trend. It gets more accurate as you log more complete days; about three weeks gives a steady figure. It does not change your targets.</p>
      {x && <button type="button" className="kf-btn2" style={{ marginTop: 12 }} onClick={async () => { await saveSettings({ calorieTarget: x }); notify(`Target updated to ${fmt(x)}`); }}>Update target to {fmt(x)}?</button>}
    </section>
  );
}

export default function Weight({ data, model, todayKey }) {
  const pts = useMemo(() => weightTrend(data.weights), [data.weights]);
  const s = model.settings;
  const enough = pts.length >= TREND_MIN_WEIGHINS;
  const trendNow = enough ? pts[pts.length - 1].trend : null;
  const rate = regressionRate(data.weights, todayKey);
  const proj = projectGoal(trendNow, s.goalWeightKg, rate, todayKey);
  const goalText = proj.date ? partOfMonth(proj.date) : { reached: 'reached', flat: 'not falling yet', far: 'over 2 years', needData: '–' }[proj.reason];

  return (
    <div className="kf-stack">
      <header className="kf-pagehead"><h1 className="kf-title">Weight</h1></header>
      <WeighIn key={data.weights.length} weights={data.weights} todayKey={todayKey} fallback={s.currentWeightKgAtSetup} />

      {enough ? (
        <section className="kf-glass" style={{ padding: '14px 12px 8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px 6px' }}>
            <span className="kf-micro">8-week trend</span>
            <span className="kf-label t2" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 6, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.5)' }} />Daily</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><span style={{ width: 14, height: 3, borderRadius: 2, background: 'var(--acc)' }} />7-day trend</span>
            </span>
          </div>
          <Chart pts={pts} goal={s.goalWeightKg} projection={proj.date ? proj : null} todayKey={todayKey} />
        </section>
      ) : (
        <section className="kf-glass kf-pad" aria-label="Weigh-ins">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="kf-micro">Weigh-ins</span><span className="kf-label t2">{pts.length} of 7 for a trend</span></div>
          {pts.length ? <Chart pts={pts} goal={s.goalWeightKg} projection={null} todayKey={todayKey} /> : (
            <div style={{ border: '1.5px dashed rgba(255,255,255,.18)', borderRadius: 16, minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '12px 0', padding: 16 }} className="t2">Seven weigh-ins turn into a trend line.</div>
          )}
          <div style={{ display: 'flex', gap: 4, margin: '8px 0 10px' }} aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <span key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: i < pts.length ? 'var(--acc)' : 'var(--track)' }} />)}
          </div>
          <p className="t2" style={{ margin: 0, fontSize: 15 }}>{pts.length ? `${7 - pts.length} more weigh-in${7 - pts.length === 1 ? '' : 's'} and the trend line appears. Until then, single readings can mislead: weight swings 1–2 kg day to day.` : `${pts.length} of 7 weigh-ins`}</p>
        </section>
      )}

      <section className="kf-glass" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1fr 1.25fr', padding: '12px 0' }} aria-label="Trend, rate and goal">
        {[['Trend', trendNow != null ? `${fmtKg(trendNow)} kg` : '–'], ['Rate', rate != null ? `${rate > 0 ? '+' : rate < 0 ? '−' : ''}${Math.abs(rate).toFixed(1)} kg/wk` : '–'], ['Goal', `${fmtKg(s.goalWeightKg)} kg · ${goalText}`]].map(([l, v], i) => (
          <div key={l} style={{ padding: '0 12px', borderLeft: i ? '1px solid var(--c-hairline)' : 0, minWidth: 0 }}>
            <div className="kf-micro">{l}</div><div className="kf-strong" style={{ marginTop: 6, fontSize: 15, whiteSpace: i < 2 ? 'nowrap' : undefined }}>{v}</div>
          </div>
        ))}
      </section>
      <div className="kf-note" style={{ padding: '2px 4px' }}>
        <Icon n="info" s={18} style={{ marginTop: 2 }} />
        <span>{rate == null ? 'Rate needs 5 weigh-ins across at least 7 of the last 14 days. ' : proj.reason === 'flat' ? 'No goal date while the trend isn’t falling. ' : ''}Daily weigh-ins swing 1–2 kg with water, salt and food. Ignore single days: the trend line is what counts.</span>
      </div>
      <Maintenance model={model} />
    </div>
  );
}
