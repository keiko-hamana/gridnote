// GridNote のオフライン対応
// アプリ本体と部品を端末に保存し、電波がなくても開けるようにする。
// 部品（lib/）を入れ替えたときは VERSION を変える。
const VERSION = 'gridnote-v13-2026-12-28';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'lib/pdf-lib.min.js',
  'lib/pdfjs/cmaps/90ms-RKSJ-H.bcmap',
  'lib/pdfjs/cmaps/90ms-RKSJ-V.bcmap',
  'lib/pdfjs/cmaps/90msp-RKSJ-H.bcmap',
  'lib/pdfjs/cmaps/90msp-RKSJ-V.bcmap',
  'lib/pdfjs/cmaps/90pv-RKSJ-H.bcmap',
  'lib/pdfjs/cmaps/90pv-RKSJ-V.bcmap',
  'lib/pdfjs/cmaps/Add-H.bcmap',
  'lib/pdfjs/cmaps/Add-RKSJ-H.bcmap',
  'lib/pdfjs/cmaps/Add-RKSJ-V.bcmap',
  'lib/pdfjs/cmaps/Add-V.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-0.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-1.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-2.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-3.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-4.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-5.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-6.bcmap',
  'lib/pdfjs/cmaps/Adobe-Japan1-UCS2.bcmap',
  'lib/pdfjs/cmaps/Ext-H.bcmap',
  'lib/pdfjs/cmaps/Ext-RKSJ-H.bcmap',
  'lib/pdfjs/cmaps/Ext-RKSJ-V.bcmap',
  'lib/pdfjs/cmaps/Ext-V.bcmap',
  'lib/pdfjs/cmaps/Hankaku.bcmap',
  'lib/pdfjs/cmaps/Hiragana.bcmap',
  'lib/pdfjs/cmaps/Katakana.bcmap',
  'lib/pdfjs/cmaps/Roman.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UCS2-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UCS2-HW-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UCS2-HW-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UCS2-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF16-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF16-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF32-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF32-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF8-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS-UTF8-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF16-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF16-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF32-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF32-V.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF8-H.bcmap',
  'lib/pdfjs/cmaps/UniJIS2004-UTF8-V.bcmap',
  'lib/pdfjs/cmaps/UniJISPro-UCS2-HW-V.bcmap',
  'lib/pdfjs/cmaps/UniJISPro-UCS2-V.bcmap',
  'lib/pdfjs/cmaps/UniJISPro-UTF8-V.bcmap',
  'lib/pdfjs/cmaps/UniJISX0213-UTF32-H.bcmap',
  'lib/pdfjs/cmaps/UniJISX0213-UTF32-V.bcmap',
  'lib/pdfjs/cmaps/UniJISX02132004-UTF32-H.bcmap',
  'lib/pdfjs/cmaps/UniJISX02132004-UTF32-V.bcmap',
  'lib/pdfjs/cmaps/WP-Symbol.bcmap',
  'lib/pdfjs/iccs/CGATS001Compat-v2-micro.icc',
  'lib/pdfjs/pdf.min.mjs',
  'lib/pdfjs/pdf.worker.min.mjs',
  'lib/pdfjs/standard_fonts/FoxitDingbats.pfb',
  'lib/pdfjs/standard_fonts/FoxitFixed.pfb',
  'lib/pdfjs/standard_fonts/FoxitFixedBold.pfb',
  'lib/pdfjs/standard_fonts/FoxitFixedBoldItalic.pfb',
  'lib/pdfjs/standard_fonts/FoxitFixedItalic.pfb',
  'lib/pdfjs/standard_fonts/FoxitSerif.pfb',
  'lib/pdfjs/standard_fonts/FoxitSerifBold.pfb',
  'lib/pdfjs/standard_fonts/FoxitSerifBoldItalic.pfb',
  'lib/pdfjs/standard_fonts/FoxitSerifItalic.pfb',
  'lib/pdfjs/standard_fonts/FoxitSymbol.pfb',
  'lib/pdfjs/standard_fonts/LiberationSans-Bold.ttf',
  'lib/pdfjs/standard_fonts/LiberationSans-BoldItalic.ttf',
  'lib/pdfjs/standard_fonts/LiberationSans-Italic.ttf',
  'lib/pdfjs/standard_fonts/LiberationSans-Regular.ttf',
  'lib/pdfjs/wasm/jbig2.wasm',
  'lib/pdfjs/wasm/jbig2_nowasm_fallback.js',
  'lib/pdfjs/wasm/openjpeg.wasm',
  'lib/pdfjs/wasm/openjpeg_nowasm_fallback.js',
  'lib/pdfjs/wasm/qcms_bg.wasm'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // 1つ失敗しても残りは保存する
    await Promise.all(FILES.map(f => cache.add(new Request(f, {cache:'reload'})).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) { // アプリ本体：ネットにつながれば最新版、つながらなければ保存した版
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const res = await fetch(req, {cache:'no-cache'});
        if (res.ok) cache.put('index.html', res.clone());
        return res;
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 部品やアイコン：保存した版を使い、なければ取りに行って保存する
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, {ignoreSearch:true});
    if (hit) return hit;
    try { const res = await fetch(req); if (res.ok) cache.put(req, res.clone()); return res; }
    catch (err) { return Response.error(); }
  })());
});
