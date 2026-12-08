// Kun Fuel's arithmetic. Pure functions: no I/O, no React, no clock unless a
// date is passed in. Every number on screen comes through here.
import * as C from './constants.js';
import { addDays, daysBetween, weekKeys } from './dates.js';

export const round5 = (x) => Math.round(x / 5) * 5;
export const round1 = (x) => Math.round(x * 10) / 10;
const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const mean = (xs) => (xs.length ? sum(xs) / xs.length : 0);

// ---------- Targets ----------

/** Mifflin-St Jeor. */
export function bmr({ weightKg, heightCm, age, sex }) {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return sex === 'female' ? base - 161 : base + 5;
}

export function tdee(bmrValue, activityLevel) {
  const a = C.ACTIVITY[activityLevel] || C.ACTIVITY.moderate;
  return bmrValue * a.mult;
}

export const dailyDeficit = (rateKgPerWeek) => (rateKgPerWeek * C.KCAL_PER_KG) / 7;

export function calorieFloor(bmrValue, sex) {
  return Math.max(Math.round(bmrValue), sex === 'female' ? C.FLOOR_FEMALE : C.FLOOR_MALE);
}

/** Fastest allowed rate for a body weight, on the 0.05 grid. */
export function maxRate(weightKg) {
  const cap = Math.min(C.RATE_MAX_ABS, C.RATE_MAX_BODY_FRACTION * weightKg);
  return round2(Math.max(C.RATE_MIN, Math.floor(cap / C.RATE_STEP + 1e-9) * C.RATE_STEP));
}

export function clampRate(rate, weightKg) {
  const r = Math.round(rate / C.RATE_STEP) * C.RATE_STEP;
  return round2(Math.min(maxRate(weightKg), Math.max(C.RATE_MIN, r)));
}
const round2 = (x) => Math.round(x * 100) / 100;

export const proteinTarget = (perKg, weightKg) => round5(perKg * weightKg);

/**
 * Everything Setup needs to preview and validate.
 * `safeRate` is the fastest rate on the grid whose target is not below the floor
 * (null if even the slowest is below it).
 */
export function computeTargets(p) {
  const b = bmr(p);
  const t = tdee(b, p.activityLevel);
  const floor = calorieFloor(b, p.sex);
  const calorieTarget = round5(t - dailyDeficit(p.rateKgPerWeek));
  let safeRate = null;
  for (let r = maxRate(p.weightKg); r >= C.RATE_MIN - 1e-9; r = round2(r - C.RATE_STEP)) {
    if (round5(t - dailyDeficit(r)) >= floor) { safeRate = r; break; }
  }
  return {
    bmr: b,
    tdee: t,
    floor,
    calorieTarget,
    belowFloor: calorieTarget < floor,
    safeRate,
    proteinTarget: proteinTarget(p.proteinPerKg, p.weightKg),
    maxRate: maxRate(p.weightKg)
  };
}

/** Floor from stored settings (uses the weight the settings were made with). */
export function floorFromSettings(s) {
  if (!s) return C.FLOOR_MALE;
  return calorieFloor(bmr({ weightKg: s.currentWeightKgAtSetup, heightCm: s.heightCm, age: s.age, sex: s.sex }), s.sex);
}

/** The calorie target for one date. All day and week maths goes through here. */
export function targetFor(dateKeyValue, settings, isTrainingDay) {
  if (settings.trainingTargetEnabled && settings.trainingCalorieTarget && isTrainingDay(dateKeyValue)) {
    return settings.trainingCalorieTarget;
  }
  return settings.calorieTarget;
}

// ---------- One day ----------

const live = (xs) => xs.filter((x) => !x.deletedAt);

export function dayFigures(entries, target, protTarget, snackBudget = C.SNACK_BUDGET_DEFAULT) {
  const es = live(entries);
  const eatenE = es.filter((e) => e.status === 'eaten');
  const plannedE = es.filter((e) => e.status === 'planned');
  const eaten = sum(eatenE.map((e) => e.kcal));
  const planned = sum(plannedE.map((e) => e.kcal));
  const proteinEaten = sum(eatenE.map((e) => e.protein));
  const proteinPlanned = sum(plannedE.map((e) => e.protein));
  const snackUsed = sum(eatenE.filter((e) => e.mealSlot === 'snacks').map((e) => e.kcal));
  return {
    target,
    eaten,
    planned,
    left: target - eaten,
    projectedLeft: target - eaten - planned,
    proteinTarget: protTarget,
    proteinEaten,
    proteinPlanned,
    proteinLeft: protTarget - proteinEaten,
    proteinProjectedLeft: protTarget - proteinEaten - proteinPlanned,
    snackBudget,
    snackUsed,
    snackLeft: snackBudget - snackUsed,
    hasEaten: eatenE.length > 0,
    hasEntries: es.length > 0
  };
}

/** "onTrack" | "approaching" | "over". Approaching wins over on-track where both apply. */
export function heroState({ eaten, planned, target }) {
  if (eaten > target) return 'over';
  if (eaten + planned > target || eaten >= target * C.APPROACH_FRACTION) return 'approaching';
  return 'onTrack';
}

export function snackState({ snackUsed, snackBudget }) {
  if (snackUsed > snackBudget) return 'over';
  if (snackBudget > 0 && snackUsed >= snackBudget * C.SNACK_WARN_FRACTION) return 'approaching';
  return 'ok';
}

/** Week strip / calendar status. "future" for days after today. */
export function dayStatus({ eaten, target, hasEaten, isComplete, isFuture }) {
  if (isFuture) return 'future';
  if (!isComplete) return hasEaten ? 'partial' : 'notLogged';
  if (eaten > target * C.OVER_FRACTION) return 'over';
  if (eaten < target * C.UNDER_FRACTION) return 'under';
  return 'onTarget';
}

export function mealSlotForTime(d) {
  const m = d.getHours() * 60 + d.getMinutes();
  for (const slot of ['breakfast', 'lunch', 'dinner']) {
    const [a, b] = C.SLOT_BOUNDS[slot];
    if (m >= a && m < b) return slot;
  }
  return 'snacks';
}

// ---------- Week ----------

/**
 * days: [{ dateKey, target, eaten, protein, isComplete, hasEaten }]
 * Only complete days that are not in the future feed the averages.
 */
export function weeklyStats(days, todayKey, maintenance) {
  const counted = days.filter((d) => d.isComplete && d.dateKey <= todayKey);
  const n = counted.length;
  return {
    completeDays: n,
    avgKcal: n ? Math.round(mean(counted.map((d) => d.eaten))) : null,
    avgTarget: n ? Math.round(mean(counted.map((d) => d.target))) : null,
    withinTarget: counted.filter((d) => d.eaten <= d.target * C.OVER_FRACTION).length,
    avgProtein: n ? Math.round(mean(counted.map((d) => d.protein))) : null,
    daysLogged: days.filter((d) => d.hasEaten && d.dateKey <= todayKey).length,
    elapsedDays: days.filter((d) => d.dateKey <= todayKey).length,
    totalDeficit: n && maintenance ? Math.round(sum(counted.map((d) => maintenance - d.eaten))) : null
  };
}

/**
 * Advisory catch-up. completeDays: the most recent complete days (any order),
 * each { dateKey, eaten, target }. Uses the latest CATCHUP_DAYS of them.
 * Returns null when there is nothing to suggest.
 */
export function catchUp(completeDays, target, floor) {
  const recent = [...completeDays].sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1)).slice(0, C.CATCHUP_DAYS);
  const overshoot = Math.max(0, sum(recent.map((d) => d.eaten - d.target)));
  if (!overshoot) return null;
  let cut = round5(Math.min(overshoot / C.CATCHUP_DAYS, C.CATCHUP_CAP_FRACTION * target));
  cut = Math.min(cut, Math.max(0, target - floor));
  if (cut <= 0) return null;
  const worst = recent.reduce((a, d) => (d.eaten - d.target > a.eaten - a.target ? d : a), recent[0]);
  return { overshoot: Math.round(overshoot), cut, suggested: target - cut, cap: round5(C.CATCHUP_CAP_FRACTION * target), worst };
}

// ---------- Weight ----------

/**
 * weights: [{ dateKey, kg }] in any order. Returns ascending points with
 * `trend` = mean of weigh-ins in the trailing 7 days (inclusive), or null
 * until there are at least TREND_MIN_WEIGHINS weigh-ins in total.
 */
export function weightTrend(weights) {
  const pts = [...weights].sort((a, b) => (a.dateKey < b.dateKey ? -1 : 1));
  const enough = pts.length >= C.TREND_MIN_WEIGHINS;
  return pts.map((p) => {
    if (!enough) return { ...p, trend: null };
    const win = pts.filter((q) => q.dateKey <= p.dateKey && daysBetween(q.dateKey, p.dateKey) < C.TREND_WINDOW_DAYS);
    return { ...p, trend: round2(mean(win.map((q) => q.kg))) };
  });
}

/** Least-squares slope (kg per week) of raw weigh-ins over the last 14 days. */
export function regressionRate(weights, todayKey) {
  const start = addDays(todayKey, -(C.RATE_WINDOW_DAYS - 1));
  const pts = weights.filter((w) => w.dateKey >= start && w.dateKey <= todayKey);
  if (pts.length < C.RATE_MIN_POINTS) return null;
  const xs = pts.map((p) => daysBetween(start, p.dateKey));
  const span = Math.max(...xs) - Math.min(...xs);
  if (span < C.RATE_MIN_SPAN_DAYS) return null;
  const mx = mean(xs), my = mean(pts.map((p) => p.kg));
  let num = 0, den = 0;
  pts.forEach((p, i) => { num += (xs[i] - mx) * (p.kg - my); den += (xs[i] - mx) ** 2; });
  return den ? (num / den) * 7 : null;
}

/** Projected goal date key, or null with a reason. */
export function projectGoal(trendNow, goal, rate, todayKey) {
  if (trendNow == null || rate == null) return { date: null, reason: 'needData' };
  if (trendNow <= goal) return { date: null, reason: 'reached' };
  if (rate >= -C.PROJECTION_MIN_RATE) return { date: null, reason: 'flat' };
  const days = Math.round(((trendNow - goal) / Math.abs(rate)) * 7);
  if (days > C.PROJECTION_MAX_DAYS) return { date: null, reason: 'far' };
  return { date: addDays(todayKey, days), reason: null };
}

/**
 * Adaptive maintenance.
 * days: [{ dateKey, eaten, isComplete }] (any range; only the last 28 days ending today are used)
 * weights: [{ dateKey, kg }]
 */
export function maintenanceEstimate({ days, weights, formulaTdee, todayKey }) {
  const start = addDays(todayKey, -(C.MAINT_WINDOW_DAYS - 1));
  const complete = days.filter((d) => d.isComplete && d.dateKey >= start && d.dateKey <= todayKey);
  const trendPts = weightTrend(weights);
  const inWin = trendPts.filter((p) => p.dateKey >= start && p.dateKey <= todayKey);
  const span = inWin.length ? daysBetween(inWin[0].dateKey, inWin[inWin.length - 1].dateKey) : 0;
  const base = { formula: Math.round(formulaTdee), completeDays: complete.length, weighIns: inWin.length };
  const enoughWeights = inWin.length >= C.MAINT_MIN_WEIGHINS && span >= C.MAINT_MIN_SPAN_DAYS;
  if (complete.length < C.MAINT_MIN_COMPLETE_DAYS || !enoughWeights) {
    return { ...base, estimate: Math.round(formulaTdee), adaptive: null, confidence: null, kind: 'formula' };
  }
  // Trend values from a short window lag less than full ones. Prefer a start
  // point whose 7-day window is fully covered by earlier data, so both ends lag
  // equally and the slope is unbiased; fall back to the first point.
  const firstEver = trendPts.find((p) => p.trend != null)?.dateKey;
  const withTrend = inWin.filter((p) => p.trend != null);
  const end = withTrend[withTrend.length - 1];
  let startPt = withTrend.find((p) => firstEver && daysBetween(firstEver, p.dateKey) >= C.TREND_WINDOW_DAYS - 1);
  if (!startPt || !end || daysBetween(startPt.dateKey, end.dateKey) < C.MAINT_MIN_SPAN_DAYS) startPt = withTrend[0];
  let adaptive;
  if (!startPt || !end || startPt === end) {
    // Fewer than 7 weigh-ins ever: no trend yet, use raw end points.
    const a = inWin[0], b = inWin[inWin.length - 1];
    adaptive = mean(complete.map((d) => d.eaten)) - ((b.kg - a.kg) * C.KCAL_PER_KG) / Math.max(1, span);
  } else {
    const spanDays = Math.max(1, daysBetween(startPt.dateKey, end.dateKey));
    adaptive = mean(complete.map((d) => d.eaten)) - ((end.trend - startPt.trend) * C.KCAL_PER_KG) / spanDays;
  }
  const w = Math.min(1, complete.length / C.MAINT_FULL_WEIGHT_DAYS);
  const estimate = w * adaptive + (1 - w) * formulaTdee;
  const confidence = complete.length >= C.MAINT_HIGH_DAYS ? 'high' : complete.length >= C.MAINT_MEDIUM_DAYS ? 'medium' : 'low';
  return { ...base, estimate: Math.round(estimate), adaptive: Math.round(adaptive), confidence, kind: 'adaptive' };
}

/** "Update target to X?" — null unless confidence is at least medium and the gap is > 100 kcal. */
export function suggestedTarget(maint, settings, floor) {
  if (!maint || !maint.confidence || maint.confidence === 'low') return null;
  const x = round5(Math.max(floor, maint.estimate - dailyDeficit(settings.rateKgPerWeek)));
  return Math.abs(x - settings.calorieTarget) > C.MAINT_SUGGEST_DELTA ? x : null;
}

// ---------- Logging helpers ----------

export function servingValues(food, presetId, servings) {
  const preset = food.presets.find((p) => p.id === presetId) || food.presets[0];
  const mult = (preset?.multiplier ?? 1) * servings;
  return {
    kcal: Math.round(food.baseKcal * mult),
    protein: round1(food.baseProtein * mult),
    servingLabel: servingLabel(preset?.name || '1 serving', servings)
  };
}

/** "1 plate" × 2 → "2 plates"? Plurals are unreliable; use "2 × 1 plate" except for 1. */
export function servingLabel(name, servings) {
  if (servings === 1) return name;
  const m = /^1 (.+)$/.exec(name);
  if (m) return `${fmtServings(servings)} ${m[1]}`;
  return `${fmtServings(servings)} × ${name}`;
}
export const fmtServings = (n) => (Number.isInteger(n) ? String(n) : String(round2(n)));

export function mealTotals(meal, foodsById) {
  let kcal = 0, protein = 0;
  const parts = [];
  for (const it of meal.items) {
    const f = foodsById.get(it.foodId);
    if (!f || f.deletedAt) continue;
    const v = servingValues(f, it.presetId, it.servings);
    kcal += v.kcal; protein += v.protein;
    parts.push({ ...it, food: f, ...v });
  }
  return { kcal, protein: round1(protein), parts };
}

/**
 * Most relevant distinct foods and saved meals: each use adds a weight that
 * halves every RECENCY_HALF_LIFE_DAYS, so frequency and recency both count.
 */
export function rankRecents(entries, now = Date.now(), limit = C.RECENTS_LIMIT) {
  const score = new Map();
  for (const e of entries) {
    if (e.deletedAt) continue;
    const key = e.savedMealId ? `m:${e.savedMealId}` : e.foodId ? `f:${e.foodId}` : null;
    if (!key) continue;
    const age = Math.max(0, (now - (e.loggedAt || e.createdAt || now)) / 86400000);
    score.set(key, (score.get(key) || 0) + Math.pow(0.5, age / C.RECENCY_HALF_LIFE_DAYS));
  }
  return [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([k, s]) => ({ key: k, score: s }));
}

export const normalize = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Tolerant local search. items: [{ key, name }]. A match needs every query
 * token to appear in the name (spaces ignored as a fallback). Prefix and
 * word-start matches rank higher; recent keys get a boost.
 */
export function searchItems(query, items, recentScores = new Map()) {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(' ');
  const qCompact = q.replace(/ /g, '');
  const out = [];
  for (const it of items) {
    const n = normalize(it.name);
    const nCompact = n.replace(/ /g, '');
    let s = 0;
    if (tokens.every((t) => n.includes(t))) {
      s = 10;
      if (n.startsWith(q)) s += 20;
      else if (tokens.every((t) => (' ' + n).includes(' ' + t))) s += 10;
    } else if (nCompact.includes(qCompact)) {
      s = 5;
    } else continue;
    s += Math.min(15, (recentScores.get(it.key) || 0) * 3);
    out.push({ ...it, score: s });
  }
  return out.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

// ---------- Formatting ----------

export const fmt = (n) => (n == null || Number.isNaN(n) ? '–' : Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
export const fmtG = (n) => (n == null ? '–' : String(Math.round(n)));
export const fmtKg = (n) => (n == null ? '–' : (Math.round(n * 10) / 10).toFixed(1));

export { weekKeys };
