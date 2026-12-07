// Backup file format. Pure: build and validate, no I/O.
import { SCHEMA_VERSION } from './constants.js';
import { isValidKey } from './dates.js';

export const STORES = ['settings', 'foods', 'savedMeals', 'entries', 'days', 'weights'];

export function buildBackup(data, now = Date.now()) {
  const stores = {};
  for (const s of STORES) stores[s] = s === 'settings' ? (data.settings ? [data.settings] : []) : [...(data[s] || [])];
  return { app: 'kun-fuel', schemaVersion: SCHEMA_VERSION, exportedAt: new Date(now).toISOString(), stores };
}

const isNum = (x) => typeof x === 'number' && Number.isFinite(x);
const isStr = (x) => typeof x === 'string' && x.length > 0;

/** Returns { ok: true, data } or { ok: false, error }. data has the in-memory shape. */
export function validateBackup(obj) {
  const fail = (error) => ({ ok: false, error });
  if (!obj || typeof obj !== 'object') return fail('This file is not a Kun Fuel backup.');
  if (obj.app !== 'kun-fuel') return fail('This file is not a Kun Fuel backup.');
  if (!isNum(obj.schemaVersion) || obj.schemaVersion > SCHEMA_VERSION) return fail('This backup comes from a newer version of Kun Fuel.');
  const st = obj.stores;
  if (!st || typeof st !== 'object') return fail('The backup is missing its data.');
  for (const s of STORES) if (!Array.isArray(st[s])) return fail(`The backup is missing "${s}".`);
  const bad = (what) => fail(`The backup has an invalid ${what} record.`);
  for (const f of st.foods) if (!isStr(f.id) || !isStr(f.name) || !isNum(f.baseKcal) || !isNum(f.baseProtein) || !Array.isArray(f.presets) || !f.presets.length) return bad('food');
  for (const m of st.savedMeals) if (!isStr(m.id) || !isStr(m.name) || !Array.isArray(m.items)) return bad('saved meal');
  for (const e of st.entries) if (!isStr(e.id) || !isValidKey(e.dateKey) || !isNum(e.kcal) || !isNum(e.protein) || !['eaten', 'planned'].includes(e.status)) return bad('entry');
  for (const d of st.days) if (!isValidKey(d.dateKey)) return bad('day');
  for (const w of st.weights) if (!isValidKey(w.dateKey) || !isNum(w.kg)) return bad('weight');
  const settings = st.settings[0] || null;
  if (settings && (!isNum(settings.calorieTarget) || !isNum(settings.proteinTarget))) return bad('settings');
  return {
    ok: true,
    data: { settings, foods: st.foods, savedMeals: st.savedMeals, entries: st.entries, days: st.days, weights: st.weights }
  };
}

export const backupFileName = (now = new Date()) => {
  const p = (n) => String(n).padStart(2, '0');
  return `kun-fuel-backup-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.json`;
};
