// Local-time date keys ("YYYY-MM-DD"). Never converted through UTC: a key is
// the calendar day on the device's clock, which is what "today" means to a person.

const pad = (n) => String(n).padStart(2, '0');

export function dateKey(d = new Date()) {
  const x = d instanceof Date ? d : new Date(d);
  return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
}

/** Local midnight of a key, as a Date. */
export function keyToDate(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key, n) {
  const d = keyToDate(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

/** Whole days from a to b (b - a), immune to DST because it works on calendar fields. */
export function daysBetween(a, b) {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

export function isValidKey(key) {
  return typeof key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(key) && dateKey(keyToDate(key)) === key;
}

/** Monday of the week containing key. */
export function weekStart(key) {
  const dow = (keyToDate(key).getDay() + 6) % 7;
  return addDays(key, -dow);
}

export function weekKeys(key) {
  const s = weekStart(key);
  return Array.from({ length: 7 }, (_, i) => addDays(s, i));
}

export function rangeKeys(start, end) {
  const out = [];
  for (let k = start; k <= end; k = addDays(k, 1)) out.push(k);
  return out;
}

const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MO_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const weekdayName = (key) => WD[keyToDate(key).getDay()];
export const weekdayShort = (key) => WD[keyToDate(key).getDay()].slice(0, 3);
export const dayMonth = (key) => { const d = keyToDate(key); return `${d.getDate()} ${MO[d.getMonth()]}`; };
export const monthYear = (key) => { const d = keyToDate(key); return `${MO_LONG[d.getMonth()]} ${d.getFullYear()}`; };
export const monthShort = (key) => MO[keyToDate(key).getMonth()];
/** "late Feb" style label for a projected date. */
export function partOfMonth(key) {
  const d = keyToDate(key);
  const part = d.getDate() <= 10 ? 'early' : d.getDate() <= 20 ? 'mid' : 'late';
  return `${part} ${MO[d.getMonth()]}`;
}
export function weekRangeLabel(startKey) {
  const end = addDays(startKey, 6);
  const a = keyToDate(startKey), b = keyToDate(end);
  return a.getMonth() === b.getMonth()
    ? `${a.getDate()} – ${b.getDate()} ${MO[b.getMonth()]}`
    : `${a.getDate()} ${MO[a.getMonth()]} – ${b.getDate()} ${MO[b.getMonth()]}`;
}
