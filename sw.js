
const CACHE = "neet-tracker-v1";

const FILES = [
  "./",
  "./index.html",
  "./app.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

// Firebase SDK
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

// Firebase configuration
firebase.initializeApp({
  apiKey: "AIzaSyD195z5U4V9aI5CAxlvXFz8h1swxlVL8S0",
  authDomain: "neet-2027-tracker-5853b.firebaseapp.com",
  projectId: "neet-2027-tracker-5853b",
  storageBucket: "neet-2027-tracker-5853b.firebasestorage.app",
  messagingSenderId: "131740784740",
  appId: "1:131740784740:web:7507653c73ff28d9876771"
});

const messaging = firebase.messaging();

// Background notifications
messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || "NEET Study Reminder";

  return self.registration.showNotification(title, {
    body: payload.data?.body || "Time to study!",
    icon: "./icon.svg"
  });
});

// Notification click
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});

// Offline caching
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES))
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      )
    )
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;

  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request)
          .then((r) => {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
            return r;
          })
          .catch(() => caches.match("./index.html"))
    )
  );
});
