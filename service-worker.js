/*
 * Games Hub service worker
 *
 * The local manifest below is generated from files that actually exist in the
 * repository. Missing/deprecated placeholder paths are intentionally omitted.
 * URLs are resolved against this worker's directory so GitHub Pages repository
 * deployments (for example /games-hub/) work the same as root deployments.
 */
/* The version comes from data.js (siteData.version) and nowhere else. */
let VERSION = '0';
try { importScripts('./data.js'); VERSION = String(siteData.version || '0').replace(/^v/i, ''); } catch (e) { /* data.js unavailable: keep fallback */ }
const CACHE_PREFIX = 'games-hub-';
const CACHE = CACHE_PREFIX + VERSION;
const APP_BASE = new URL('./', self.location.href);
const APP_SCOPE_PATH = new URL(self.registration.scope).pathname;

const CORE = [
  "./CODE_OF_CONDUCT.md",
  "./no-zoom.js",
  "./CONTRIBUTING.md",
  "./LICENSE.txt",
  "./README.md",
  "./SECURITY.md",
  "./TODO.txt",
  "./applets/calculator.html",
  "./applets/chatroom.html",
  "./applets/clock.html",
  "./applets/control-panel.html",
  "./applets/makedata.html",
  "./applets/minesweeper.html",
  "./applets/msdos.html",
  "./applets/notepad.html",
  "./applets/paint.html",
  "./applets/solitaire.html",
  "./applets/textviewer.html",
  "./applets/system-monitor.html",
  "./applets/timer.html",
  "./applets/weather.html",
  "./applets/web_proxy_browser_applet.html",
  "./changelog.txt",
  "./data.js",
  "./games/abyssal-station.html",
  "./games/trailsmith.html",
  "./games/asphalt-rush.html",
  "./games/badracingsim.html",
  "./games/chronostrike.html",
  "./games/city-striker.html",
  "./games/clash.html",
  "./games/classics/alieninvaders.html",
  "./games/classics/breakthrough.html",
  "./games/classics/classicinfo.txt",
  "./games/classics/meteors.html",
  "./games/classics/neonpong.html",
  "./games/classics/pelletmuncher.html",
  "./games/classics/snake.html",
  "./games/enginesim.html",
  "./games/fieldkit_3d_engine.html",
  "./games/fps.html",
  "./games/gangwars.html",
  "./games/gh-clicker.html",
  "./games/ghengis.html",
  "./games/labyrinthine.html",
  "./games/legacysim.html",
  "./games/megalith.html",
  "./games/pixel-ops.html",
  "./games/warzone.html",
  "./games/trailsmith.html",
  "./games.html",
  "./index.html",
  "./links.txt",
  "./llms.txt",
  "./main.js",
  "./os-extras.js",
  "./vfs.js",
  "./minizip.js",
  "./manifest.webmanifest",
  "./offline.html",
  "./package.json",
  "./robots.txt",
  "./service-worker.js",
  "./sitemap.xml",
  "./styles.css",
  "./boot.js",
  "./os-more.js",
  "./os-plus.js",
  "./applets/achievements.html",
  "./applets/apphelp.js",
  "./applets/calendar.html",
  "./applets/charmap.html",
  "./applets/defrag.html",
  "./applets/filemanager.html",
  "./applets/regedit.html",
  "./applets/freecell.html",
  "./applets/ie-home.html",
  "./applets/mediaplayer.html",
  "./applets/phonedialer.html",
  "./applets/reversi.html",
  "./applets/soundrec.html",
  "./applets/tapey.html",
  "./applets/textgames-core.js",
  "./applets/textadv.js",
  "./applets/textadv-games.js",
  "./applets/words.js",
  "./games/classics/_arcade.js",
  "./games/classics/pinball.html",
  "./images/pinball.png",
  "./games/classics/wordle.html",
  "./games/classics/spaceflight.html",
  "./images/spaceflight.jpg",
  "./images/classics/wordle.png",
  "./games/classics/2048.html",
  "./images/classics/2048.png",
  "./games/classics/connect4.html",
  "./images/classics/connect4.png",
  "./games/classics/blockdrop.html",
  "./images/classics/blockdrop.png",
  "./games/classics/memory.html",
  "./images/classics/memory.png",
  "./games/classics/simon.html",
  "./images/classics/simon.png",
  "./games/classics/lightsout.html",
  "./images/classics/lightsout.png",
  "./games/classics/codebreaker.html",
  "./images/classics/codebreaker.png",
  "./games/classics/sudoku.html",
  "./images/classics/sudoku.png",
  "./games/classics/tapedash.html",
  "./images/classics/tapedash.png",
  "./games/classics/flaptape.html",
  "./images/classics/flaptape.png",
  "./applets/textgames.html",
  "./applets/w95.css",
  "./applets/wordpad.html"
];

const IMAGES = [
  "./images/Beam.cur",
  "./images/Cursor_15.cur",
  "./images/IMG_1002.jpeg",
  "./images/IMG_1604.jpeg",
  "./images/IMG_1605.jpeg",
  "./images/IMG_1625.jpeg",
  "./images/IMG_1632.jpg",
  "./images/IMG_1669.jpeg",
  "./images/IMG_1671.jpeg",
  "./images/IMG_1677.jpeg",
  "./images/IMG_1691.jpeg",
  "./images/IMG_1723.jpeg",
  "./images/IMG_1802.jpeg",
  "./images/IMG_1803.jpeg",
  "./images/IMG_1804.jpeg",
  "./images/IMG_1806.jpeg",
  "./images/IMG_1808.jpeg",
  "./images/IMG_1891.jpeg",
  "./images/IMG_1922.jpeg",
  "./images/IMG_1923.jpeg",
  "./images/IMG_1941.jpeg",
  "./images/IMG_1987.jpeg",
  "./images/IMG_2376.jpeg",
  "./images/abyssal-station.jpeg",
  "./images/trailsmith.jpeg",
  "./images/arrow.cur",
  "./images/construction.GIF",
  "./images/icon.JPG",
  "./images/icons/calculator.png",
  "./images/icons/chatroom.png",
  "./images/icons/clock.png",
  "./images/icons/notes.png",
  "./images/icons/paint.png",
  "./images/icons/weather.png",
  "./images/icons/cdrom.svg",
  "./images/icons/control-panel.svg",
  "./images/icons/document.svg",
  "./images/icons/documents-folder.svg",
  "./images/icons/error.svg",
  "./images/icons/find.svg",
  "./images/icons/floppy.svg",
  "./images/icons/folder-open.svg",
  "./images/icons/folder.svg",
  "./images/icons/gamepad.svg",
  "./images/icons/globe.svg",
  "./images/icons/hard-disk.svg",
  "./images/icons/help.svg",
  "./images/icons/hourglass.svg",
  "./images/icons/info.svg",
  "./images/icons/monitor-graph.svg",
  "./images/icons/my-computer.svg",
  "./images/icons/network.svg",
  "./images/icons/programs.svg",
  "./images/icons/question.svg",
  "./images/icons/recycle-bin.svg",
  "./images/icons/run.svg",
  "./images/icons/shortcut.svg",
  "./images/icons/shutdown.svg",
  "./images/icons/speaker.svg",
  "./images/icons/star.svg",
  "./images/icons/warning.svg",
  "./images/missing.png",
  "./images/tile.GIF",
  "./images/w95f.woff",
  "./images/w95f.woff2",
  "./images/windows.png",
  "./images/bootscreen.PNG",
  "./images/winBG.PNG",
  "./images/win95.mp3",
  "./images/dial.mp3",
  "./images/drive.mp3",
  "./images/tapey-dialogs.js",
  "./images/tapey-dialogs-more.js",
  "./images/tapey-dialogs-plus.js",
  "./images/tapey/tapey-angry.svg",
  "./images/tapey/tapey-blink.svg",
  "./images/tapey/tapey-celebrate.svg",
  "./images/tapey/tapey-confused.svg",
  "./images/tapey/tapey-cool.svg",
  "./images/tapey/tapey-dance.svg",
  "./images/tapey/tapey-excited.svg",
  "./images/tapey/tapey-flag.svg",
  "./images/tapey/tapey-idea.svg",
  "./images/tapey/tapey-idle.svg",
  "./images/tapey/tray.svg",
  "./images/tapey/acc-pumpkin.svg",
  "./images/tapey/acc-santa.svg",
  "./images/tapey/acc-party.svg",
  "./images/tapey/acc-headphones.svg",
  "./images/tapey/acc-nightcap.svg",
  "./images/tapey/acc-crown.svg",
  "./images/tapey/tapey-love.svg",
  "./images/tapey/tapey-point.svg",
  "./images/tapey/tapey-read.svg",
  "./images/tapey/tapey-sad.svg",
  "./images/tapey/tapey-search.svg",
  "./images/tapey/tapey-shocked.svg",
  "./images/tapey/tapey-sleep.svg",
  "./images/tapey/tapey-think.svg",
  "./images/tapey/tapey-wave.svg",
  "./images/tapey/tapey-write.svg",
  "./images/icons/achievements.svg",
  "./images/icons/calendar.svg",
  "./images/icons/charmap.svg",
  "./images/icons/defrag.svg",
  "./images/icons/dice.svg",
  "./images/icons/filemanager.svg",
  "./images/icons/regedit.svg",
  "./images/icons/freecell.svg",
  "./images/icons/mediaplayer.svg",
  "./images/icons/phone.svg",
  "./images/icons/reversi.svg",
  "./images/icons/save-slot.svg",
  "./images/icons/soundrec.svg",
  "./images/icons/textgames.svg",
  "./images/icons/widgets.svg",
  "./images/icons/wordpad.svg"
];

const PRECACHE = CORE.concat(IMAGES);

// Large files that are cached in the background AFTER the page has loaded, never during
// install. The page asks for this with a CACHE_BACKGROUND message once the browser is idle,
// so these downloads cannot slow down startup or hold up service-worker activation.
const BACKGROUND_ASSETS = [
  "./games/classics/3DPinballSpaceCadet.js"
];

// Exact third-party URLs directly referenced by the HTML pages. Keep every
// version because different games intentionally use different library builds.
const EXTERNAL_DEPENDENCIES = [
  { url: "https://unpkg.com/@ruffle-rs/ruffle", mode: "no-cors" },
  { url: "https://unpkg.com/@ruffle-rs/ruffle@0.6.0", mode: "no-cors" },
  { url: "https://unpkg.com/@ruffle-rs/ruffle@0.6.0/core.ruffle.c80159b526e567babaf5.js", mode: "no-cors" },
  { url: "https://unpkg.com/@ruffle-rs/ruffle@0.6.0/core.ruffle.f000070ea72f8ae4fe3a.js", mode: "no-cors" },
  { url: "https://unpkg.com/@ruffle-rs/ruffle@0.6.0/72a20ef1c0b8ceb37720.wasm", mode: "cors" },
  { url: "https://unpkg.com/@ruffle-rs/ruffle@0.6.0/826bb0938097485a2c9d.wasm", mode: "cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/EffectComposer.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/RenderPass.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/ShaderPass.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/CopyShader.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/shaders/LuminosityHighPassShader.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/postprocessing/UnrealBloomPass.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/math/ConvexHull.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/geometries/ConvexGeometry.js", mode: "no-cors" },
  { url: "https://unpkg.com/three@0.160.0/build/three.module.js", mode: "cors" },
  { url: "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js", mode: "cors" },
  { url: "https://unpkg.com/three@0.186.1/build/three.module.js", mode: "cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js", mode: "cors" },
  { url: "https://unpkg.com/cannon-es@0.20.0/dist/cannon-es.js", mode: "cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/nipplejs/0.9.0/nipplejs.min.js", mode: "no-cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/nipplejs/0.10.1/nipplejs.min.js", mode: "no-cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/mqtt/4.3.7/mqtt.min.js", mode: "no-cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/localforage/1.10.0/localforage.min.js", mode: "no-cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.5.0/lz-string.min.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js", mode: "no-cors" },
  { url: "https://cdn.jsdelivr.net/npm/chart.js", mode: "no-cors" },
  { url: "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", mode: "no-cors" },
  { url: "https://unpkg.com/x-frame-bypass@1.0.2", mode: "no-cors" },
  { url: "https://fonts.googleapis.com/css2?family=Luckiest+Guy&family=Roboto:wght@400;700&display=swap", mode: "no-cors" },
  { url: "https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap", mode: "no-cors" }
 ];
// Hosts that serve static libraries, CSS, and font files used by this site.
// Dynamic APIs and proxy endpoints are intentionally excluded from runtime
// caching so changing weather, geolocation, or arbitrary proxied pages go live.
const STATIC_EXTERNAL_HOSTS = new Set([
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  // Analytics is fetched only if the page's consent flow opts in; it is not precached.
  'www.googletagmanager.com'
]);

function isInAppScope(url) {
  return url.origin === self.location.origin && url.pathname.startsWith(APP_SCOPE_PATH);
}

function isStaticExternalAsset(url) {
  return url.origin !== self.location.origin && STATIC_EXTERNAL_HOSTS.has(url.hostname);
}

function resolveLocal(path) {
  return new URL(path, APP_BASE).href;
}

async function cacheResponse(cache, request, response) {
  if (!response || (response.status !== 200 && response.type !== 'opaque')) return false;
  try {
    await cache.put(request, response.clone());
    return true;
  } catch (_) {
    // Quota, opaque-response restrictions, or browser storage policy must not
    // prevent the site from installing or serving the current network response.
    return false;
  }
}

async function precacheLocalFiles() {
  const cache = await caches.open(CACHE);
  await Promise.all(PRECACHE.map(async asset => {
    const url = resolveLocal(asset);
    try {
      const request = new Request(url, { method: 'GET', cache: 'no-store', credentials: 'same-origin' });
      const response = await fetch(request);
      if (response.status === 200) await cache.put(request, response.clone());
    } catch (_) {
      // One missing/offline local resource should not make all the others fail.
    }
  }));
}

async function precacheExternalDependencies() {
  const cache = await caches.open(CACHE);
  await Promise.all(EXTERNAL_DEPENDENCIES.map(async ({ url, mode }) => {
    try {
      const request = new Request(url, { method: 'GET', cache: 'no-store', mode });
      const response = await fetch(request);
      await cacheResponse(cache, request, response);
    } catch (_) {
      // Offline installation or an unavailable CDN is non-fatal. Runtime fetches
      // will still retry the network and use a cached copy when one exists.
    }
  }));
}

async function precacheCore() {
  await Promise.all([precacheLocalFiles(), precacheExternalDependencies()]);
}

self.addEventListener('install', event => {
  event.waitUntil(precacheCore().then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  } else if (event.data.type === 'REFRESH_CORE') {
    event.waitUntil(refreshCoreCache());
  } else if (event.data.type === 'CACHE_BACKGROUND') {
    event.waitUntil(cacheBackgroundAssets());
  }
});

let backgroundCaching = null;

// Downloads BACKGROUND_ASSETS one at a time. Files already in the current cache are skipped,
// so this is cheap on every later visit and only downloads again after a version bump.
// Failures (offline, quota) are ignored; the next visit simply tries again.
function cacheBackgroundAssets() {
  if (backgroundCaching) return backgroundCaching;
  backgroundCaching = (async () => {
    const cache = await caches.open(CACHE);
    for (const asset of BACKGROUND_ASSETS) {
      const url = resolveLocal(asset);
      try {
        if (await cache.match(url)) continue;
        const response = await fetch(new Request(url, { method: 'GET', credentials: 'same-origin' }));
        await cacheResponse(cache, new Request(url), response);
      } catch (_) { /* best effort */ }
    }
  })().finally(() => { backgroundCaching = null; });
  return backgroundCaching;
}

async function refreshCoreCache() {
  await precacheCore();
  const cache = await caches.open(CACHE);
  const keep = new Set(PRECACHE.concat(BACKGROUND_ASSETS).map(resolveLocal).concat(EXTERNAL_DEPENDENCIES.map(d => d.url)));
  const requests = await cache.keys();
  await Promise.all(requests.filter(request => {
    const url = new URL(request.url);
    if (isInAppScope(url)) {
      // Keep only manifested same-origin resources. This prunes deleted files,
      // stale query-string variants, and old placeholder paths from this cache.
      return !keep.has(url.href);
    }
    // Runtime-cached external static files (especially Google Fonts' generated
    // font URLs) stay cached; non-static external APIs are never added here.
    return !isStaticExternalAsset(url) && !keep.has(url.href);
  }).map(request => cache.delete(request)));
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (isInAppScope(url)) {
    event.respondWith((async () => {
      try {
        // Network-first keeps pages fresh on deployment; a successful response
        // replaces the old cached version for the exact request URL.
        const response = await fetch(request, { cache: request.mode === 'navigate' ? 'no-store' : 'no-cache' });
        if (response.status === 200) {
          const cache = await caches.open(CACHE);
          await cacheResponse(cache, request, response.clone());
        }
        return response;
      } catch (_) {
        const cached = await caches.match(request);
        if (cached) return cached;
        // Requests with cache-busting/query parameters can reuse the canonical
        // precached file when the network is unavailable.
        const canonicalURL = new URL(url.pathname, url.origin).href;
        const canonicalCached = await caches.match(canonicalURL);
        if (canonicalCached) return canonicalCached;
        if (request.mode === 'navigate') {
          return (await caches.match(resolveLocal('./index.html')))
            || (await caches.match(resolveLocal('./offline.html')))
            || Response.error();
        }
        return Response.error();
      }
    })());
    return;
  }

  if (isStaticExternalAsset(url)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      try {
        const response = await fetch(request);
        await cacheResponse(await caches.open(CACHE), request, response);
        return response;
      } catch (_) {
        if (cached) return cached;
        return Response.error();
      }
    })());
  }
  // Live APIs (weather/geocoding/GitHub/proxies), YouTube embeds, MQTT sockets,
  // and other external content remain network-controlled rather than cached.
});
