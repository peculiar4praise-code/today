// 설치형 앱으로 인식되기 위한 최소한의 서비스 워커입니다. 저장·캐시는 하지 않습니다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
