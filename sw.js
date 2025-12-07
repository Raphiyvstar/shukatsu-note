// ✅ Service Worker （オフライン準備＆アプリ化）

self.addEventListener("install", event => {
  console.log("Service Worker installed.");
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  console.log("Service Worker activated.");
});

self.addEventListener("fetch", event => {
  // ここで将来的にキャッシュ処理を追加できます
});
