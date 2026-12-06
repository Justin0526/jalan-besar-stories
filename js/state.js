// One state object for the whole demo. Kept in sessionStorage so a refresh doesn't lose progress.
import { CONTENT } from './content.js';

const KEY = 'jbs-state';
const initial = () => ({ currentStop: 1, completedStops: [], tagName: '' });

function load() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; }
}

export const state = Object.assign(initial(), load());

export function save() {
  try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: fine */ }
}

export function completeStop(id) {
  if (!state.completedStops.includes(id)) state.completedStops.push(id);
  const next = CONTENT.stops.find((s) => !state.completedStops.includes(s.id));
  state.currentStop = next ? next.id : null;
  save();
}

export function setTagName(name) {
  state.tagName = name;
  save();
}

export function reset() {
  Object.assign(state, initial());
  save();
}
