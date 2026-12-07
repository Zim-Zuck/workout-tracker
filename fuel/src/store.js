// App state: every store held in memory, written through to IndexedDB.
// Screens read synchronously from the snapshot, so nothing ever waits on a spinner.
import { useSyncExternalStore } from 'react';
import * as db from './db/db.js';
import { seedFoods, seedMeals } from './db/seed.js';
import { getTrainingDays } from './db/trainingDays.js';
import { buildBackup } from './lib/backup.js';
import { UNDO_MS, SCHEMA_VERSION } from './lib/constants.js';
import { addDays, dateKey } from './lib/dates.js';

let state = {
  status: 'loading', // loading | ready | error
  error: null,
  data: { settings: null, foods: [], savedMeals: [], entries: [], days: [], weights: [] },
  training: { available: false, days: new Set() },
  toast: null
};
const subs = new Set();
const set = (patch) => { state = { ...state, ...patch }; subs.forEach((f) => f()); };
const setData = (patch) => set({ data: { ...state.data, ...patch } });

export const getState = () => state;
export function useStore(selector = (s) => s) {
  return selector(useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state));
}

export const uid = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);

function fail(err) {
  console.error(err);
  set({ status: 'error', error: err?.name === 'QuotaExceededError' ? 'Your device is out of storage space for Kun Fuel.' : (err?.message || String(err)) });
}

async function write(ops) {
  try { await db.writeBatch(ops); } catch (e) { fail(e); throw e; }
}

export async function init() {
  try {
    await db.openFuelDB();
    await db.purgeDeleted();
    let data = await db.loadAll();
    if (!data.settings && !data.foods.length && !data.savedMeals.length) {
      const now = Date.now();
      const foods = seedFoods(now), meals = seedMeals(now);
      await db.writeBatch([...foods.map((f) => ({ store: 'foods', put: f })), ...meals.map((m) => ({ store: 'savedMeals', put: m }))]);
      data = { ...data, foods, savedMeals: meals };
      try { await navigator.storage?.persist?.(); } catch { /* not supported */ }
    }
    set({ status: 'ready', data });
    refreshTraining();
  } catch (e) {
    fail(e);
  }
}

export async function refreshTraining() {
  const today = dateKey();
  const t = await getTrainingDays(addDays(today, -400), addDays(today, 14));
  set({ training: t });
}

// ---------- Generic helpers ----------

const replaceIn = (list, rec, key = 'id') => {
  const i = list.findIndex((x) => x[key] === rec[key]);
  if (i < 0) return [...list, rec];
  const next = list.slice(); next[i] = rec; return next;
};

async function putRecords(storeName, recs, key = 'id') {
  let list = state.data[storeName];
  for (const r of recs) list = replaceIn(list, r, key);
  setData({ [storeName]: list });
  await write(recs.map((r) => ({ store: storeName, put: r })));
}

let toastTimer = null;
function showToast(message, undo) {
  clearTimeout(toastTimer);
  const id = uid();
  set({ toast: { id, message, undo } });
  toastTimer = setTimeout(() => { if (state.toast?.id === id) set({ toast: null }); }, UNDO_MS);
}
export const dismissToast = () => set({ toast: null });
export const notify = (message) => showToast(message, null);
export const notifyUndo = (message, undo) => showToast(message, undo);

/** Soft delete with Undo; hard delete once the Undo window closes. */
async function softDelete(storeName, id, message) {
  const rec = state.data[storeName].find((x) => x.id === id);
  if (!rec) return;
  await putRecords(storeName, [{ ...rec, deletedAt: Date.now() }]);
  showToast(message, async () => {
    const cur = state.data[storeName].find((x) => x.id === id);
    if (cur) await putRecords(storeName, [{ ...cur, deletedAt: null }]);
    dismissToast();
  });
  setTimeout(async () => {
    const cur = state.data[storeName].find((x) => x.id === id);
    if (cur?.deletedAt) {
      setData({ [storeName]: state.data[storeName].filter((x) => x.id !== id) });
      await write([{ store: storeName, del: id }]).catch(() => {});
    }
  }, UNDO_MS + 300);
}

// ---------- Settings ----------

export async function saveSettings(patch) {
  const now = Date.now();
  const next = { snackBudgetKcal: 250, trainingTargetEnabled: false, trainingCalorieTarget: null, todayLayout: 'ring', lastExportAt: null, createdAt: now, ...state.data.settings, ...patch, schemaVersion: SCHEMA_VERSION };
  setData({ settings: next });
  await write([{ store: 'settings', put: next }]);
}

// ---------- Entries ----------

export async function addEntries(list) {
  const now = Date.now();
  const recs = list.map((e) => ({ id: uid(), loggedAt: now, createdAt: now, deletedAt: null, foodId: null, savedMealId: null, isSnack: false, ...e }));
  await putRecords('entries', recs);
  return recs;
}
export async function updateEntry(id, patch) {
  const rec = state.data.entries.find((e) => e.id === id);
  if (rec) await putRecords('entries', [{ ...rec, ...patch }]);
}
export const deleteEntry = (id) => softDelete('entries', id, 'Entry removed');

/** Hard-remove entries that were just created (Undo right after logging). */
export async function removeEntriesNow(ids) {
  const set1 = new Set(ids);
  setData({ entries: state.data.entries.filter((e) => !set1.has(e.id)) });
  await write(ids.map((id) => ({ store: 'entries', del: id })));
}

// ---------- Days ----------

export async function setDayComplete(key, isComplete) {
  await putRecords('days', [{ dateKey: key, isComplete, completedAt: isComplete ? Date.now() : null }], 'dateKey');
}

// ---------- Foods and meals ----------

export async function saveFood(food) {
  const now = Date.now();
  const rec = { isFilling: false, isFavourite: false, isSnack: false, isPackaged: false, isEstimate: false, createdAt: now, deletedAt: null, ...food, id: food.id || uid(), updatedAt: now };
  await putRecords('foods', [rec]);
  return rec;
}
export const deleteFood = (id) => softDelete('foods', id, 'Food deleted');

export async function saveMeal(meal) {
  const rec = { createdAt: Date.now(), deletedAt: null, ...meal, id: meal.id || uid() };
  await putRecords('savedMeals', [rec]);
  return rec;
}
export const deleteMeal = (id) => softDelete('savedMeals', id, 'Saved meal deleted');

// ---------- Weights ----------

export async function saveWeight(key, kg) {
  const prev = state.data.weights.find((w) => w.dateKey === key);
  await putRecords('weights', [{ dateKey: key, kg, createdAt: prev?.createdAt || Date.now() }], 'dateKey');
}

// ---------- Backup ----------

export function exportBackup() {
  const live = (xs) => xs.filter((x) => !x.deletedAt);
  const d = state.data;
  return buildBackup({ ...d, foods: live(d.foods), savedMeals: live(d.savedMeals), entries: live(d.entries) });
}
export async function markExported() {
  if (state.data.settings) await saveSettings({ lastExportAt: Date.now() });
}
export async function importData(data) {
  try {
    await db.replaceAll(data);
    set({ data: await db.loadAll() });
  } catch (e) { fail(e); }
}
