/* The old site installed a helper script in visitors' browsers for its voice feature. This removes it. */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.registration.unregister()))
