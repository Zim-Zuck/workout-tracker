// Derived views over the stored data. Pure: data in, numbers out.
import * as calc from './calc.js';
import { addDays, rangeKeys, weekKeys } from './dates.js';
import { ACTIVITY } from './constants.js';

export function makeModel(data, trainingDays, todayKey) {
  const s = data.settings;
  const liveEntries = data.entries.filter((e) => !e.deletedAt);
  const byDay = new Map();
  for (const e of liveEntries) {
    if (!byDay.has(e.dateKey)) byDay.set(e.dateKey, []);
    byDay.get(e.dateKey).push(e);
  }
  const dayRec = new Map(data.days.map((d) => [d.dateKey, d]));
  const isTraining = (k) => trainingDays.has(k);
  const targetFor = (k) => calc.targetFor(k, s, isTraining);
  const floor = calc.floorFromSettings(s);

  const figures = (k) => calc.dayFigures(byDay.get(k) || [], targetFor(k), s.proteinTarget, s.snackBudgetKcal);
  const isComplete = (k) => !!dayRec.get(k)?.isComplete;
  const status = (k) => {
    const f = figures(k);
    return calc.dayStatus({ eaten: f.eaten, target: f.target, hasEaten: f.hasEaten, isComplete: isComplete(k), isFuture: k > todayKey });
  };
  const dayRow = (k) => {
    const f = figures(k);
    return { dateKey: k, target: f.target, eaten: f.eaten, protein: f.proteinEaten, isComplete: isComplete(k), hasEaten: f.hasEaten };
  };

  const sortedWeights = [...data.weights].sort((a, b) => (a.dateKey < b.dateKey ? -1 : 1));
  const latestWeight = sortedWeights.length ? sortedWeights[sortedWeights.length - 1].kg : s.currentWeightKgAtSetup;
  const formulaTdee = calc.tdee(calc.bmr({ weightKg: latestWeight, heightCm: s.heightCm, age: s.age, sex: s.sex }), s.activityLevel);

  let _maint;
  const maintenance = () => {
    if (_maint) return _maint;
    const keys = rangeKeys(addDays(todayKey, -27), todayKey);
    _maint = calc.maintenanceEstimate({ days: keys.map(dayRow), weights: data.weights, formulaTdee, todayKey });
    return _maint;
  };

  const week = (anyKey) => {
    const keys = weekKeys(anyKey);
    const rows = keys.map(dayRow);
    return { keys, rows, stats: calc.weeklyStats(rows, todayKey, maintenance().estimate) };
  };

  /** Catch-up as seen from `k` (uses the 3 most recent complete days on or before k). */
  const catchUpFrom = (k) => {
    const complete = [];
    for (let d = k, i = 0; i < 60 && complete.length < 3; d = addDays(d, -1), i++) if (isComplete(d)) complete.push(dayRow(d));
    return calc.catchUp(complete, s.calorieTarget, floor);
  };

  return {
    settings: s, todayKey, byDay, isTraining, targetFor, floor, figures, isComplete, status, dayRow, week, maintenance,
    catchUpFrom, formulaTdee, latestWeight, activityLabel: ACTIVITY[s.activityLevel]?.label
  };
}
