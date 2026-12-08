// Kun Fuel: database, backup round trip, snapshots, training-day adapter.
import 'fake-indexeddb/auto';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as db from '../fuel/src/db/db.js';
import { buildBackup, validateBackup } from '../fuel/src/lib/backup.js';
import { seedFoods, seedMeals } from '../fuel/src/db/seed.js';
import { getTrainingDays, trainingKeysFromWorkouts } from '../fuel/src/db/trainingDays.js';
import { mealTotals } from '../fuel/src/lib/calc.js';

const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const wipe = (name) => new Promise((res) => { const d = indexedDB.deleteDatabase(name); d.onsuccess = d.onerror = d.onblocked = res; });

async function fresh() {
  const c = await db.openFuelDB().catch(() => null);
  c?.close();
  db._resetForTests();
  await wipe('kun-fuel');
}

test('seed data matches the brief', () => {
  const foods = seedFoods(1);
  assert.equal(foods.length, 14);
  assert.ok(foods.every((f) => f.isEstimate && f.presets[0].multiplier === 1));
  const byId = new Map(foods.map((f) => [f.id, f]));
  const dinner = seedMeals(1).find((m) => m.name === 'Usual dinner');
  const t = mealTotals(dinner, byId);
  assert.deepEqual([t.kcal, t.protein], [720, 48]);
  assert.ok(byId.get('seed-chips').isSnack && byId.get('seed-chips').isPackaged);
  assert.ok(byId.get('seed-popcorn').isSnack && !byId.get('seed-popcorn').isPackaged);
});

test('schema v1 creates every store; batch writes are atomic', async () => {
  await fresh();
  const c = await db.openFuelDB();
  assert.deepEqual([...c.objectStoreNames].sort(), ['days', 'entries', 'foods', 'savedMeals', 'settings', 'weights']);
  await db.writeBatch([{ store: 'foods', put: seedFoods(1)[0] }, { store: 'settings', put: { calorieTarget: 2300, proteinTarget: 170 } }]);
  // a batch with a bad record (missing key) must leave nothing behind
  await assert.rejects(db.writeBatch([{ store: 'weights', put: { dateKey: '2026-12-01', kg: 90 } }, { store: 'weights', put: { kg: 1 } }]));
  const all = await db.loadAll();
  assert.equal(all.foods.length, 1);
  assert.equal(all.settings.calorieTarget, 2300);
  assert.equal(all.weights.length, 0);
});

test('editing or deleting a food never changes logged entries (snapshots)', async () => {
  await fresh();
  const stew = seedFoods(1).find((f) => f.id === 'seed-beef-stew');
  const entry = { id: 'e1', dateKey: '2026-12-01', loggedAt: 1, mealSlot: 'dinner', status: 'eaten', name: 'Beef stew', servingLabel: '1 plate', servings: 1, kcal: 320, protein: 38, foodId: stew.id, savedMealId: null, isSnack: false, source: 'food', createdAt: 1, deletedAt: null };
  await db.writeBatch([{ store: 'foods', put: stew }, { store: 'entries', put: entry }]);
  await db.writeBatch([{ store: 'foods', put: { ...stew, baseKcal: 500, baseProtein: 10 } }]);
  await db.writeBatch([{ store: 'foods', put: { ...stew, deletedAt: 5 } }]);
  await db.purgeDeleted();
  const all = await db.loadAll();
  assert.equal(all.foods.length, 0);
  assert.deepEqual(all.entries[0], entry);
});

test('export / import round trip', async () => {
  await fresh();
  const data = {
    settings: { heightCm: 178, age: 18, sex: 'male', activityLevel: 'moderate', currentWeightKgAtSetup: 91, goalWeightKg: 85, rateKgPerWeek: 0.5, proteinPerKg: 1.9, calorieTarget: 2300, proteinTarget: 170, snackBudgetKcal: 250, trainingTargetEnabled: false, trainingCalorieTarget: null, todayLayout: 'ring', lastExportAt: null, createdAt: 1, schemaVersion: 1 },
    foods: seedFoods(1), savedMeals: seedMeals(1),
    entries: [{ id: 'e1', dateKey: '2026-12-01', loggedAt: 1, mealSlot: 'lunch', status: 'planned', name: 'X', servingLabel: '1', servings: 1, kcal: 100, protein: 5, foodId: null, savedMealId: null, isSnack: false, source: 'custom', createdAt: 1, deletedAt: null }],
    days: [{ dateKey: '2026-12-01', isComplete: true, completedAt: 2 }],
    weights: [{ dateKey: '2026-12-01', kg: 90.4, createdAt: 3 }]
  };
  await db.replaceAll(data);
  const file = JSON.parse(JSON.stringify(buildBackup(await db.loadAll(), 0)));
  assert.equal(file.schemaVersion, 1);
  const v = validateBackup(file);
  assert.equal(v.ok, true);
  await db.replaceAll({ settings: null, foods: [], savedMeals: [], entries: [], days: [], weights: [] });
  assert.equal((await db.loadAll()).foods.length, 0);
  await db.replaceAll(v.data);
  const back = await db.loadAll();
  const sortById = (xs) => [...xs].sort((a, b) => String(a.id || a.dateKey).localeCompare(String(b.id || b.dateKey)));
  for (const k of ['foods', 'savedMeals', 'entries', 'days', 'weights']) assert.deepEqual(sortById(back[k]), sortById(data[k]), k);
  assert.deepEqual(back.settings, data.settings);
});

test('backup validation rejects bad files', () => {
  assert.equal(validateBackup(null).ok, false);
  assert.equal(validateBackup({ app: 'lift' }).ok, false);
  assert.equal(validateBackup({ app: 'kun-fuel', schemaVersion: 99, stores: {} }).ok, false);
  const good = buildBackup({ settings: null, foods: [], savedMeals: [], entries: [], days: [], weights: [] });
  assert.equal(validateBackup(good).ok, true);
  assert.equal(validateBackup({ ...good, stores: { ...good.stores, weights: [{ dateKey: 'nope', kg: 1 }] } }).ok, false);
});

test('training-day adapter: finished workouts only, local dates', () => {
  const at = (d, h) => new Date(2026, 11, d, h).getTime();
  const ws = [
    { date: at(1, 18), status: 'finished', isActive: 0 },
    { date: at(2, 9), status: 'active', isActive: 1 },
    { date: at(3, 23), isActive: 0 },           // legacy record with no status
    { date: at(4, 7), status: 'finished', isActive: 0, deletedAt: 5 },
    { date: at(20, 7), status: 'finished', isActive: 0 } // out of range
  ];
  assert.deepEqual([...trainingKeysFromWorkouts(ws, '2026-12-01', '2026-12-10')].sort(), ['2026-12-01', '2026-12-03']);
});

test('training-day adapter never creates lift-db and reads it read-only', async () => {
  await wipe('lift-db');
  const none = await getTrainingDays('2026-12-01', '2026-12-31');
  assert.equal(none.available, false);
  const names = (await indexedDB.databases()).map((d) => d.name);
  assert.ok(!names.includes('lift-db'), 'adapter must not create the workouts database');

  // Without databases() the abort-in-upgrade path must also leave nothing behind.
  const noList = Object.create(indexedDB); noList.databases = undefined;
  const r2 = await getTrainingDays('2026-12-01', '2026-12-31', { open: (n) => indexedDB.open(n) });
  assert.equal(r2.available, false);
  assert.ok(!(await indexedDB.databases()).map((d) => d.name).includes('lift-db'));

  // A real workouts database at v4: read it, and verify nothing changed.
  const open = indexedDB.open('lift-db', 4);
  open.onupgradeneeded = () => { const s = open.result.createObjectStore('workouts', { keyPath: 'id' }); s.createIndex('date', 'date'); };
  const w = await req(open);
  const t = w.transaction('workouts', 'readwrite');
  t.objectStore('workouts').put({ id: 'a', date: new Date(2026, 11, 5, 17).getTime(), status: 'finished', isActive: 0 });
  await new Promise((res) => { t.oncomplete = res; });
  w.close();
  const got = await getTrainingDays('2026-12-01', '2026-12-31');
  assert.equal(got.available, true);
  assert.deepEqual([...got.days], ['2026-12-05']);
  const again = await req(indexedDB.open('lift-db'));
  assert.equal(again.version, 4);
  assert.equal((await req(again.transaction('workouts').objectStore('workouts').getAll())).length, 1);
  again.close();

  // Unreadable schema: degrade silently.
  await wipe('lift-db');
  const o2 = indexedDB.open('lift-db', 2);
  o2.onupgradeneeded = () => o2.result.createObjectStore('other');
  (await req(o2)).close();
  assert.equal((await getTrainingDays('2026-12-01', '2026-12-31')).available, false);
  await wipe('lift-db');
});
