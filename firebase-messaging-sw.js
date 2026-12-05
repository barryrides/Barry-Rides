importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyD3TSbIgU8eVNA7i0Qts2HgR2vKBXonN6Y",
  authDomain: "barry-rides-push.firebaseapp.com",
  projectId: "barry-rides-push",
  storageBucket: "barry-rides-push.firebasestorage.app",
  messagingSenderId: "120791586672",
  appId: "1:120791586672:web:ff8c9a54154676bd65a1b5",
  measurementId: "G-8CP73W7MZ6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "Nueva solicitud";
  const body = (payload.notification && payload.notification.body) || "Tienes una nueva solicitud disponible en Barry Rides.";

  self.registration.showNotification(title, {
    body: body,
    icon: "logo-barry-rides.png",
    badge: "logo-barry-rides.png",
    data: payload.data || {}
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
