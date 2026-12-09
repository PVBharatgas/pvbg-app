// PVBG app shell cache. Data (Supabase) is never cached.
const CACHE = 'pvbg-v52b';
const SHELL = ['./', 'index.html', 'manifest.json', 'pv-192.png', 'pv-512.png', 'logo-pv.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'}))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;   // never touch API calls
  // always ask the website first (no-cache = check for a newer copy), use the saved copy only when offline
  e.respondWith(fetch(new Request(u.href, {cache: 'no-cache'})).then(r => { const copy = r.clone(); if (r.ok) caches.open(CACHE).then(c => c.put(u.href, copy)); return r; })
    .catch(() => caches.match(u.href).then(r => r || caches.match('index.html'))));
});
