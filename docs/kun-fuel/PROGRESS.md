# Kun Fuel: progress

Branch: `kun-fuel`. Open at `/fuel/` (relative to wherever Kun Workouts is served).

- [x] P0 Discovery
- [x] P1 Foundation
- [x] P2 Calculation library plus tests
- [x] P3 Setup, onboarding, Settings
- [x] P4 Today, Quick Add, entry sheet, Undo
- [x] P5 Foods library, food edit, saved meals
- [x] P6 Week and Weight
- [x] P7 Training-day adapter, Workouts Settings row, PWA
- [x] P8 QA pass

Current phase: done
Next action: none. All acceptance items verified (see QA below).

Note: the pure library (P2) was written and committed before the UI shell (P1), so screens could be built on tested maths.

## QA record (P8)
- `npm run build`: passes. `npm test`: 545 pass, 1 skipped, 1 fail. The failure is the pre-existing `test/progressMetrics.test.mjs`, whose fixture file is gitignored and missing from the repo (it failed before any Fuel work).
- Fuel tests: `test/fuel-calc.test.mjs` (21), `test/fuel-db.test.mjs` (7), `test/fuel-build.test.mjs` (4).
- Playwright against `vite preview` at 390×844:
  - First-run setup and the floor block; logging via one-tap "+" (~340 ms), stepper, search, saved meal, plan, custom entry, and repeat yesterday's lunch.
  - Entry edit, delete with Undo and no dialog, Mark eaten, day complete, past and future days.
  - Food edit keeps snapshots; food delete with Undo.
  - Export, import, and bad-file rejection.
  - Week, Month, Weight with 24 days of history; both Today layouts, including over target.
  - Offline reload of `/fuel/` and `/fuel/#/week`; Kun Workouts also loads offline.
  - No external requests, no page errors. Workouts' `lift-db` unchanged.
