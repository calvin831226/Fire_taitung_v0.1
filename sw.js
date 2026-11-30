self.addEventListener("install", (e) => {
    self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
    // 確保每次查詢都優先向網路取得最新資料
    e.respondWith(fetch(e.request));
});