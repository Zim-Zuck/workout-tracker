// Every threshold Kun Fuel uses, in one place.

export const KCAL_PER_KG = 7700;

export const ACTIVITY = {
  sedentary: { label: 'Sedentary', mult: 1.2, hint: 'Desk or school, little walking' },
  light: { label: 'Light', mult: 1.375, hint: 'Lifting 2–3×/week, otherwise seated' },
  moderate: { label: 'Moderate', mult: 1.55, hint: 'Lifting 3–5×/week, on your feet a lot' },
  active: { label: 'Very active', mult: 1.725, hint: 'Hard training most days, active job or sport' }
};
export const ACTIVITY_KEYS = ['sedentary', 'light', 'moderate', 'active'];

export const RATE_MIN = 0.25;
export const RATE_MAX_ABS = 1.0;
export const RATE_MAX_BODY_FRACTION = 0.01;
export const RATE_STEP = 0.05;
export const RATE_DEFAULT = 0.5;

export const FLOOR_MALE = 1500;
export const FLOOR_FEMALE = 1200;

export const PROTEIN_PER_KG_MIN = 1.6;
export const PROTEIN_PER_KG_MAX = 2.4;
export const PROTEIN_PER_KG_DEFAULT = 2.0;
export const PROTEIN_PER_KG_STEP = 0.1;

export const TRAINING_TARGET_BUMP = 200;
export const SNACK_BUDGET_DEFAULT = 250;
/** Snack budget bar turns amber at this fraction used. */
export const SNACK_WARN_FRACTION = 0.7;

/** Day status bands, as fractions of that day's target. */
export const OVER_FRACTION = 1.03;
export const UNDER_FRACTION = 0.85;
/** Hero turns "approaching" once eaten reaches this fraction of target. */
export const APPROACH_FRACTION = 0.9;

export const CATCHUP_DAYS = 3;
export const CATCHUP_CAP_FRACTION = 0.05;

export const TREND_WINDOW_DAYS = 7;
export const TREND_MIN_WEIGHINS = 7;
export const RATE_WINDOW_DAYS = 14;
export const RATE_MIN_POINTS = 5;
export const RATE_MIN_SPAN_DAYS = 7;
export const PROJECTION_MIN_RATE = 0.05;
export const PROJECTION_MAX_DAYS = 730;

export const MAINT_WINDOW_DAYS = 28;
export const MAINT_MIN_COMPLETE_DAYS = 7;
export const MAINT_MIN_WEIGHINS = 5;
export const MAINT_MIN_SPAN_DAYS = 7;
export const MAINT_FULL_WEIGHT_DAYS = 21;
export const MAINT_MEDIUM_DAYS = 14;
export const MAINT_HIGH_DAYS = 21;
export const MAINT_SUGGEST_DELTA = 100;

export const UNDO_MS = 5000;
export const RECENTS_LIMIT = 20;
export const RECENCY_HALF_LIFE_DAYS = 10;
export const STALE_EXPORT_DAYS = 7;

export const SERVING_STEP = 0.5;
export const SERVING_MIN = 0.5;
export const WEIGHT_STEP = 0.1;

export const MEAL_SLOTS = ['breakfast', 'lunch', 'dinner', 'snacks'];
export const MEAL_LABEL = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snacks: 'Snacks' };
/** Slot boundaries in minutes after midnight: [start, endExclusive). Snacks wraps midnight. */
export const SLOT_BOUNDS = { breakfast: [240, 690], lunch: [690, 960], dinner: [960, 1320] };

export const SCHEMA_VERSION = 1;
export const DB_NAME = 'kun-fuel';
