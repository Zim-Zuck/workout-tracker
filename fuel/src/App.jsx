import React, { useEffect, useMemo, useState } from 'react';
import { useStore, dismissToast, init, refreshTraining } from './store.js';
import * as db from './db/db.js';
import { Icon } from './ui.jsx';
import { makeModel } from './lib/derive.js';
import { dateKey, isValidKey } from './lib/dates.js';
import Today from './screens/Today.jsx';
import Week from './screens/Week.jsx';
import Weight from './screens/Weight.jsx';
import Foods from './screens/Foods.jsx';
import FoodEdit from './screens/FoodEdit.jsx';
import { SavedMeals, MealDetail, MealEdit } from './screens/Meals.jsx';
import Setup from './screens/Setup.jsx';
import Settings from './screens/Settings.jsx';
import { downloadJSON } from './screens/Settings.jsx';

function parseHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, query = ''] = h.split('?');
  return { parts: path.split('/').filter(Boolean), query: new URLSearchParams(query) };
}

export const go = (path) => { location.hash = path; };

function useRoute() {
  const [r, setR] = useState(parseHash);
  useEffect(() => {
    const on = () => { setR(parseHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

/** Re-render when the day changes or the app comes back to the foreground. */
function useToday() {
  const [k, setK] = useState(dateKey);
  useEffect(() => {
    const check = () => { setK(dateKey()); if (document.visibilityState === 'visible') refreshTraining(); };
    document.addEventListener('visibilitychange', check);
    const t = setInterval(() => setK(dateKey()), 60000);
    return () => { document.removeEventListener('visibilitychange', check); clearInterval(t); };
  }, []);
  return k;
}

const TABS = [['today', 'Today', 'calcheck', '#/'], ['week', 'Week', 'bars', '#/week'], ['weight', 'Weight', 'scale', '#/weight'], ['foods', 'Foods', 'utensils', '#/foods']];

function TabBar({ active }) {
  return (
    <nav className="kf-tabbar" aria-label="Kun Fuel">
      <div className="kf-tabbar-in">
        {TABS.map(([k, label, icon, href]) => (
          <a key={k} className="kf-tab" href={href} aria-current={active === k ? 'page' : undefined}>
            <Icon n={icon} s={22} w={active === k ? 2.2 : 1.8} />{label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Toast({ toast, raised }) {
  if (!toast) return null;
  return (
    <div className="kf-toast" role="status" aria-live="polite" style={raised ? { bottom: 'auto', top: 'calc(var(--safe-t) + 12px)' } : undefined}>
      <span className="kf-toast-msg">{toast.message}</span>
      {toast.undo
        ? <button type="button" className="kf-btn2" style={{ minHeight: 44 }} onClick={toast.undo}><Icon n="undo" s={17} w={2} />Undo</button>
        : <button type="button" className="kf-icon" aria-label="Dismiss" onClick={dismissToast}><Icon n="x" s={18} /></button>}
    </div>
  );
}

function ErrorScreen({ message }) {
  const [note, setNote] = useState('');
  return (
    <main className="kf-error">
      <span className="kf-empty-icon"><Icon n="info" s={24} w={2} /></span>
      <h1 className="kf-title" style={{ fontSize: 26 }}>Kun Fuel can’t open its data</h1>
      <p className="t2" style={{ margin: 0 }}>{message}</p>
      <p className="t3" style={{ margin: 0, fontSize: 15 }}>Your data has not been deleted. Export what can be read, then try again. Closing other Kun Fuel tabs or freeing storage space usually fixes this.</p>
      <button type="button" className="kf-btn" onClick={() => location.reload()}>Try again</button>
      <button type="button" className="kf-btn2 kf-btn2--block" onClick={async () => {
        try { downloadJSON({ app: 'kun-fuel-raw', dumpedAt: new Date().toISOString(), stores: await db.rawDump() }, 'kun-fuel-raw-export.json'); setNote('Exported.'); }
        catch (e) { setNote('Nothing could be read: ' + (e?.message || e)); }
      }}><Icon n="download" s={18} w={2} />Export</button>
      {note && <p className="t2" role="status" style={{ margin: 0 }}>{note}</p>}
    </main>
  );
}

export default function App() {
  const st = useStore();
  const route = useRoute();
  const todayKey = useToday();
  const { status, data, training, toast } = st;
  const model = useMemo(() => (data.settings ? makeModel(data, training.days, todayKey) : null), [data, training, todayKey]);
  const [sheetOpen, setSheetOpen] = useState(false);

  if (status === 'loading') return <div className="kf-bg" />;
  if (status === 'error') return <><div className="kf-bg" /><ErrorScreen message={st.error} /></>;

  const [a, b, c] = route.parts;
  let screen, tab = null, withTabs = true;
  const ctx = { data, model, training, todayKey, route, setSheetOpen };

  if (!data.settings || a === 'setup') {
    screen = <Setup {...ctx} firstRun={!data.settings} />; withTabs = false;
  } else if (!a || a === 'today' || a === 'day') {
    const day = a === 'day' && isValidKey(b) ? b : todayKey;
    screen = <Today {...ctx} dayKey={day} />; tab = 'today';
  } else if (a === 'week') {
    screen = <Week {...ctx} view={b === 'month' ? 'month' : 'week'} anchor={isValidKey(c) ? c : todayKey} />; tab = 'week';
  } else if (a === 'weight') {
    screen = <Weight {...ctx} />; tab = 'weight';
  } else if (a === 'foods' && b) {
    screen = <FoodEdit {...ctx} id={b === 'new' ? null : b} />; withTabs = false;
  } else if (a === 'foods') {
    screen = <Foods {...ctx} />; tab = 'foods';
  } else if (a === 'meals' && b && c === 'edit') {
    screen = <MealEdit {...ctx} id={b} />; withTabs = false;
  } else if (a === 'meals' && b === 'new') {
    screen = <MealEdit {...ctx} id={null} />; withTabs = false;
  } else if (a === 'meals' && b) {
    screen = <MealDetail {...ctx} id={b} />; withTabs = false;
  } else if (a === 'meals') {
    screen = <SavedMeals {...ctx} />; tab = 'foods';
  } else if (a === 'settings') {
    screen = <Settings {...ctx} />; withTabs = false;
  } else {
    screen = <Today {...ctx} dayKey={todayKey} />; tab = 'today';
  }

  return (
    <>
      <div className="kf-bg" />
      <div className="kf-app">
        <main className={`kf-main${withTabs ? '' : ' kf-main--plain'}`}>{screen}</main>
        {withTabs && <TabBar active={tab} />}
      </div>
      <Toast toast={toast} raised={sheetOpen || !withTabs} />
    </>
  );
}

export { init };
