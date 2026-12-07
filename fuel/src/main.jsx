import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { init } from './store.js';
import './fuel.css';

init();
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

// Kun Workouts' service worker (scope: the site root) also serves Fuel's shell
// offline. Registering it from here covers someone who only ever opens /fuel/.
// Same reload-on-controllerchange rule as Kun Workouts' main.jsx, so a page and
// its chunks always come from one build.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(() => {});
  });
}
