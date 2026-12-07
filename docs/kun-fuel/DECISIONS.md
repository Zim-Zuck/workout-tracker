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
