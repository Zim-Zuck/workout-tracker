// The ONLY link between Kun Fuel and Kun Workouts: a read-only look at which
// days had a finished workout.
//
// Safety rules:
// - Opens "lift-db" WITHOUT a version, so it never triggers an upgrade.
// - If the database does not exist, opening it would CREATE an empty v1
//   database, and Kun Workouts' own v1 migration would then be skipped on its
//   next start. So the open is aborted in onupgradeneeded (which only fires for
//   a database that does not exist yet), and nothing is created.
// - Read-only transaction, connection closed straight away, closes itself if
//   Kun Workouts asks to upgrade.
// - Never throws: any failure returns an empty result.
import { dateKey } from '../lib/dates.js';

const WORKOUTS_DB = 'lift-db';

/** Pure: workout records -> Set of local date keys with a completed session. */
export function trainingKeysFromWorkouts(workouts, startKey, endKey) {
  const out = new Set();
  for (const w of workouts || []) {
    if (!w || w.deletedAt) continue;
    const finished = w.status ? w.status === 'finished' : !w.isActive;
    if (!finished || w.isActive === 1 || w.isActive === true) continue;
    const ts = typeof w.date === 'number' ? w.date : typeof w.startTime === 'number' ? w.startTime : null;
    if (ts == null || !Number.isFinite(ts)) continue;
    const k = dateKey(new Date(ts));
    if (k >= startKey && k <= endKey) out.add(k);
  }
  return out;
}

function openReadOnly(idb) {
  return new Promise((resolve) => {
    let r;
    try { r = idb.open(WORKOUTS_DB); } catch { resolve(null); return; }
    r.onupgradeneeded = () => { try { r.transaction.abort(); } catch { /* ignore */ } };
    r.onsuccess = () => {
      const db = r.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
    r.onerror = (e) => { e?.preventDefault?.(); resolve(null); };
    r.onblocked = () => resolve(null);
  });
}

/**
 * @returns {Promise<{available: boolean, days: Set<string>}>}
 */
export async function getTrainingDays(startKey, endKey, idb = globalThis.indexedDB) {
  const none = { available: false, days: new Set() };
  try {
    if (!idb) return none;
    if (typeof idb.databases === 'function') {
      const list = await idb.databases();
      if (!list.some((d) => d.name === WORKOUTS_DB)) return none;
    }
    const db = await openReadOnly(idb);
    if (!db) return none;
    try {
      if (!db.objectStoreNames.contains('workouts')) return none;
      const t = db.transaction('workouts', 'readonly');
      const all = await new Promise((res, rej) => {
        const q = t.objectStore('workouts').getAll();
        q.onsuccess = () => res(q.result);
        q.onerror = () => rej(q.error);
      });
      return { available: true, days: trainingKeysFromWorkouts(all, startKey, endKey) };
    } finally {
      db.close();
    }
  } catch {
    return none;
  }
}
