self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  // 실시간 데이터(Firestore·Supabase) 최신성 유지를 위해 항상 네트워크에서 직접 요청
  event.respondWith(fetch(event.request));
});