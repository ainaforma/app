// Progress is kept only on this phone. Every access is wrapped: some phones block storage.
import { storageKey } from './storage.js';
export function load(key, fallback) {
  try { const v = localStorage.getItem(storageKey(key)); return v == null ? fallback : JSON.parse(v); }
  catch { return fallback; }
}
export function save(key, value) {
  try { localStorage.setItem(storageKey(key), JSON.stringify(value)); } catch { /* storage full or blocked */ }
}
