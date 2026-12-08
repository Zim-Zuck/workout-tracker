// Logging: turns a food, a saved meal, a repeat or a custom entry into entry
// records. kcal and protein are SNAPSHOTS: later food edits never touch them.
import { addEntries, removeEntriesNow, notifyUndo, dismissToast } from './store.js';
import { servingValues, mealTotals, mealSlotForTime, servingLabel, fmt } from './lib/calc.js';
import { addDays } from './lib/dates.js';

const slotFor = (isSnack, override, now = new Date()) => (isSnack ? 'snacks' : override || mealSlotForTime(now));

export function foodEntry(food, presetId, servings, { dayKey, status, slot }) {
  const v = servingValues(food, presetId, servings);
  const preset = food.presets.find((p) => p.id === presetId) || food.presets[0];
  return {
    dateKey: dayKey, status, mealSlot: slotFor(food.isSnack, slot), name: food.name, servingLabel: v.servingLabel, unitLabel: preset.name,
    servings, kcal: v.kcal, protein: v.protein, foodId: food.id, isSnack: !!food.isSnack, source: 'food'
  };
}

export function mealEntry(meal, foodsById, { dayKey, status, slot, items }) {
  const m = items ? { ...meal, items } : meal;
  const t = mealTotals(m, foodsById);
  return {
    dateKey: dayKey, status, mealSlot: slotFor(false, slot), name: meal.name, servingLabel: t.parts.map((p) => p.food.name).join(', '), unitLabel: null,
    servings: 1, kcal: t.kcal, protein: t.protein, savedMealId: meal.id, isSnack: false, source: 'meal'
  };
}

export function customEntry({ name, kcal, protein }, { dayKey, status, slot }) {
  return {
    dateKey: dayKey, status, mealSlot: slot || mealSlotForTime(new Date()), name: name.trim() || 'Custom entry', servingLabel: 'Custom', unitLabel: null,
    servings: 1, kcal: Math.round(kcal), protein: Math.round((protein || 0) * 10) / 10, isSnack: slot === 'snacks', source: 'custom'
  };
}

/** Log, then offer Undo on the same toast. */
export async function logWithUndo(list, label) {
  const recs = await addEntries(list);
  const kcal = recs.reduce((a, e) => a + e.kcal, 0);
  notifyUndo(`${label} · ${fmt(kcal)} kcal`, async () => { await removeEntriesNow(recs.map((r) => r.id)); dismissToast(); });
  return recs;
}

/** Entries for "Repeat yesterday's lunch", relative to dayKey. */
export function yesterdaysLunch(entries, dayKey) {
  const y = addDays(dayKey, -1);
  return entries.filter((e) => !e.deletedAt && e.dateKey === y && e.mealSlot === 'lunch');
}
export function lastSnack(entries) {
  return entries.filter((e) => !e.deletedAt && e.mealSlot === 'snacks').sort((a, b) => (b.loggedAt || 0) - (a.loggedAt || 0))[0] || null;
}
export const copyEntry = (e, { dayKey, status, slot }) => ({
  dateKey: dayKey, status, mealSlot: slot || e.mealSlot, name: e.name, servingLabel: e.servingLabel, unitLabel: e.unitLabel ?? null, servings: e.servings,
  kcal: e.kcal, protein: e.protein, foodId: e.foodId ?? null, savedMealId: e.savedMealId ?? null, isSnack: !!e.isSnack, source: 'repeat'
});

export function relabel(entry, servings) {
  const per = entry.servings ? entry.kcal / entry.servings : entry.kcal;
  const perP = entry.servings ? entry.protein / entry.servings : entry.protein;
  const label = entry.unitLabel ? servingLabel(entry.unitLabel, servings)
    : entry.source === 'meal' || entry.source === 'custom' || !entry.unitLabel ? (servings === 1 ? baseLabel(entry) : `${servings} × ${baseLabel(entry)}`) : entry.servingLabel;
  return { servings, kcal: Math.round(per * servings), protein: Math.round(perP * servings * 10) / 10, servingLabel: label };
}
const baseLabel = (e) => e.servingLabel.replace(/^[\d.]+ × /, '');
