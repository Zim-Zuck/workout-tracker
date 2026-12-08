# Kun Fuel: decisions

## Discovery findings (P0)
- Kun Workouts: React 18 + Vite 6, plain JSX (no TypeScript), Tailwind 3 driven by `src/theme/tokens.js`, lucide-react icons, recharts.
- No router library: `src/App.jsx` switches screens with state. Vite `base: './'` (relative), so the app works under any path.
- Storage: raw IndexedDB (`src/db/database.js`), database `lift-db` v4. Workouts live in the `workouts` store: `date` (ms timestamp), `status` (`'finished'` when complete), `isActive` (0/1).
- PWA: hand-written `public/sw.js`, with `scripts/inject-sw-assets.mjs` writing the hashed asset list and the cache version at build time. Registered from `src/main.jsx` (production only), with a reload on `controllerchange`.
- Hosting: no vercel.json or netlify.toml in the repo.
- Tests: `node --test test/*.test.mjs` with fake-indexeddb. There is no lint or typecheck script.
- Baseline: 507 pass, 5 skipped, and 1 file already failing before any Fuel work: `test/progressMetrics.test.mjs` imports `test/fixtures/trainingFixture.mjs`, which `.gitignore` (`fixtures/`) excludes. Not touched.
- Design files: supplied by the user as a zip, copied to `design/kun-fuel/`. Frames were rendered from `design/kun-fuel/_gen/*.js` (the generator sources) for reference.

## Answers the user gave before the build
1. Design files: attached (see above).
2. Fuel is its own page and web app on the same site, not a screen inside Workouts.
3. Language and tooling: whatever is easiest with good results. Plain JSX, matching the repo; no TypeScript, no new linter.
4. Fuel data is device-only and is not part of the Supabase backup. Confirmed.
5. Work is committed and pushed to its own branch, `kun-fuel`.

## Architecture
- **Separate HTML entry.** `fuel/index.html` is a second Vite input (multi-page build) and is served at `/fuel/`. It has its own manifest (`public/fuel/manifest.webmanifest`, scope `./` = `/fuel/`), so it installs as its own home-screen app. Kun Workouts' entry chunk is unchanged in size. Shared vendor code (React) may be split into a shared chunk by Vite.
- **Source lives in `fuel/src/`, outside `src/`.** Tailwind scans `./src/**`, so keeping Fuel out of that glob means none of Fuel's class names can add utilities to Workouts' CSS. Fuel uses plain CSS with `kf-` classes and tokens declared on `.kf-app`, loaded only by the Fuel page. Nothing can leak into Workouts.
- **Hash routing** (`#/week`, `#/foods/abc`, ...). `/fuel/` is always a real file (`fuel/index.html`), so no host rewrite rules are needed on any static host.
- **One service worker.** Workouts' `sw.js` (scope `/`) already controls `/fuel/`. Its `activate` deletes every cache that is not its own, so a second Fuel worker's cache would be wiped on every Workouts deploy. The existing worker is therefore extended instead: the Fuel shell files are added to `APP_SHELL`, and offline navigations under `/fuel/` fall back to `fuel/index.html`. Fuel's hashed chunks land in `dist/assets`, which the inject script already precaches. Fuel registers `../sw.js`, with the same reload-on-controllerchange behaviour as Workouts.
- **Storage:** raw IndexedDB, matching Workouts. Database `kun-fuel`, version 1, with a numbered `applyFuelUpgrades()` migration function. The data is small (one person), so every store is loaded into memory at start; screens then render synchronously, with no spinners. Writes go to IDB in transactions.
- **Icons:** lucide-react (already a dependency). No new runtime dependencies.
- **Charts:** hand-rolled SVG (small, matches the design exactly), not recharts.

## Design vs brief (brief wins on logic)
- Activity: the design shows 3 segments (Light / Moderate / Active). The brief specifies 4 multipliers, so there are 4 segments: Sedentary, Light, Moderate, Very active.
- Rate slider: the design caps it at 0.75. The brief's rule (0.25 to min(1.0, 1% of body weight), step 0.05) is used.
- Catch-up card: the design shows "Use this plan / Keep 2,300". The brief makes catch-up advisory only, so the card shows the suggested days and a "Got it" dismiss, and never changes a target.
- Settings: the design has a Units section (kg/lb, cm/ft). The brief bans imperial units, so that section is replaced by "Today layout" (Ring / Numeral).
- Setup: the design says "Step 1 of 2". There is one step, so the label is omitted.
- Accent: Lagoon only. Dusk is not built.

## Judgement calls during the build
- **Hero state overlap.** "Eaten ≥ 90% with nothing planned" satisfies both the on-track and the approaching rules. Approaching wins, as the more specific of the two.
- **Adaptive maintenance start point.** A 7-day trend lags less when its window is only partly filled. The start trend is therefore taken at the first weigh-in whose 7-day window is fully covered by earlier data (falling back to the first point), so both ends lag equally. With this rule the brief's sanity case (2,300 kcal, −0.5 kg/week, 28 days) comes out at 2,850.
- **Catch-up** uses the 3 most recent complete days on or before today. It suggests aiming for (target − cut) on each of the next three days, with the cut capped at 5% and never below the floor. It is shown only in the current week on Week, never alters any target, and "Got it" hides it for the session.
- **Weekly deficit** is computed against the current maintenance estimate (adaptive when there is enough data, otherwise the formula).
- **Formula TDEE** for maintenance uses the latest weigh-in, falling back to the setup weight. Targets themselves are only recalculated when Setup is saved.
- **Recents** score each distinct food or saved meal as a sum over its uses of 0.5^(age in days / 10), so recency and frequency both count. With fewer than 6 recents, the list is padded with favourites and then other foods A–Z. Custom entries are not in Recents.
- **Search:** case- and accent-insensitive; every query word must appear, with a space-insensitive fallback ("grilledchick"). Prefix and word-start matches rank higher, and recents get a boost.
- **Saved meals log as ONE entry** (named after the meal, with a kcal/protein snapshot), matching the design's single "Usual dinner" row. Tapping a food in a meal's detail changes its serving for that logging only; the pencil edits the saved meal itself.
- **Serving presets:** saved meal items carry an optional `presetId`. Entries carry `unitLabel` (the preset name) so a servings change can relabel them ("1.5 plate").
- **Snack-flagged foods** always log to Snacks. Custom entries get a meal picker ("to Dinner") next to the Custom entry label, defaulting to the time-of-day slot.
- **Logging confirms with an Undo toast** ("Protein shake · 200 kcal"). Undoing a just-logged entry removes it outright; deletes of older records are soft, with a 5-second Undo, and are purged after that or on the next start.
- **Toast position:** at the top while a sheet is open or on screens without the tab bar, so it never covers a sheet's controls.
- **Future days:** planning only ("Eat now" disabled, no Mark day complete). Past days are fully editable. The FAB reads "Plan" on future days.
- **Validation ranges:** height 120–230 cm, weight 35–250 kg, age 13–90, goal below current weight, food kcal 0–5,000, protein 0–300 g, weigh-in 30–300 kg.
- **Settings target editing:** the daily target can be edited directly but not below the floor. "Edit setup" recalculates everything.
- **Stale-backup banner** (Settings only): shown when the last export, or setup if there has never been one, is more than 7 days old.
- **Persistent storage** is requested on first run. Headless Chromium reports `persisted() === false` (browsers grant it heuristically), so the request is made but its result is not relied on.
- **Training-day adapter:** if `lift-db` doesn't exist, opening it would create an empty v1 database, and Kun Workouts' own v1 migration would then be skipped. The adapter therefore checks `indexedDB.databases()` first, and also aborts in `onupgradeneeded` as a second guard. Tested with fake-indexeddb; also verified in a real browser that `lift-db` is byte-identical before and after using Fuel.
- **Workouts' Settings row:** one row in its About section, "Kun Fuel · Open nutrition tracker", a plain link to `./fuel/`. A one-line change.
- **Service worker:** `public/sw.js` gained Fuel's shell files in `APP_SHELL` and a navigation fallback (`fuel/index.html` under `/fuel/`). The fallback scope is resolved lazily, because the existing SW test loads the worker with a minimal fake `self.location`.
- **Lint and typecheck:** the repo has neither, and the user said to do what is easiest with good results, so none were added. "Typecheck/lint" in the checklist is covered by a clean production build (which fails on syntax and import errors) plus the tests.
- **Today with no lift-db:** the Training/Rest chip is hidden. Future days only show it when they are training days.
- **Fonts:** Fuel reuses Kun Workouts' self-hosted Inter Tight files (`/fonts/`). No CDN.
