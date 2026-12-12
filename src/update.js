import { registerSW } from 'virtual:pwa-register';
import { t } from './i18n.js';

// New version: show a banner; tapping it activates the new service worker and reloads.
// While the app is open and online, it checks for a new version every 30 minutes.
export function setupUpdates() {
  const updateSW = registerSW({
    onNeedRefresh() {
      if (document.getElementById('update-banner')) return;
      const b = document.createElement('button');
      b.id = 'update-banner'; b.className = 'update-banner';
      b.textContent = t('update.banner');
      b.onclick = () => { b.disabled = true; updateSW(true); };
      document.body.appendChild(b);
    },
    onOfflineReady() {
      try { localStorage.setItem('hvmm-anes:offline', '1'); } catch { /* ignore */ }
      const el = document.getElementById('offline'); if (el) el.hidden = false;
    },
    onRegisteredSW(url, reg) {
      if (!reg) return;
      setInterval(() => { if (navigator.onLine) reg.update().catch(() => {}); }, 30 * 60 * 1000);
      window.addEventListener('online', () => reg.update().catch(() => {}));
    }
  });
}
