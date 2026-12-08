import React, { useMemo, useState } from 'react';
import { Icon, Empty } from '../ui.jsx';
import { foodEntry, logWithUndo } from '../actions.js';
import { searchItems, fmt, fmtG } from '../lib/calc.js';

const FILTERS = [['all', 'All'], ['fav', 'Favourites'], ['snack', 'Snacks'], ['pkg', 'Packaged']];

export default function Foods({ data, todayKey }) {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const foods = data.foods.filter((f) => !f.deletedAt);
  const mealCount = data.savedMeals.filter((m) => !m.deletedAt).length;

  const list = useMemo(() => {
    let xs = foods;
    if (filter === 'fav') xs = xs.filter((f) => f.isFavourite);
    if (filter === 'snack') xs = xs.filter((f) => f.isSnack);
    if (filter === 'pkg') xs = xs.filter((f) => f.isPackaged);
    if (q.trim()) return searchItems(q, xs.map((f) => ({ key: f.id, name: f.name, food: f }))).map((r) => r.food);
    return [...xs].sort((a, b) => a.name.localeCompare(b.name));
  }, [data.foods, q, filter]);

  return (
    <div className="kf-stack">
      <header className="kf-pagehead" style={{ paddingRight: 0 }}>
        <h1 className="kf-title">Foods</h1>
        <a href="#/foods/new" className={foods.length ? 'kf-plus kf-plus--white' : 'kf-plus'} aria-label="New food"><Icon n="plus" s={22} w={2.6} /></a>
      </header>

      {!foods.length ? (
        <section className="kf-hero" style={{ marginTop: 8 }}>
          <Empty icon="utensils" title="No foods yet" action={<>
            <a href="#/foods/new" className="kf-btn" style={{ textDecoration: 'none', marginTop: 6 }}><Icon n="plus" s={20} w={2.2} />Add a food</a>
            <a href="#/settings" className="kf-link t2">Import a backup<Icon n="chevR" s={16} w={2.2} /></a>
          </>}>Save the handful of foods you eat all the time. After that, logging a meal is one tap.</Empty>
        </section>
      ) : <>
        <div className="kf-input" style={{ borderRadius: 9999, height: 48, padding: '0 6px 0 16px' }}>
          <Icon n="search" s={20} style={{ color: 'var(--c-ink-secondary)' }} />
          <input type="search" aria-label="Search foods" placeholder={`Search ${foods.length} foods`} value={q} style={{ fontWeight: 400 }} onChange={(e) => setQ(e.target.value)} />
          {q && <button type="button" className="kf-icon" style={{ width: 40, height: 40 }} aria-label="Clear search" onClick={() => setQ('')}><Icon n="x" s={18} /></button>}
        </div>
        <div className="kf-hscroll" role="group" aria-label="Filter">
          {FILTERS.map(([k, l]) => <button key={k} type="button" className="kf-fchip" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>)}
        </div>
        <a href="#/meals" className="kf-glass kf-row kf-row--tap" style={{ borderRadius: 16, boxShadow: 'none', textDecoration: 'none', borderBottom: '1px solid var(--c-glass-border)', minHeight: 52 }}>
          <Icon n="bookmark" s={20} style={{ color: 'var(--acc)' }} />
          <span className="kf-strong" style={{ flex: 1 }}>Saved meals</span>
          <span className="t2">{mealCount}</span>
          <Icon n="chevR" s={18} style={{ color: 'var(--c-ink-tertiary)' }} />
        </a>
        <div className="kf-glass kf-list">
          {list.map((f) => {
            const base = f.presets[0];
            return (
              <div key={f.id} className="kf-row" style={{ paddingRight: 10 }}>
                <a href={`#/foods/${f.id}`} className="kf-row-main" style={{ textDecoration: 'none', minHeight: 44 }} aria-label={`Edit ${f.name}`}>
                  <span className="kf-row-name" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {f.name}{f.isFavourite && <Icon n="star" s={15} fill="currentColor" style={{ color: 'var(--acc)' }} />}
                  </span>
                  <span className="kf-row-sub" style={{ display: 'block' }}>
                    {base.name} · {fmt(f.baseKcal)} kcal · {fmtG(f.baseProtein)} g{f.isEstimate && <span className="kf-estimate"> · Estimate</span>}
                  </span>
                </a>
                <button type="button" className="kf-plus" aria-label={`Log ${f.name} now`}
                  onClick={() => logWithUndo([foodEntry(f, base.id, 1, { dayKey: todayKey, status: 'eaten' })], f.name)}>
                  <Icon n="plus" s={22} w={2.4} />
                </button>
              </div>
            );
          })}
          {!list.length && <div className="kf-row t3">No foods match.</div>}
        </div>
        <p className="kf-label t3" style={{ textAlign: 'center', margin: '4px 0 0' }}>“+” logs one serving to today. Tap a food to edit it.</p>
      </>}
    </div>
  );
}
