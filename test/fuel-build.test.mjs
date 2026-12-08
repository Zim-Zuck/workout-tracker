// Kun Fuel in the production build: own page, own manifest, offline shell.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const built = existsSync('dist/fuel/index.html') && existsSync('dist/sw.js');
const skip = built ? false : 'run `npm run build` first';

test('Fuel has its own page and manifest scoped to /fuel/', { skip }, () => {
  const html = readFileSync('dist/fuel/index.html', 'utf8');
  assert.match(html, /<link rel="manifest" href="\.\/manifest\.webmanifest"/);
  assert.match(html, /src="\.\.\/assets\/fuel-[^"]+\.js"/);
  const m = JSON.parse(readFileSync('dist/fuel/manifest.webmanifest', 'utf8'));
  assert.equal(m.name, 'Kun Fuel');
  assert.equal(m.short_name, 'Fuel');
  assert.equal(m.scope, './');
  assert.equal(m.start_url, './');
});

test('Kun Workouts page does not load Fuel code', { skip }, () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.doesNotMatch(html, /fuel-/);
});

test('service worker precaches the Fuel shell and its chunks', { skip }, () => {
  const sw = readFileSync('dist/sw.js', 'utf8');
  for (const f of ['./fuel/', './fuel/index.html', './fuel/manifest.webmanifest']) assert.ok(sw.includes(`'${f}'`), f);
  const fuelJs = readFileSync('dist/fuel/index.html', 'utf8').match(/assets\/(fuel-[^"]+\.js)/)[1];
  assert.ok(sw.includes(`"./assets/${fuelJs}"`), 'Fuel entry chunk precached');
});

test('Fuel source makes no runtime network calls', () => {
  const files = ['App.jsx', 'store.js', 'actions.js', 'ui.jsx', 'db/db.js', 'db/trainingDays.js'].map((f) => readFileSync(`fuel/src/${f}`, 'utf8'));
  for (const src of files) assert.doesNotMatch(src, /\bfetch\(|XMLHttpRequest|supabase|https?:\/\//i);
});
