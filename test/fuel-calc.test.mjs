// Kun Fuel: calculation library.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as calc from '../fuel/src/lib/calc.js';
import * as D from '../fuel/src/lib/dates.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg || ''} expected ${b} ± ${tol}, got ${a}`);
const prof = { weightKg: 91, heightCm: 178, age: 18, sex: 'male', activityLevel: 'moderate', rateKgPerWeek: 0.5, proteinPerKg: 2.0 };

test('BMR: Mifflin-St Jeor male and female', () => {
  assert.equal(calc.bmr({ weightKg: 91, heightCm: 178, age: 18, sex: 'male' }), 910 + 1112.5 - 90 + 5);
  assert.equal(calc.bmr({ weightKg: 60, heightCm: 165, age: 30, sex: 'female' }), 600 + 1031.25 - 150 - 161);
});

test('TDEE multipliers', () => {
  assert.equal(calc.tdee(1000, 'sedentary'), 1200);
  assert.equal(calc.tdee(1000, 'light'), 1375);
  assert.equal(calc.tdee(1000, 'moderate'), 1550);
  assert.equal(calc.tdee(1000, 'active'), 1725);
});

test('calorie target = round5(TDEE - rate*7700/7)', () => {
  const t = calc.computeTargets(prof);
  const expected = Math.round((calc.bmr(prof) * 1.55 - 550) / 5) * 5;
  assert.equal(t.calorieTarget, expected);
  assert.equal(t.calorieTarget % 5, 0);
});

test('rate range: 0.25 .. min(1.0, 1% body weight) on a 0.05 grid', () => {
  assert.equal(calc.maxRate(91), 0.9);
  assert.equal(calc.maxRate(120), 1.0);
  assert.equal(calc.maxRate(62), 0.6);
  assert.equal(calc.clampRate(2, 91), 0.9);
  assert.equal(calc.clampRate(0.1, 91), 0.25);
  assert.equal(calc.clampRate(0.47, 91), 0.45);
});

test('floor = max(BMR, 1500 male / 1200 female)', () => {
  assert.equal(calc.calorieFloor(1937.5, 'male'), 1938);
  assert.equal(calc.calorieFloor(1300, 'male'), 1500);
  assert.equal(calc.calorieFloor(1100, 'female'), 1200);
});

test('setup refuses a target below the floor and offers a safe rate', () => {
  const small = { weightKg: 55, heightCm: 160, age: 18, sex: 'female', activityLevel: 'sedentary', rateKgPerWeek: 0.55, proteinPerKg: 2 };
  const t = calc.computeTargets(small);
  assert.equal(t.belowFloor, true);
  assert.ok(t.calorieTarget < t.floor);
  if (t.safeRate != null) {
    const ok = calc.computeTargets({ ...small, rateKgPerWeek: t.safeRate });
    assert.equal(ok.belowFloor, false);
  }
  assert.equal(calc.computeTargets(prof).belowFloor, false);
});

test('protein target rounds to nearest 5 g', () => {
  assert.equal(calc.proteinTarget(1.9, 91), 175); // 172.9
  assert.equal(calc.proteinTarget(2.0, 91), 180); // 182 -> 180
  assert.equal(calc.proteinTarget(1.6, 50), 80);
});

test('targetFor uses the training target only when enabled and on a training day', () => {
  const s = { calorieTarget: 2300, trainingTargetEnabled: true, trainingCalorieTarget: 2500 };
  const train = (k) => k === '2026-12-05';
  assert.equal(calc.targetFor('2026-12-05', s, train), 2500);
  assert.equal(calc.targetFor('2026-12-06', s, train), 2300);
  assert.equal(calc.targetFor('2026-12-05', { ...s, trainingTargetEnabled: false }, train), 2300);
});

const E = (kcal, protein, status = 'eaten', mealSlot = 'lunch', extra = {}) => ({ kcal, protein, status, mealSlot, ...extra });

test('day figures: planned is excluded from eaten; sample day 2,300 / 1,420 / 880', () => {
  const f = calc.dayFigures([E(620, 64, 'eaten', 'breakfast'), E(610, 32), E(190, 2, 'eaten', 'snacks'), E(720, 48, 'planned', 'dinner'), E(999, 9, 'eaten', 'lunch', { deletedAt: 1 })], 2300, 170, 250);
  assert.equal(f.eaten, 1420);
  assert.equal(f.left, 880);
  assert.equal(f.planned, 720);
  assert.equal(f.projectedLeft, 160);
  assert.equal(f.proteinEaten, 98);
  assert.equal(f.proteinLeft, 72);
  assert.equal(f.snackUsed, 190);
});

test('hero state boundaries', () => {
  assert.equal(calc.heroState({ eaten: 1420, planned: 720, target: 2300 }), 'onTrack');
  assert.equal(calc.heroState({ eaten: 1420, planned: 900, target: 2300 }), 'approaching');
  assert.equal(calc.heroState({ eaten: 2070, planned: 0, target: 2300 }), 'approaching'); // exactly 90%
  assert.equal(calc.heroState({ eaten: 2069, planned: 0, target: 2300 }), 'onTrack');
  assert.equal(calc.heroState({ eaten: 2300, planned: 0, target: 2300 }), 'approaching');
  assert.equal(calc.heroState({ eaten: 2301, planned: 0, target: 2300 }), 'over');
});

test('day status at exactly 103% and 85%', () => {
  const st = (eaten, extra = {}) => calc.dayStatus({ eaten, target: 2000, hasEaten: eaten > 0, isComplete: true, isFuture: false, ...extra });
  assert.equal(st(2060), 'onTarget'); // exactly 103%
  assert.equal(st(2061), 'over');
  assert.equal(st(1700), 'onTarget'); // exactly 85%
  assert.equal(st(1699), 'under');
  assert.equal(st(1500, { isComplete: false }), 'partial');
  assert.equal(st(0, { isComplete: false }), 'notLogged');
  assert.equal(st(0, { isFuture: true }), 'future');
});

test('meal slot boundaries', () => {
  const at = (h, m) => calc.mealSlotForTime(new Date(2026, 11, 5, h, m));
  assert.equal(at(3, 59), 'snacks');
  assert.equal(at(4, 0), 'breakfast');
  assert.equal(at(11, 29), 'breakfast');
  assert.equal(at(11, 30), 'lunch');
  assert.equal(at(15, 59), 'lunch');
  assert.equal(at(16, 0), 'dinner');
  assert.equal(at(21, 59), 'dinner');
  assert.equal(at(22, 0), 'snacks');
  assert.equal(at(0, 0), 'snacks');
});

test('weekly stats ignore incomplete and future days', () => {
  const rows = [
    { dateKey: '2026-11-30', target: 2300, eaten: 2260, protein: 150, isComplete: true, hasEaten: true },
    { dateKey: '2026-12-01', target: 2300, eaten: 2010, protein: 160, isComplete: true, hasEaten: true },
    { dateKey: '2026-12-02', target: 2300, eaten: 2540, protein: 150, isComplete: true, hasEaten: true },
    { dateKey: '2026-12-03', target: 2300, eaten: 1610, protein: 120, isComplete: false, hasEaten: true },
    { dateKey: '2026-12-04', target: 2300, eaten: 2230, protein: 148, isComplete: true, hasEaten: true },
    { dateKey: '2026-12-05', target: 2300, eaten: 1420, protein: 98, isComplete: false, hasEaten: true },
    { dateKey: '2026-12-06', target: 2300, eaten: 0, protein: 0, isComplete: true, hasEaten: false } // future
  ];
  const w = calc.weeklyStats(rows, '2026-12-05', 2780);
  assert.equal(w.completeDays, 4);
  assert.equal(w.avgKcal, 2260);
  assert.equal(w.withinTarget, 3);
  assert.equal(w.daysLogged, 6);
  assert.equal(w.totalDeficit, (2780 * 4) - (2260 + 2010 + 2540 + 2230));
});

test('catch-up: cap at 5% of target and never below the floor; advisory shape', () => {
  const days = [{ dateKey: '2026-12-02', eaten: 2540, target: 2300 }, { dateKey: '2026-12-03', eaten: 2300, target: 2300 }, { dateKey: '2026-12-04', eaten: 2300, target: 2300 }];
  const c = calc.catchUp(days, 2300, 1800);
  assert.equal(c.cut, 80); // 240 / 3
  assert.equal(c.suggested, 2220);
  const big = calc.catchUp([{ dateKey: 'a', eaten: 3500, target: 2300 }], 2300, 1800);
  assert.equal(big.cut, 115); // capped at 5% = 115
  const nearFloor = calc.catchUp([{ dateKey: 'a', eaten: 3500, target: 1850 }], 1850, 1800);
  assert.equal(nearFloor.suggested, 1800);
  assert.equal(calc.catchUp([{ dateKey: 'a', eaten: 2000, target: 2300 }], 2300, 1800), null);
  // only the 3 most recent days count; an old overshoot is ignored
  const old = [{ dateKey: '2026-11-01', eaten: 4000, target: 2300 }, ...days.map((d) => ({ ...d, eaten: 2300 }))];
  assert.equal(calc.catchUp(old, 2300, 1800), null);
});

test('weight trend needs 7 weigh-ins; trailing 7-day mean', () => {
  const six = Array.from({ length: 6 }, (_, i) => ({ dateKey: D.addDays('2026-11-01', i), kg: 90 - i * 0.1 }));
  assert.ok(calc.weightTrend(six).every((p) => p.trend === null));
  const seven = [...six, { dateKey: '2026-11-07', kg: 89.4 }];
  const t = calc.weightTrend(seven);
  near(t[6].trend, (90 + 89.9 + 89.8 + 89.7 + 89.6 + 89.5 + 89.4) / 7, 0.01);
  assert.equal(t[0].trend, 90);
});

test('regression rate needs 5 points spanning 7 days', () => {
  const today = '2026-12-05';
  const four = [0, 3, 6, 9].map((i) => ({ dateKey: D.addDays(today, -i), kg: 90 + i * 0.1 }));
  assert.equal(calc.regressionRate(four, today), null);
  const narrow = [0, 1, 2, 3, 4, 5].map((i) => ({ dateKey: D.addDays(today, -i), kg: 90 }));
  assert.equal(calc.regressionRate(narrow, today), null); // span 5 days
  const ok = Array.from({ length: 14 }, (_, i) => ({ dateKey: D.addDays(today, -i), kg: 90 + (i / 7) * 0.5 }));
  near(calc.regressionRate(ok, today), -0.5, 1e-9);
});

test('projected goal date edge cases', () => {
  const today = '2026-12-05';
  assert.equal(calc.projectGoal(90.5, 85, -0.5, today).date, D.addDays(today, 77));
  assert.equal(calc.projectGoal(90, 85, -0.04, today).reason, 'flat');
  assert.equal(calc.projectGoal(90, 85, 0.2, today).reason, 'flat');
  assert.equal(calc.projectGoal(84, 85, -0.5, today).reason, 'reached');
  assert.equal(calc.projectGoal(130, 85, -0.1, today).reason, 'far');
  assert.equal(calc.projectGoal(null, 85, -0.5, today).reason, 'needData');
});

test('adaptive maintenance sanity: 2,300 kcal and -0.5 kg/week over 28 days ≈ 2,850', () => {
  const today = '2026-12-28';
  const days = [], weights = [];
  for (let i = 0; i < 28; i++) {
    const k = D.addDays(today, -27 + i);
    days.push({ dateKey: k, eaten: 2300, isComplete: true });
    weights.push({ dateKey: k, kg: 92 - (0.5 / 7) * i });
  }
  const m = calc.maintenanceEstimate({ days, weights, formulaTdee: 2700, todayKey: today });
  assert.equal(m.kind, 'adaptive');
  near(m.adaptive, 2850, 5, 'adaptive');
  near(m.estimate, 2850, 5, 'blended (full weight at 28 days)');
  assert.equal(m.confidence, 'high');
});

test('maintenance: formula only without enough data; blend and confidence bands', () => {
  const today = '2026-12-28';
  const mk = (n) => Array.from({ length: n }, (_, i) => ({ dateKey: D.addDays(today, -i), eaten: 2300, isComplete: true }));
  const w = Array.from({ length: 10 }, (_, i) => ({ dateKey: D.addDays(today, -i), kg: 90 }));
  assert.equal(calc.maintenanceEstimate({ days: mk(6), weights: w, formulaTdee: 2700, todayKey: today }).kind, 'formula');
  assert.equal(calc.maintenanceEstimate({ days: mk(10), weights: w.slice(0, 4), formulaTdee: 2700, todayKey: today }).kind, 'formula');
  const m10 = calc.maintenanceEstimate({ days: mk(10), weights: w, formulaTdee: 2700, todayKey: today });
  assert.equal(m10.confidence, 'low');
  near(m10.estimate, (10 / 21) * 2300 + (11 / 21) * 2700, 1); // flat weight -> adaptive = intake
  assert.equal(calc.maintenanceEstimate({ days: mk(14), weights: w, formulaTdee: 2700, todayKey: today }).confidence, 'medium');
  assert.equal(calc.maintenanceEstimate({ days: mk(20), weights: w, formulaTdee: 2700, todayKey: today }).confidence, 'medium');
  assert.equal(calc.maintenanceEstimate({ days: mk(21), weights: w, formulaTdee: 2700, todayKey: today }).confidence, 'high');
});

test('suggested target only at medium+ confidence and a gap over 100', () => {
  const s = { calorieTarget: 2300, rateKgPerWeek: 0.5 };
  assert.equal(calc.suggestedTarget({ estimate: 2850, confidence: 'high' }, s, 1800), null); // 2300 exactly
  assert.equal(calc.suggestedTarget({ estimate: 3000, confidence: 'medium' }, s, 1800), 2450);
  assert.equal(calc.suggestedTarget({ estimate: 3000, confidence: 'low' }, s, 1800), null);
  assert.equal(calc.suggestedTarget({ estimate: 2000, confidence: 'high' }, s, 1800), 1800);
});

test('serving values scale by preset multiplier and servings', () => {
  const stew = { baseKcal: 320, baseProtein: 38, presets: [{ id: 'base', name: '1 plate', multiplier: 1 }, { id: 'cup', name: '1 cup', multiplier: 0.5 }] };
  assert.deepEqual(calc.servingValues(stew, 'cup', 1), { kcal: 160, protein: 19, servingLabel: '1 cup' });
  assert.deepEqual(calc.servingValues(stew, 'base', 2), { kcal: 640, protein: 76, servingLabel: '2 plate' });
  const meal = { items: [{ foodId: 'a', servings: 1 }, { foodId: 'b', servings: 1 }, { foodId: 'c', servings: 1 }] };
  const foods = new Map([['a', { baseKcal: 330, baseProtein: 7, presets: [{ id: 'base', name: '1 plate', multiplier: 1 }] }], ['b', stew], ['c', { baseKcal: 70, baseProtein: 3, presets: [{ id: 'base', name: '1 cup', multiplier: 1 }] }]]);
  const t = calc.mealTotals(meal, foods);
  assert.equal(t.kcal, 720);
  assert.equal(t.protein, 48);
});

test('recents weight recency and frequency; search is tolerant and boosts recents', () => {
  const now = Date.UTC(2026, 11, 5);
  const day = 86400000;
  const entries = [
    { foodId: 'old', loggedAt: now - 60 * day }, { foodId: 'old', loggedAt: now - 61 * day }, { foodId: 'old', loggedAt: now - 62 * day },
    { foodId: 'fresh', loggedAt: now - 1 * day },
    { foodId: 'freq', loggedAt: now - 3 * day }, { foodId: 'freq', loggedAt: now - 4 * day },
    { savedMealId: 'meal', loggedAt: now - 2 * day },
    { foodId: null, loggedAt: now }
  ];
  const r = calc.rankRecents(entries, now);
  assert.deepEqual(r.map((x) => x.key), ['f:freq', 'f:fresh', 'm:meal', 'f:old']);
  const items = [{ key: 'f:1', name: 'Grilled chicken' }, { key: 'f:2', name: 'Chips' }, { key: 'm:3', name: 'Chicken and rice' }, { key: 'f:4', name: 'Muriwo (greens)' }];
  const res = calc.searchItems('CHI', items);
  assert.deepEqual(res.map((x) => x.key).sort(), ['f:1', 'f:2', 'm:3']);
  assert.equal(calc.searchItems('muriwo greens', items)[0].key, 'f:4');
  assert.equal(calc.searchItems('grilledchick', items)[0].key, 'f:1');
  const boosted = calc.searchItems('chi', items, new Map([['f:1', 5]]));
  assert.equal(boosted[0].key, 'f:1');
});

test('date keys are local and DST-safe', () => {
  assert.equal(D.dateKey(new Date(2026, 11, 5, 23, 59)), '2026-12-05');
  assert.equal(D.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(D.daysBetween('2026-03-01', '2026-04-01'), 31);
  assert.equal(D.weekStart('2026-12-05'), '2026-11-30'); // Saturday -> Monday
  assert.equal(D.weekStart('2026-11-30'), '2026-11-30');
  assert.equal(D.isValidKey('2026-02-30'), false);
});
