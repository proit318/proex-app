// 柏旭運務追蹤：最簡背景程式（讓瀏覽器認定可安裝）
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => new Response(
      '<meta charset="utf-8"><p style="font:18px sans-serif;padding:40px;text-align:center">目前沒有網路，請連線後再試。</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
  }
});
