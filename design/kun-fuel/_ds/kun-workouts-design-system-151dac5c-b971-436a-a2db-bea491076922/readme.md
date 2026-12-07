# Kun Workouts — Design System

**Kun Workouts** is a modern, offline-first workout tracker (iPhone PWA) with an optional social layer: a community feed, friends, 1v1 "Beat My PR" challenges, leaderboards and a weekly recap. Training data lives on-device (IndexedDB); an optional account adds the community.

Visual language: **Ambient Glass** — a dark, warm, single-column phone app. Content sits on a maroon→black gradient; translucent glass cards group only what belongs together. One typeface, two weights, four accents, each with exactly one meaning.

## Sources
- Codebase: `workout-tracker/` (mounted, read-only; Vite + React + Tailwind PWA). Key files: `DESIGN.md` (the written system), `src/theme/tokens.js` (single source of truth), `src/index.css`, `src/ui/*` (component library), `src/pages/Today.jsx`, `WorkoutScreen.jsx`, `Social.jsx`.
- No Figma, no slide decks, no logo file supplied.

## Products
One product: the **mobile app** (tabs: Today · History · Progress · Community · Settings). See `ui_kits/app/`.

## Content fundamentals
- **Plain, calm, second-person.** Short sentences, no hype. "Head back to Today to start one — your split is already picked and the weights are already loaded."
- **Sentence case** for everything except the `KUN WORKOUTS` wordmark and 11px micro eyebrows (UPPERCASE, +0.14em): "Next workout", "Last session", "This week".
- **Name the action, not the state.** Empty states always give one door: "Add a friend and their PRs show up here." Never "No data yet".
- **Sessions are named by split** (`Pull`), never "Afternoon Workout". Tabs: **Today**, **Community** (not "Social", not "Workout").
- **Data reads like a log:** `62.5 kg × 8–10`, `6,808 kg`, `~45 min`, `8w` streak, `Prev …` / `Target …`. Middle dot (·) separates metadata. En-dash for ranges in lines.
- **Feed sentences are one line:** "Maya set a Weight PR on Deadlift" + one figure + relative time ("2h").
- **No confirmation dialogs** — copy says what happened and offers Undo: "Bench Press skipped · Undo".
- **No emoji.** Unicode used only as typographic glyphs (· × – −). No exclamation marks; no gamified cheerleading.
- Community copy is warm but understated: "One big gym", "Everyone on Kun trains together."

## Visual foundations
- **Colour:** gradient `#5A1230 → #2A0A18 → #0A0507` painted once on `<html>`. Ink `#F6EEF0` / `#D9C7CD` / `#A6959A`. Glass = white at 9% (card) / 5.5% (inset) with 1px white 16% / 8% borders. **Accents are strictly semantic:** white pill = the one primary action; green `#4ADE80` = completed sets/trained days; gold `#FFC46B` = personal records only; red `#FF8A8A` = destructive only. **No blue.**
- **Type:** Inter Tight (vendored variable font), weights 400 + 600 only. Scale: display 56 · title 32 · body 17 · label 13 · micro 11 (uppercase). Tight negative tracking on large sizes. Tabular numerals for anything that changes.
- **Spacing:** 8pt grid — 2/4/8/12/16/20/24/32/40/48/56/64. Page gutter 16; padding inside cards 16; 12 between sibling rows/cards; 24 between groups.
- **Radii:** device 48 · hero 28 · card 24 · pill 22 · tile 20 · row 16 · control 12 · full. Buttons and pills are fully round.
- **Cards:** translucent white fill, 1px glass border, soft directional shadow (`0 12px 24px -16px rgba(0,0,0,.6)`). Only two depths: card and inset (never card-in-card-in-card). Cards group; they do not decorate — a feed row sits straight on the page with a hairline.
- **Backgrounds:** the gradient only. No images, patterns, textures or illustrations; no hand-drawn art.
- **Blur:** `backdrop-filter` on exactly five things — hero card, sticky session header, resume pill, bottom sheets, tab bar. Never on repeated list items.
- **Shadows:** soft and directional, never a glow; light comes from the glass border.
- **Hover/press:** pressed states **lighten** (glass → `rgba(255,255,255,.14)`; primary `#FFF → #E8DDE1` + scale .985–.96). Darkening reads as disappearing. Tap targets ≥ 44pt always. Mobile-first: no hover-specific styling.
- **Borders:** always 1px; hairline dividers at white 10%.
- **Motion:** 150 / 200 / 250 ms, one curve `cubic-bezier(.2,.8,.2,1)`, **no overshoot, no springs**. Fades for colour/opacity, rise for toasts, slide-up for sheets, a single 1.18× "cheer" pulse. Everything collapses under reduced-motion; blur drops under reduced-transparency.
- **Layout:** one column, max 512px, centred; fixed tab bar (64px) with resume pill above it during a session; toasts sit above all chrome.
- **Imagery:** none beyond avatars (initial on glass when absent).

## Iconography
- **Lucide** (`lucide-react` in the codebase), stroke style, 1.8–2.4 stroke width, 15–21px, `currentColor`. Tab bar: CalendarCheck, History, LineChart, Users, SlidersHorizontal. Others in use: Trophy, Flame, Dumbbell, Target, Swords, Medal, Check, Plus, X, MoreVertical/Horizontal, Timer, Undo2, RotateCcw, SkipForward, Trash2, ArrowRight.
- In this system, icons render through the `Icon` component, which reads Lucide from the CDN UMD script (`https://unpkg.com/lucide@0.469.0/dist/umd/lucide.min.js`) — include it in any page that uses components. **Flag:** the codebase imports icons from the npm package; the CDN script is the equivalent here.
- Colour on icons follows the semantic rules (gold only on PR trophies, green only for done).
- No emoji, no icon font, no PNG icons. The PWA icon (`assets/app-icon*.{svg,png}`, dumbbell on near-black with a blue triangle) is **legacy** — it predates the Ambient Glass redesign and still uses the retired blue; treat as placeholder.
- **No logo supplied.** The brand mark is the type wordmark `KUN WORKOUTS` (micro, semibold, uppercase, +0.14em, ink-secondary).

## Fonts
Inter Tight latin + latin-ext variable woff2 copied from `public/fonts/` into `assets/fonts/` (OFL). No substitution.

## Index
- `styles.css` → imports `tokens/colors.css`, `typography.css` (+ @font-face), `spacing.css`, `base.css` (page ground, type helpers, motion, a11y), `components.css` (`kw-` classes).
- `guidelines/` — foundation specimen cards (colours, type, spacing, radii, elevation, motion, brand).
- `components/<group>/` — React components + `.d.ts` + `.prompt.md` + a card per group.
- `ui_kits/app/` — click-through recreation: Today → start → live session (log sets, rest timer, skip/undo, sheet) → Community feed.
- `assets/` — fonts, legacy app icon.
- `SKILL.md` — Agent-Skills entry point.

### Components
Core: Icon, GlassCard, Skeleton, EmptyState, Avatar · Actions: Spinner, PrimaryButton, PrimaryCircleButton, SecondaryButton, TextLink, IconButton · Pills: Pill, StaticPill, SegmentedPills, SegmentedTrack · Data: PRBadge, PRHighlight, StatBlock, StatRow, WeekStrip · Overlays: BottomSheet, SheetAction, UndoToast · Navigation: TabBar, ResumePill · Workout: SetRow, SetRowHeader, ExerciseCard · Feed: FeedItem, FeedGroup, NewItemsPill.

Mirrors `src/ui/` one-to-one. **Intentional additions:** `Icon` (wrapper so components take Lucide names without npm). Source-only pieces not built: `UndoToastProvider/useUndoToast` (stateful context — `UndoToast` is the presentational part), `feedRegistry` (inlined in `FeedItem`).

### UI kit coverage
Recreated: Today, active workout session, Community feed. History, Progress, Settings and the Community Week/Board/Challenges sections are shown as labelled blanks.
