import React, { useEffect, useState } from 'react';
import { setDayComplete, updateEntry } from '../store.js';
import { Icon, Chip, StatusDot, Bar, Ring, HERO, DAY } from '../ui.jsx';
import { heroState, snackState, fmt, fmtG } from '../lib/calc.js';
import { addDays, weekKeys, weekdayName, dayMonth, weekdayShort } from '../lib/dates.js';
import { MEAL_SLOTS, MEAL_LABEL } from '../lib/constants.js';
import QuickAdd from './QuickAdd.jsx';
import EntrySheet from './EntrySheet.jsx';

const sum = (xs, k) => xs.reduce((a, e) => a + e[k], 0);

function DayHeader({ dayKey, todayKey, training, isFuture, onLog }) {
  const isToday = dayKey === todayKey;
  const isTrain = training.available && training.days.has(dayKey);
  return (
    <header className="kf-dayhead">
      <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-.03em', marginBottom: 10 }}>Kun Fuel</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
        <div>
          <div className="kf-micro">{isToday ? weekdayName(dayKey) : dayKey < todayKey ? `${weekdayName(dayKey)} · past` : `${weekdayName(dayKey)} · planning`}</div>
          <h1 style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-.02em', margin: '2px 0 0' }}>{dayMonth(dayKey)}</h1>
        </div>
        {training.available && (dayKey <= todayKey || isTrain) && <Chip tone="neutral" icon={isTrain ? 'dumbbell' : 'moon'} style={{ marginLeft: 4 }}>{isTrain ? 'Training day' : 'Rest day'}</Chip>}
      </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <button type="button" className="kf-logbtn" onClick={onLog} aria-label={isFuture ? 'Plan food' : 'Log food'}><Icon n="plus" s={18} w={2.6} />{isFuture ? 'Plan' : 'Log'}</button>
        {!isToday && <a href="#/" className="kf-link kf-link--acc" style={{ padding: '0 8px' }}>Today</a>}
        <a href="#/settings" className="kf-icon" aria-label="Settings"><Icon n="sliders" s={22} /></a>
      </div>
    </header>
  );
}

function HeroChip({ state }) {
  const h = HERO[state];
  return <Chip tone={h.tone} icon={h.icon}>{h.label}</Chip>;
}

function Protein({ f }) {
  const left = f.proteinLeft;
  return (
    <div style={{ padding: '14px 20px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
        <span className="kf-strong">Protein</span>
        <span><span className="kf-strong" style={{ fontSize: 19 }}>{left > 0 ? `${fmtG(left)} g` : 'Target hit'}</span>{left > 0 && <span className="t2"> left</span>}</span>
      </div>
      <Bar pct={(f.proteinEaten / f.proteinTarget) * 100} planned={(f.proteinPlanned / f.proteinTarget) * 100}
        label={`Protein ${fmtG(f.proteinEaten)} of ${f.proteinTarget} grams`} />
      <div className="kf-label t2" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
        <span>{fmtG(f.proteinEaten)} of {f.proteinTarget} g</span>
        {f.proteinPlanned > 0 && <span>+{fmtG(f.proteinPlanned)} g planned</span>}
      </div>
    </div>
  );
}

function RingHero({ f, state, empty }) {
  const over = state === 'over';
  return (
    <section className="kf-hero" aria-label="Calories today">
      <div style={{ padding: '16px 16px 4px', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 16, top: 16 }}><HeroChip state={state} /></div>
        <div className="kf-ring" style={{ marginTop: 22 }}>
          <Ring eaten={f.eaten} planned={f.planned} target={f.target} over={over} />
          <div className="kf-ring-c">
            <div className="kf-display" style={{ display: 'flex', alignItems: 'center', gap: 2, color: over ? 'var(--over)' : undefined }}>
              {over && <Icon n="up" s={30} w={2.6} />}{fmt(Math.abs(f.left))}
            </div>
            <div className="kf-label t2" style={{ marginTop: 6 }}>{over ? 'kcal over' : empty ? 'kcal · none eaten yet' : 'kcal left'}</div>
          </div>
        </div>
        <div className="kf-stats3" style={{ margin: '18px 0 14px' }}>
          <div><div className="kf-micro">Target</div><div className="v">{fmt(f.target)}</div></div>
          <div><div className="kf-micro">Eaten</div><div className="v">{fmt(f.eaten)}</div></div>
          {over
            ? <div><div className="kf-micro">Over</div><div className="v kf-over">+{fmt(-f.left)}</div></div>
            : <div><div className="kf-micro">Planned</div><div className="v">{f.planned ? `+${fmt(f.planned)}` : '0'}</div></div>}
        </div>
      </div>
      <hr className="kf-hr" />
      <Protein f={f} />
    </section>
  );
}

const shade = (o) => `color-mix(in srgb, var(--acc) ${Math.round(o * 100)}%, #22403f)`;

function NumeralHero({ f, state, entries, empty }) {
  const over = state === 'over';
  const eatenBySlot = MEAL_SLOTS.map((s) => sum(entries.filter((e) => e.status === 'eaten' && e.mealSlot === s), 'kcal'));
  const total = Math.max(f.target, f.eaten + f.planned);
  const shades = [1, 0.78, 0.58, 0.4];
  const segs = [];
  eatenBySlot.forEach((k, i) => {
    if (!k) return;
    const within = over ? Math.max(0, Math.min(k, f.target - eatenBySlot.slice(0, i).reduce((a, b) => a + b, 0))) : k;
    if (within > 0) segs.push({ w: within, bg: shade(shades[i]) });
  });
  if (over) segs.push({ w: f.eaten - f.target, bg: 'var(--over)' });
  else {
    if (f.planned) segs.push({ w: Math.min(f.planned, Math.max(0, f.target - f.eaten)) || f.planned, bd: 'var(--acc)' });
    const rest = total - f.eaten - f.planned;
    if (rest > 0) segs.push({ w: rest, bg: 'var(--track)' });
  }
  return (
    <section className="kf-hero" aria-label="Calories today">
      <div style={{ padding: '18px 20px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="kf-micro">{over ? 'Calories over' : 'Calories left'}</span><HeroChip state={state} />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, margin: '12px 0 16px', color: over ? 'var(--over)' : undefined }}>
          {over && <Icon n="up" s={56} w={2.4} style={{ marginBottom: 14 }} />}
          <span className="kf-numeral" style={{ fontSize: fmt(Math.abs(f.left)).length > 4 ? 96 : 112 }}>{fmt(Math.abs(f.left))}</span>
          <span style={{ fontSize: 22, fontWeight: 600, marginBottom: 10, color: 'var(--c-ink-secondary)' }}>kcal{over ? ' over' : ''}</span>
        </div>
        {empty && <div className="kf-label t2" style={{ marginTop: -8, marginBottom: 12 }}>kcal · nothing eaten yet</div>}
        <div className="kf-segbar" role="img" aria-label={`Eaten ${fmt(f.eaten)}, planned ${fmt(f.planned)}, target ${fmt(f.target)}`}>
          {segs.length ? segs.map((g, i) => (
            <span key={i} style={{ flex: `${g.w} 1 0`, background: g.bg, border: g.bd ? `1.5px dashed ${g.bd}` : undefined }} />
          )) : <span style={{ flex: 1, background: 'var(--track)' }} />}
        </div>
        <div className="kf-label t2" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
          <span>Eaten <b className="kf-strong" style={{ color: 'var(--c-ink)' }}>{fmt(f.eaten)}</b></span>
          {!over && f.planned > 0 && <span>Planned <b className="kf-strong" style={{ color: 'var(--c-ink)' }}>+{fmt(f.planned)}</b></span>}
          <span>Target <b className="kf-strong" style={{ color: 'var(--c-ink)' }}>{fmt(f.target)}</b></span>
        </div>
      </div>
      <hr className="kf-hr" />
      <Protein f={f} />
    </section>
  );
}

function WeekStrip({ model, dayKey, todayKey }) {
  const wk = model.week(dayKey);
  const st = wk.stats;
  const diff = st.avgKcal != null ? st.avgKcal - st.avgTarget : null;
  return (
    <section className="kf-glass" style={{ padding: '14px 16px 12px' }} aria-label="This week">
      <div className="kf-week">
        {wk.keys.map((k) => {
          const isToday = k === todayKey;
          const status = model.status(k);
          const label = `${weekdayName(k)} ${dayMonth(k)}: ${isToday ? 'today' : DAY[status].label}`;
          return (
            <a key={k} href={k === todayKey ? '#/' : `#/day/${k}`} className="kf-weekday" aria-label={label} aria-current={k === dayKey ? 'date' : undefined}>
              <span className="kf-micro" style={{ color: isToday ? 'var(--c-ink)' : undefined }}>{weekdayShort(k)[0]}</span>
              <StatusDot status={status} today={isToday && !model.isComplete(k)} selected={k === dayKey && !isToday} />
            </a>
          );
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--c-hairline)', minHeight: 44 }}>
        {st.completeDays
          ? <>
            <span className="t2" style={{ fontSize: 15 }}>This week avg <b className="kf-strong" style={{ color: 'var(--c-ink)' }}>{fmt(st.avgKcal)}</b> / {fmt(st.avgTarget)}</span>
            {diff <= 0
              ? <Chip tone="ok" icon="check">{fmt(-diff)} under</Chip>
              : diff <= st.avgTarget * 0.03 ? <Chip tone="ok" icon="check">{fmt(diff)} over</Chip> : <Chip tone="over" icon="up">{fmt(diff)} over</Chip>}
          </>
          : <span className="t3" style={{ fontSize: 15 }}>No complete days this week yet</span>}
      </div>
    </section>
  );
}

function SnackCard({ f }) {
  const s = snackState(f);
  const color = s === 'over' ? 'var(--over)' : s === 'approaching' ? 'var(--warn)' : 'var(--acc)';
  return (
    <section className="kf-glass" style={{ padding: '14px 16px' }} aria-label="Snack budget">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span className="t2"><Icon n="cookie" s={20} /></span>
        <span className="kf-strong" style={{ flex: 1 }}>Snack budget</span>
        <span><b className="kf-strong">{fmt(f.snackUsed)}</b><span className="t2"> / {fmt(f.snackBudget)} kcal</span></span>
      </div>
      <Bar pct={f.snackBudget ? (f.snackUsed / f.snackBudget) * 100 : 0} color={color} label={`Snacks ${f.snackUsed} of ${f.snackBudget} kcal`} />
      <div className="kf-label" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, color: s === 'ok' ? 'var(--c-ink-secondary)' : color, fontWeight: s === 'ok' ? 400 : 600 }}>
        {s === 'ok' && `${fmt(f.snackLeft)} kcal left`}
        {s === 'approaching' && <><Icon n="alert" s={15} w={2.2} />{fmt(f.snackLeft)} kcal left · approaching limit</>}
        {s === 'over' && <><Icon n="up" s={15} w={2.2} />{fmt(-f.snackLeft)} kcal over budget</>}
      </div>
    </section>
  );
}

function EntryRow({ e, onOpen, canEat }) {
  if (e.status === 'planned') {
    return (
      <div className="kf-planned">
        <button type="button" className="kf-planned-tap" onClick={() => onOpen(e)} aria-label={`Planned: ${e.name}, about ${e.kcal} kcal. Edit`}>
          <span className="kf-row-main" style={{ textAlign: 'left' }}>
            <span className="kf-micro t2" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3, color: 'var(--c-ink-secondary)' }}><Icon n="clock" s={13} w={2.2} />Planned</span>
            <span className="kf-row-name" style={{ display: 'block' }}>{e.name}</span>
            <span className="kf-row-sub" style={{ display: 'block' }}>{e.servingLabel}</span>
          </span>
          <span className="kf-row-nums t2">
            <span className="kf-strong" style={{ display: 'block' }}>~{fmt(e.kcal)}<span className="kf-unit">kcal</span></span>
            <span className="kf-label" style={{ display: 'block', marginTop: 2 }}>{fmtG(e.protein)} g protein</span>
          </span>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          <span className="kf-label t3">Not counted until eaten</span>
          {canEat && <button type="button" className="kf-markeaten" onClick={() => updateEntry(e.id, { status: 'eaten', loggedAt: Date.now() })}><Icon n="check" s={17} w={2.4} />Mark eaten</button>}
        </div>
      </div>
    );
  }
  return (
    <button type="button" className="kf-row" onClick={() => onOpen(e)}>
      <span className="kf-row-main" style={{ textAlign: 'left' }}>
        <span className="kf-row-name" style={{ display: 'block' }}>{e.name}</span>
        <span className="kf-row-sub" style={{ display: 'block' }}>{e.servingLabel}</span>
      </span>
      <span className="kf-row-nums">
        <span className="kf-strong" style={{ display: 'block' }}>{fmt(e.kcal)}<span className="kf-unit">kcal</span></span>
        <span className="kf-label t2" style={{ display: 'block', marginTop: 2 }}>{fmtG(e.protein)} g protein</span>
      </span>
    </button>
  );
}

function Meal({ slot, entries, onAdd, onOpen, canEat }) {
  const eaten = entries.filter((e) => e.status === 'eaten');
  const planned = entries.filter((e) => e.status === 'planned');
  const k = sum(eaten, 'kcal'), p = sum(eaten, 'protein'), pk = sum(planned, 'kcal');
  const sub = !entries.length ? '' : planned.length ? `${fmt(k)} eaten · ${fmt(pk)} planned` : `${fmt(k)} kcal · ${fmtG(p)} g`;
  const sorted = [...entries].sort((a, b) => (a.status === b.status ? (a.loggedAt || 0) - (b.loggedAt || 0) : a.status === 'eaten' ? -1 : 1));
  return (
    <section aria-label={MEAL_LABEL[slot]}>
      <div className="kf-mealhead">
        <div className="kf-mealhead-t"><h2 style={{ fontSize: 17, fontWeight: 600, margin: 0 }}>{MEAL_LABEL[slot]}</h2><span className="kf-label t2">{sub}</span></div>
        <button type="button" className="kf-plus kf-plus--bare" aria-label={`Add to ${MEAL_LABEL[slot]}`} onClick={() => onAdd(slot)}><Icon n="plus" s={22} w={2.4} /></button>
      </div>
      <div className="kf-glass kf-list">
        {sorted.length
          ? sorted.map((e) => <EntryRow key={e.id} e={e} onOpen={onOpen} canEat={canEat} />)
          : <div className="kf-row t3" style={{ minHeight: 56 }}>Nothing logged</div>}
      </div>
    </section>
  );
}

export default function Today({ data, model, todayKey, dayKey, training, setSheetOpen }) {
  const [quick, setQuick] = useState(null); // { slot } | null
  const [openEntry, setOpenEntry] = useState(null);
  useEffect(() => setSheetOpen(!!quick || !!openEntry), [quick, openEntry]);
  useEffect(() => () => setSheetOpen(false), []);

  const s = model.settings;
  const entries = model.byDay.get(dayKey) || [];
  const f = model.figures(dayKey);
  const state = heroState(f);
  const isFuture = dayKey > todayKey;
  const complete = model.isComplete(dayKey);
  const firstEver = !data.entries.some((e) => !e.deletedAt);
  const empty = !f.hasEntries;

  return (
    <div className="kf-stack">
      <DayHeader dayKey={dayKey} todayKey={todayKey} training={training} isFuture={isFuture} onLog={() => setQuick({})} />
      {s.todayLayout === 'numeral'
        ? <NumeralHero f={f} state={state} entries={entries} empty={empty && !isFuture} />
        : <RingHero f={f} state={state} empty={empty && !isFuture} />}

      {state === 'over' && (
        <div className="kf-glass kf-note" style={{ alignItems: 'center' }}>
          <Icon n="info" s={20} />
          <span style={{ flex: 1, color: 'var(--c-ink)' }}>{dayKey === todayKey ? 'Tomorrow' : 'Next day'}: back to {fmt(model.targetFor(addDays(dayKey, 1)))}. No need to compensate.</span>
          <a href="#/week" className="kf-link kf-link--acc">Catch-up<Icon n="chevR" s={16} w={2.2} /></a>
        </div>
      )}

      <WeekStrip model={model} dayKey={dayKey} todayKey={todayKey} />
      <SnackCard f={f} />

      {firstEver && dayKey === todayKey ? (
        <section className="kf-hero">
          <div className="kf-empty">
            <span className="kf-empty-icon"><Icon n="plus" s={26} w={2} /></span>
            <h2 className="kf-h" style={{ fontSize: 20 }}>Log your first meal</h2>
            <p className="t2" style={{ margin: 0, fontSize: 15 }}>Pick a food, repeat a meal or type a quick entry. It takes about ten seconds.</p>
            <button type="button" className="kf-btn" style={{ marginTop: 6 }} onClick={() => setQuick({})}><Icon n="plus" s={20} w={2.2} />Log first meal</button>
          </div>
        </section>
      ) : (
        <div className="kf-stack-lg" style={{ marginTop: 8 }}>
          {MEAL_SLOTS.map((slot) => (
            <Meal key={slot} slot={slot} entries={entries.filter((e) => e.mealSlot === slot)} onAdd={(sl) => setQuick({ slot: sl })} onOpen={setOpenEntry} canEat={!isFuture} />
          ))}
        </div>
      )}

      {!isFuture && (
        <div className="kf-stack" style={{ marginTop: 12, alignItems: 'stretch' }}>
          {complete ? (
            <div className="kf-glass" style={{ padding: '6px 6px 6px 16px', display: 'flex', alignItems: 'center', gap: 10, borderRadius: 9999 }}>
              <span className="kf-acc"><Icon n="checkc" s={20} w={2} /></span>
              <span className="kf-strong" style={{ flex: 1 }}>Day complete</span>
              <button type="button" className="kf-btn2" onClick={() => setDayComplete(dayKey, false)}>Reopen</button>
            </div>
          ) : (
            <button type="button" className="kf-btn2 kf-btn2--block" onClick={() => setDayComplete(dayKey, true)}><Icon n="checkc" s={20} w={2} />Mark day complete</button>
          )}
          <span className="kf-label t3" style={{ textAlign: 'center' }}>{complete ? 'This day counts in weekly stats.' : 'Incomplete days are left out of weekly stats.'}</span>
        </div>
      )}


      {quick && <QuickAdd data={data} model={model} dayKey={dayKey} todayKey={todayKey} slot={quick.slot} onClose={() => setQuick(null)} />}
      {openEntry && <EntrySheet entry={data.entries.find((e) => e.id === openEntry.id) || openEntry} isFuture={isFuture} onClose={() => setOpenEntry(null)} />}
    </div>
  );
}
