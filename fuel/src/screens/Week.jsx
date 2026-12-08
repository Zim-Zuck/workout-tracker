import React, { useState } from 'react';
import { saveSettings, notify } from '../store.js';
import { Icon, Chip, StatusDot, DAY } from '../ui.jsx';
import { fmt, fmtG, suggestedTarget } from '../lib/calc.js';
import { addDays, weekStart, weekRangeLabel, weekdayShort, weekdayName, keyToDate, dateKey, monthYear, rangeKeys, dayMonth } from '../lib/dates.js';
import { KCAL_PER_KG } from '../lib/constants.js';

const BAR_COLOR = { onTarget: 'var(--acc)', under: 'color-mix(in srgb, var(--acc) 60%, #22403f)', over: 'var(--over)' };

function DailyChart({ model, keys, todayKey }) {
  const W = 320, H = 170, top = 26, bottom = 22, slot = W / 7, bw = 26;
  const figs = keys.map((k) => ({ k, f: model.figures(k), s: model.status(k) }));
  const maxV = Math.max(...figs.map((d) => Math.max(d.f.eaten, d.f.target)), 1) * 1.08;
  const y = (v) => top + (H - top - bottom) * (1 - v / maxV);
  const target = model.targetFor(keys[0]);
  const sameTarget = figs.every((d) => d.f.target === target);
  return (
    <svg viewBox={`0 0 ${W} ${H + 34}`} width="100%" role="img" aria-label="Daily calories this week">
      {sameTarget
        ? <line x1="0" x2={W} y1={y(target)} y2={y(target)} stroke="rgba(255,255,255,.4)" strokeDasharray="3 4" />
        : figs.map((d, i) => <line key={i} x1={i * slot + 4} x2={(i + 1) * slot - 4} y1={y(d.f.target)} y2={y(d.f.target)} stroke="rgba(255,255,255,.4)" strokeDasharray="3 4" />)}
      {figs.map((d, i) => {
        const cx = i * slot + slot / 2, x = cx - bw / 2;
        const isToday = d.k === todayKey && !model.isComplete(d.k);
        const v = d.f.eaten;
        const label = `${weekdayName(d.k)}: ${v ? `${fmt(v)} kcal` : 'nothing logged'}, ${isToday ? 'in progress' : DAY[d.s].label}`;
        let bar = null;
        if (!v) bar = <rect x={x} y={H - bottom - 4} width={bw} height="4" rx="2" fill="none" stroke="rgba(255,255,255,.25)" strokeDasharray="3 3" />;
        else if (d.s === 'partial' && !isToday) bar = <rect x={x + 0.75} y={y(v)} width={bw - 1.5} height={H - bottom - y(v)} rx="6" fill="var(--warn-soft)" stroke="var(--warn)" strokeDasharray="3 3" strokeWidth="1.5" />;
        else bar = <rect x={x} y={y(v)} width={bw} height={H - bottom - y(v)} rx="7" fill={isToday ? 'rgba(255,255,255,.35)' : BAR_COLOR[d.s] || 'var(--acc)'} />;
        return (
          <a key={d.k} href={d.k === todayKey ? '#/' : `#/day/${d.k}`} aria-label={label}>
            <rect x={i * slot} y="0" width={slot} height={H + 34} fill="transparent" />
            {bar}
            {v > 0 && <text x={cx} y={y(v) - 7} textAnchor="middle" fontSize="11" fill="var(--c-ink-secondary)">{fmt(v)}</text>}
            <text x={cx} y={H - 4} textAnchor="middle" fontSize="11" fontWeight="600" fill={d.k === todayKey ? 'var(--c-ink)' : 'var(--c-ink-tertiary)'}>{weekdayShort(d.k)[0]}</text>
          </a>
        );
      })}
      {figs.map((d, i) => {
        const isToday = d.k === todayKey && !model.isComplete(d.k);
        return (
          <foreignObject key={`s${i}`} x={i * slot + slot / 2 - 11} y={H + 6} width="22" height="22" style={{ pointerEvents: 'none' }}>
            <StatusDot status={d.s} today={isToday} size={22} />
          </foreignObject>
        );
      })}
    </svg>
  );
}

function Tile({ label, value, sub }) {
  return (
    <div className="kf-glass kf-tile">
      <div className="kf-micro">{label}</div>
      <div className="v">{value}</div>
      {sub && <div className="kf-label t2" style={{ marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function CatchUpCard({ model, todayKey, onDismiss }) {
  const c = model.catchUpFrom(todayKey);
  if (!c) return null;
  const days = [1, 2, 3].map((i) => addDays(todayKey, i));
  const ran = c.worst && c.worst.eaten > c.worst.target ? `${weekdayName(c.worst.dateKey)} ran ${fmt(c.worst.eaten - c.worst.target)} kcal over.` : `The last few days ran ${fmt(c.overshoot)} kcal over.`;
  return (
    <section className="kf-callout" aria-label="Optional catch-up">
      <div className="kf-micro kf-warn" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Icon n="info" s={17} w={2} />Catch-up · optional</div>
      <h2 style={{ fontSize: 20, fontWeight: 600, margin: '10px 0 4px' }}>{ran}</h2>
      <p className="t2" style={{ margin: 0, fontSize: 15 }}>If you want, aim for {fmt(c.suggested)} for the next three days. It’s a small nudge, not a penalty.</p>
      <div className="kf-stack" style={{ gap: 6, margin: '14px 0' }}>
        {days.map((k) => {
          const t = model.targetFor(k);
          const aim = Math.max(model.floor, t - c.cut);
          return (
            <div key={k} className="kf-inset" style={{ display: 'flex', alignItems: 'center', minHeight: 48, padding: '0 14px', borderRadius: 14 }}>
              <span className="kf-strong" style={{ width: 56 }}>{weekdayShort(k)}</span>
              <span style={{ flex: 1, textAlign: 'center' }}>{fmt(aim)} kcal</span>
              <span className="t2">−{fmt(t - aim)}</span>
            </div>
          );
        })}
      </div>
      <p className="kf-label t2" style={{ display: 'flex', gap: 8, margin: '0 0 12px' }}>
        <Icon n="shield" s={18} style={{ color: 'var(--acc)' }} />
        <span>Capped at {fmt(c.cap)} kcal a day and never below your {fmt(model.floor)} kcal floor. Don’t skip meals or starve to make up for it. Keeping {fmt(model.settings.calorieTarget)} is also fine. Your target does not change.</span>
      </p>
      <button type="button" className="kf-btn2" onClick={onDismiss}><Icon n="check" s={18} w={2.4} />Got it</button>
    </section>
  );
}

export function MaintenanceSuggestion({ model }) {
  const m = model.maintenance();
  const x = suggestedTarget(m, model.settings, model.floor);
  if (!x) return null;
  return (
    <section className="kf-glass kf-pad" aria-label="Target suggestion">
      <div className="kf-micro">Estimated maintenance · {m.confidence} confidence</div>
      <p style={{ margin: '8px 0 12px', fontSize: 15 }} className="t2">
        Your logging and weight trend put maintenance near <b className="kf-strong" style={{ color: 'var(--c-ink)' }}>{fmt(m.estimate)} kcal</b>, based on {m.completeDays} complete days.
        At {model.settings.rateKgPerWeek} kg/week that means a target of {fmt(x)}.
      </p>
      <button type="button" className="kf-btn2" onClick={async () => { await saveSettings({ calorieTarget: x }); notify(`Target updated to ${fmt(x)}`); }}>Update target to {fmt(x)}?</button>
    </section>
  );
}

function WeekView({ model, todayKey, anchor }) {
  const [dismissed, setDismissed] = useState(false);
  const start = weekStart(anchor);
  const wk = model.week(start);
  const st = wk.stats;
  const isCurrent = start === weekStart(todayKey);
  const diff = st.avgKcal != null ? st.avgKcal - st.avgTarget : null;
  const maint = model.maintenance();
  const todayInProgress = isCurrent && !model.isComplete(todayKey);
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 -10px' }}>
        <a className="kf-icon" href={`#/week/w/${addDays(start, -7)}`} aria-label="Previous week"><Icon n="chevL" s={22} w={2} /></a>
        <h2 style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>{weekRangeLabel(start)}</h2>
        {isCurrent ? <span style={{ width: 44 }} /> : <a className="kf-icon" href={`#/week/w/${addDays(start, 7)}`} aria-label="Next week"><Icon n="chevR" s={22} w={2} /></a>}
      </div>

      <section className="kf-hero" style={{ padding: '16px 20px' }} aria-label="Weekly average">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="kf-micro">Weekly average</span>
          {diff != null && (diff <= st.avgTarget * 0.03 ? <Chip tone="ok" icon="check">On target</Chip> : <Chip tone="over" icon="up">Over target</Chip>)}
        </div>
        {st.completeDays ? <>
          <div style={{ margin: '10px 0 6px' }}><span className="kf-display">{fmt(st.avgKcal)}</span><span className="t2" style={{ fontSize: 19 }}> / {fmt(st.avgTarget)} kcal</span></div>
          <div className="kf-label t2">{fmt(Math.abs(diff))} kcal {diff <= 0 ? 'under' : 'over'} target · mean of {st.completeDays} complete {st.completeDays === 1 ? 'day' : 'days'}</div>
        </> : <>
          <div style={{ width: 56, height: 6, borderRadius: 3, background: 'rgba(255,255,255,.25)', margin: '30px 0 28px' }} aria-label="No average yet" />
          <div className="kf-label t2">Target {fmt(model.settings.calorieTarget)} kcal · 0 complete days</div>
        </>}
      </section>

      <section className="kf-glass" style={{ padding: '14px 12px 10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px 6px' }}><span className="kf-micro">Daily calories</span><span className="kf-label t2">Target {fmt(model.settings.calorieTarget)}</span></div>
        <DailyChart model={model} keys={wk.keys} todayKey={todayKey} />
      </section>

      {st.completeDays ? (
        <div className="kf-grid2">
          <Tile label="Weekly deficit" value={`${fmt(st.totalDeficit)} kcal`} sub={`≈ ${(st.totalDeficit / KCAL_PER_KG).toFixed(2)} kg · vs ${fmt(maint.estimate)} est. maintenance`} />
          <Tile label="Within target" value={`${st.withinTarget} of ${st.completeDays}`} sub="complete days" />
          <Tile label="Avg protein" value={`${fmtG(st.avgProtein)} g`} sub={`target ${model.settings.proteinTarget} g`} />
          <Tile label="Days logged" value={`${st.daysLogged} of ${st.elapsedDays}`} sub={todayInProgress ? `${weekdayName(todayKey)} in progress` : 'days with food logged'} />
        </div>
      ) : (
        <section className="kf-hero kf-empty">
          <span className="kf-empty-icon"><Icon n="checkc" s={24} w={2} /></span>
          <h2 className="kf-h" style={{ fontSize: 20 }}>Your week starts with one complete day</h2>
          <p className="t2" style={{ margin: 0, fontSize: 15 }}>Log what you eat, then tap “Mark day complete” on Today. Complete days feed this tab.</p>
          <a href="#/" className="kf-btn" style={{ textDecoration: 'none' }}>Go to Today</a>
        </section>
      )}

      {isCurrent && !dismissed && <CatchUpCard model={model} todayKey={todayKey} onDismiss={() => setDismissed(true)} />}
      {isCurrent && <MaintenanceSuggestion model={model} />}
    </>
  );
}

function MonthView({ model, todayKey, anchor, training }) {
  const d = keyToDate(anchor);
  const first = dateKey(new Date(d.getFullYear(), d.getMonth(), 1));
  const last = dateKey(new Date(d.getFullYear(), d.getMonth() + 1, 0));
  const keys = rangeKeys(first, last);
  const lead = (keyToDate(first).getDay() + 6) % 7;
  const prev = dateKey(new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const next = dateKey(new Date(d.getFullYear(), d.getMonth() + 1, 1));
  const rows = keys.map(model.dayRow);
  const counted = rows.filter((r) => r.isComplete && r.dateKey <= todayKey);
  const within = counted.filter((r) => r.eaten <= r.target * 1.03).length;
  const avg = counted.length ? Math.round(counted.reduce((a, r) => a + r.eaten, 0) / counted.length) : null;
  const avgT = counted.length ? Math.round(counted.reduce((a, r) => a + r.target, 0) / counted.length) : model.settings.calorieTarget;
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 -10px' }}>
        <a className="kf-icon" href={`#/week/month/${prev}`} aria-label="Previous month"><Icon n="chevL" s={22} w={2} /></a>
        <h2 style={{ fontSize: 19, fontWeight: 600, margin: 0 }}>{monthYear(first)}</h2>
        {next > todayKey ? <span style={{ width: 44 }} /> : <a className="kf-icon" href={`#/week/month/${next}`} aria-label="Next month"><Icon n="chevR" s={22} w={2} /></a>}
      </div>
      <section className="kf-glass" style={{ padding: '14px 10px 10px' }}>
        <div className="kf-cal" role="grid" aria-label={monthYear(first)}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((l, i) => <div key={i} className="kf-micro" style={{ textAlign: 'center', letterSpacing: '.06em', paddingBottom: 6 }}>{l}</div>)}
          {Array.from({ length: lead }, (_, i) => <div key={`b${i}`} />)}
          {keys.map((k) => {
            const isToday = k === todayKey && !model.isComplete(k);
            const s = model.status(k);
            const train = training.available && training.days.has(k);
            return (
              <a key={k} href={k === todayKey ? '#/' : `#/day/${k}`} className="kf-calday" style={{ textDecoration: 'none' }}
                aria-label={`${dayMonth(k)}: ${isToday ? 'today' : DAY[s].label}${train ? ', training day' : ''}`}>
                <span className="kf-label t2" style={{ fontSize: 12 }}>{keyToDate(k).getDate()}</span>
                <StatusDot status={s} today={isToday} size={30} />
                <span className="kf-tdot" style={{ visibility: train ? 'visible' : 'hidden' }} />
              </a>
            );
          })}
        </div>
      </section>
      <div className="kf-legend">
        {['onTarget', 'under', 'over', 'partial', 'notLogged'].map((s) => <span key={s}><StatusDot status={s} size={18} />{DAY[s].label}</span>)}
        {training.available && <span><span className="kf-tdot" />Training day</span>}
      </div>
      <div className="kf-grid2">
        <Tile label="Within target" value={`${within} of ${counted.length}`} sub="complete days" />
        <Tile label="Avg intake" value={avg != null ? `${fmt(avg)} kcal` : '–'} sub={`target ${fmt(avgT)}`} />
      </div>
    </>
  );
}

export default function Week({ model, todayKey, view, anchor, training }) {
  return (
    <div className="kf-stack">
      <header className="kf-pagehead"><h1 className="kf-title">Week</h1></header>
      <div className="kf-seg kf-seg--tall" role="group" aria-label="View">
        <button type="button" aria-pressed={view === 'week'} onClick={() => { location.hash = '#/week'; }}>Week</button>
        <button type="button" aria-pressed={view === 'month'} onClick={() => { location.hash = '#/week/month'; }}>Month</button>
      </div>
      {view === 'month'
        ? <MonthView model={model} todayKey={todayKey} anchor={anchor} training={training} />
        : <WeekView model={model} todayKey={todayKey} anchor={anchor} />}
    </div>
  );
}
