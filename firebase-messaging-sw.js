importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyBA4qQcF7GKV5fN05JFJWL1_G9i0FKaXw4",
  authDomain: "airbnb-dashboard-a6590.firebaseapp.com",
  projectId: "airbnb-dashboard-a6590",
  storageBucket: "airbnb-dashboard-a6590.firebasestorage.app",
  messagingSenderId: "857589911303",
  appId: "1:857589911303:web:309e24e2878e1e2bb0ffa2"
});
firebase.messaging();

// Red number on the home-screen icon (iPhone/iPad home-screen app, Android Chrome)
self.addEventListener('push', function (event) {
  event.waitUntil(caches.open('kaia-badge').then(function (c) {
    return c.match('n').then(function (r) { return r ? r.text() : '0'; }).then(function (t) {
      var n = (Number(t) || 0) + 1;
      return c.put('n', new Response(String(n))).then(function () {
        if (self.navigator && self.navigator.setAppBadge) return self.navigator.setAppBadge(n).catch(function () {});
      });
    });
  }).catch(function () {}));
});
