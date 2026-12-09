/* Service worker de la Calculadora de Apoyos: guarda todo en el teléfono para usarla sin internet. */
const CACHE = 'apoyos-2026-12-09-3-71177b03';
const FILES = [
"./",
"fonts/barlow-semi-condensed-latin-500-normal.woff2",
"fonts/barlow-semi-condensed-latin-600-normal.woff2",
"fonts/barlow-semi-condensed-latin-700-normal.woff2",
"fonts/fonts.css",
"fonts/ibm-plex-mono-latin-400-normal.woff2",
"fonts/ibm-plex-mono-latin-500-normal.woff2",
"fonts/ibm-plex-mono-latin-600-normal.woff2",
"fonts/ibm-plex-sans-latin-400-normal.woff2",
"fonts/ibm-plex-sans-latin-500-normal.woff2",
"fonts/ibm-plex-sans-latin-600-normal.woff2",
"icons/apple-touch-icon.png",
"icons/favicon-32.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/maskable-192.png",
"icons/maskable-512.png",
"index.html",
"manifest.webmanifest",
"plans/AP-C-010a.jpg",
"plans/AP-T-010b.jpg",
"plans/AP-T-010c.jpg",
"plans/AP-T-010e.jpg",
"plans/E414M-APR-A-2.jpg",
"plans/E414M-APR-A.jpg",
"plans/E414M-APR-R-2.jpg",
"plans/E414M-APR-R.jpg",
"plans/E414M-APR-T-2.jpg",
"plans/E414M-APR-T.jpg",
"plans/E414M.1-2.jpg",
"plans/E414M.1.jpg",
"plans/E415M-APR-A-2.jpg",
"plans/E415M-APR-A.jpg",
"plans/E415M-APR-AA-2.jpg",
"plans/E415M-APR-AA.jpg",
"plans/E415M-APR-DS-2.jpg",
"plans/E415M-APR-DS-3.jpg",
"plans/E415M-APR-DS.jpg",
"plans/E415M-APR-DS120-3.jpg",
"plans/E415M-APR-DS120.jpg",
"plans/E415M-APR-T-2.jpg",
"plans/E415M-APR-T.jpg",
"plans/E415M-APR-TT-2.jpg",
"plans/E415M-APR-TT.jpg",
"plans/E415M.1-2.jpg",
"plans/E415M.1-DS.jpg",
"plans/E415M.1.jpg",
"plans/LAP-11-M.jpg",
"plans/LAP-11.jpg",
"plans/LDP-14.jpg",
"plans/LDP-18.jpg",
"plans/TC-01-T.jpg",
"plans/TC-01.jpg",
"plans/TC-06.jpg",
"plans/TC-1206.jpg",
"plans/TC-1405-2.jpg",
"plans/TC-1405-3.jpg",
"plans/TC-1405.jpg",
"plans/TC-24.jpg",
"plans/TC-25.jpg",
"plans/TC-28.jpg",
"plans/TC-29.jpg",
"plans/TC-30.jpg",
"plans/TC-34.jpg",
"plans/TC-40.jpg",
"plans/TC-41.jpg",
"plans/TC-42.jpg",
"plans/TC-47.jpg",
"plans/TC-48.jpg",
"plans/TC-49.jpg",
"plans/TCDD-1714-2.jpg",
"plans/TCDD-1714.jpg",
"plans/TCMT-01-A.jpg",
"plans/TCMT-01.jpg",
"plans/TCMT-01D.jpg",
"plans/TCMT-02.jpg",
"plans/TCMT-03.jpg",
"plans/TCMT-04.jpg",
"plans/TCMT-05.jpg",
"plans/TCMT-05D.jpg",
"plans/TCMT-06-A.jpg",
"plans/TCMT-06.jpg",
"plans/TCMT-07.jpg",
"plans/TCMT-08-2.jpg",
"plans/TCMT-08.jpg",
"plans/TCMT-09.jpg",
"plans/TCMT-10.jpg",
"plans/TCMT-11.jpg",
"plans/TCMT-12.jpg",
"plans/TCMT-13.jpg",
"plans/TCMT-16.jpg",
"plans/TCMT-17.jpg",
"plans/TCMT-22.jpg",
"plans/TCMT-23.jpg",
"plans/TCMT33kV-01.jpg",
"plans/TCMT33kV-02.jpg",
"plans/TCMT33kV-03.jpg",
"plans/TCMT33kV-05.jpg",
"plans/TCMT33kV-06.jpg",
"plans/TCMT33kV-07.jpg",
"plans/TCMT33kV-08.jpg",
"plans/TCMT33kV-09.jpg",
"plans/TCMTC-01.jpg",
"plans/TCMTC-02.jpg",
"plans/TCMTC-03.jpg",
"plans/TCMTC-04.jpg",
"plans/TCMTC-05.jpg",
"plans/TCMTC-06.jpg",
"plans/TCMTC-07.jpg",
"plans/TCMTC-08.jpg",
"plans/TCMTC-09.jpg",
"plans/TCMTC-10-2.jpg",
"plans/TCMTC-10.jpg",
"plans/TCMTP-01.jpg",
"plans/TCMTP-03.jpg",
"plans/TCMTP-04.jpg",
"plans/TCMTP-04M.jpg",
"plans/TCMTP-06A.jpg",
"plans/TCMTP-07.jpg",
"plans/TCMTP-07D.jpg",
"plans/TCMTP-10.jpg",
"plans/TCMTP-11.jpg",
"plans/TCMTP-12.jpg",
"plans/TCMTP-13.jpg",
"plans/TCMTP-14.jpg",
"plans/TCP-1706.jpg",
"plans/TCP-1710.jpg",
"plans/index.json"
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // de a poco, para no fallar en conexiones lentas; reintenta cada archivo una vez
    for (let i = 0; i < FILES.length; i += 8) {
      await Promise.all(FILES.slice(i, i + 8).map(async (f) => {
        try { await c.add(new Request(f, { cache: 'reload' })); }
        catch (err) { await c.add(new Request(f, { cache: 'reload' })); }
      }));
    }
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('apoyos-')) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true, ignoreVary: true });
    if (hit) return hit;
    // páginas de la app (raíz o index.html) sin conexión: servir la calculadora guardada
    const scope = new URL(self.registration.scope).pathname;
    if (req.mode === 'navigate' && (url.pathname === scope || url.pathname === scope + 'index.html')) {
      const page = await c.match('./', { ignoreSearch: true }) || await c.match('index.html');
      if (page) return page;
    }
    try {
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return new Response('Sin conexión', { status: 503, statusText: 'offline' });
    }
  })());
});
