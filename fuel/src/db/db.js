// Kun Fuel's own IndexedDB database ("kun-fuel"). Raw IndexedDB, the same way
// Kun Workouts does it. Never touches Kun Workouts' "lift-db".
import { DB_NAME } from '../lib/constants.js';
import { STORES } from '../lib/backup.js';

export const DB_VERSION = 1;
const SETTINGS_KEY = 'settings';

/** Numbered migrations. Add `if (oldVersion < 2) { ... }` for the next change. */
export function applyFuelUpgrades(db, oldVersion) {
  if (oldVersion < 1) {
    db.createObjectStore('settings', { keyPath: 'key' });
    db.createObjectStore('foods', { keyPath: 'id' });
    db.createObjectStore('savedMeals', { keyPath: 'id' });
    const e = db.createObjectStore('entries', { keyPath: 'id' });
    e.createIndex('dateKey', 'dateKey');
    db.createObjectStore('days', { keyPath: 'dateKey' });
    db.createObjectStore('weights', { keyPath: 'dateKey' });
  }
}

const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const done = (t) => new Promise((res, rej) => { t.oncomplete = () => res(); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('Transaction aborted')); });

let _db = null;
export function openFuelDB(name = DB_NAME) {
  if (_db) return _db;
  _db = new Promise((resolve, reject) => {
    if (!('indexedDB' in globalThis)) { reject(new Error('IndexedDB is not available in this browser.')); return; }
    const r = indexedDB.open(name, DB_VERSION);
    r.onupgradeneeded = (ev) => applyFuelUpgrades(r.result, ev.oldVersion);
    r.onsuccess = () => {
      const db = r.result;
      db.onversionchange = () => { db.close(); _db = null; };
      resolve(db);
    };
    r.onerror = () => reject(r.error || new Error('Could not open the database.'));
    r.onblocked = () => reject(new Error('Another tab is holding Kun Fuel open. Close it and try again.'));
  }).catch((e) => { _db = null; throw e; });
  return _db;
}
export function _resetForTests() { _db = null; }

const strip = ({ key, ...rest }) => rest;

export async function loadAll() {
  const db = await openFuelDB();
  const t = db.transaction(STORES, 'readonly');
  const [settings, foods, savedMeals, entries, days, weights] = await Promise.all(STORES.map((s) => req(t.objectStore(s).getAll())));
  return { settings: settings[0] ? strip(settings[0]) : null, foods, savedMeals, entries, days, weights };
}

/**
 * Apply a batch of writes in ONE transaction: all or nothing.
 * ops: [{ store, put: record } | { store, del: key }]
 */
export async function writeBatch(ops) {
  if (!ops.length) return;
  const db = await openFuelDB();
  const names = [...new Set(ops.map((o) => o.store))];
  const t = db.transaction(names, 'readwrite');
  const finished = done(t);
  try {
    for (const o of ops) {
      const s = t.objectStore(o.store);
      if (o.del !== undefined) s.delete(o.del);
      else s.put(o.store === 'settings' ? { ...o.put, key: SETTINGS_KEY } : o.put);
    }
  } catch (e) {
    // A synchronous throw (e.g. a record without its key) does NOT abort the
    // transaction by itself; the earlier puts would commit. Abort explicitly.
    try { t.abort(); } catch { /* already finished */ }
    finished.catch(() => {});
    throw e;
  }
  await finished;
}

/** Replace every store with `data` (import). One transaction. */
export async function replaceAll(data) {
  const db = await openFuelDB();
  const t = db.transaction(STORES, 'readwrite');
  for (const s of STORES) t.objectStore(s).clear();
  if (data.settings) t.objectStore('settings').put({ ...data.settings, key: SETTINGS_KEY });
  const finished = done(t);
  try {
    for (const s of STORES.slice(1)) for (const rec of data[s]) t.objectStore(s).put(rec);
  } catch (e) {
    try { t.abort(); } catch { /* already finished */ }
    finished.catch(() => {});
    throw e;
  }
  await finished;
}

/** Permanently remove soft-deleted records (run at start). */
export async function purgeDeleted() {
  const db = await openFuelDB();
  const names = ['foods', 'savedMeals', 'entries'];
  const t = db.transaction(names, 'readwrite');
  for (const n of names) {
    const s = t.objectStore(n);
    const cur = s.openCursor();
    cur.onsuccess = () => {
      const c = cur.result;
      if (!c) return;
      if (c.value.deletedAt) c.delete();
      c.continue();
    };
  }
  await done(t);
}

/** Best-effort raw dump for the error screen's Export button. */
export async function rawDump() {
  const db = await openFuelDB();
  const t = db.transaction([...db.objectStoreNames], 'readonly');
  const out = {};
  await Promise.all([...db.objectStoreNames].map(async (n) => { out[n] = await req(t.objectStore(n).getAll()); }));
  return out;
}
