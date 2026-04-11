/* Firebase Messaging service worker */
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

let messagingInitialized = false;

function hasFirebaseConfig(config) {
  if (!config || typeof config !== "object") return false;
  const requiredKeys = ["apiKey", "authDomain", "projectId", "storageBucket", "messagingSenderId", "appId"];
  return requiredKeys.every((key) => {
    const value = config[key];
    return typeof value === "string" && value.trim() && !value.startsWith("demo-");
  });
}

async function initMessaging() {
  if (messagingInitialized) return;

  try {
    const response = await fetch("/firebase-config.json", { cache: "no-store" });
    if (!response.ok) return;

    const firebaseConfig = await response.json();
    if (!hasFirebaseConfig(firebaseConfig)) return;

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    const messaging = firebase.messaging();
    messaging.onBackgroundMessage((payload) => {
      const title = payload?.notification?.title || "New Notification";
      const options = {
        body: payload?.notification?.body,
        icon: payload?.notification?.icon || "/logo.jpg",
        badge: "/logo.jpg",
        data: payload?.data || {},
      };
      self.registration.showNotification(title, options);
    });

    messagingInitialized = true;
  } catch {
    // Keep service worker functional even when Firebase config is unavailable in demo/public builds.
  }
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      await initMessaging();
    })()
  );
});

self.addEventListener("push", (event) => {
  event.waitUntil(
    (async () => {
      await initMessaging();
    })()
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const target =
    event.notification?.data?.url ||
    event.notification?.data?.click_action ||
    "/dashboard/notifications";

  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      const existing = allClients.find((client) => client.url.includes(target));
      if (existing) {
        await existing.focus();
        return;
      }
      await self.clients.openWindow(target);
    })()
  );
});
