const CACHE_NAME = "passage-path-v105";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=voices1",
  "./app.js?v=voices1",
  "./data/content.js?v=passagepath",
  "./data/reading-skills.js?v=skills2",
  "./data/selections.js?v=unit1",
  "./data/g4-u1-w2-rare-treasure-fix.js?v=g4rare2",
  "./data/unit2-selections.js?v=unit2",
  "./data/unit3-selections.js?v=unit3",
  "./data/unit4-selections.js?v=unit4",
  "./data/unit5-selections.js?v=unit5",
  "./data/grade5-unit1-selections.js?v=g5u1",
  "./data/grade5-unit2-selections.js?v=g5u2",
  "./data/grade5-unit3-selections.js?v=g5u3",
  "./data/grade5-unit4-selections.js?v=g5u4",
  "./data/grade5-unit5-selections.js?v=g5u5",
  "./data/selection-unit-labels.js?v=unit-labels",
  "./data/commercial-pages.js?v=legal1",
  "./data/question-quality-fixes.js?v=quality4",
  "./data/revisions-g5-u2-w5.js?v=rev1",
  "./data/revisions-g5-u3-w1.js?v=rev1",
  "./data/revisions-g5-u2-w4.js?v=rev1",
  "./data/revisions-g4-u3-w3.js?v=rev1",
  "./data/revisions-g4-u3-w4.js?v=rev1",
  "./data/revisions-g4-u1-w2.js?v=rev1",
  "./data/revisions-g5-u2-w2.js?v=rev1",
  "./data/revisions-g5-u1-w1.js?v=rev1",
  "./data/revisions-g5-u2-w3.js?v=rev1",
  "./data/revisions-g5-u2-w1.js?v=rev1",
  "./data/revisions-g5-u4-w1.js?v=rev1",
  "./data/revisions-g4-u3-w5.js?v=rev1",
  "./data/revisions-g5-u3-w5.js?v=rev1",
  "./data/revisions-g5-u1-w4.js?v=rev1",
  "./data/revisions-g5-u3-w3.js?v=rev1",
  "./data/revisions-g5-u2-w5-length.js?v=rev1",
  "./data/revisions-g5-u3-w1-length.js?v=rev1",
  "./data/revisions-g5-u2-w4-length.js?v=rev1",
  "./data/revisions-g4-u3-w3-length.js?v=rev1",
  "./data/revisions-g4-u3-w4-length.js?v=rev1",
  "./data/revisions-g4-u1-w2-length.js?v=rev1",
  "./data/revisions-g5-u2-w2-length.js?v=rev1",
  "./data/revisions-g5-u1-w1-length.js?v=rev1",
  "./data/revisions-g5-u2-w3-length.js?v=rev1",
  "./data/revisions-g5-u2-w1-length.js?v=rev1",
  "./data/revisions-g5-u4-w1-length.js?v=rev1",
  "./data/revisions-g4-u3-w5-length.js?v=rev1",
  "./data/revisions-g5-u3-w5-length.js?v=rev1",
  "./data/revisions-g5-u1-w4-length.js?v=rev1",
  "./data/revisions-g5-u4-w4.js?v=rev1",
  "./data/revisions-g5-u4-w5.js?v=rev1",
  "./data/revisions-g5-u5-w1.js?v=rev1",
  "./data/revisions-g4-u3-w1.js?v=rev1",
  "./data/revisions-g4-u4-w1.js?v=rev1",
  "./data/revisions-g4-u4-w2.js?v=rev1",
  "./data/revisions-g4-u3-w2.js?v=rev1",
  "./data/revisions-g4-u4-w3.js?v=rev1",
  "./data/revisions-g4-u4-w4.js?v=rev1",
  "./data/revisions-g4-u4-w5.js?v=rev1",
  "./data/revisions-g4-u5-w3.js?v=rev1",
  "./data/revisions-g4-u5-w1.js?v=rev1",
  "./data/revisions-g4-u5-w2.js?v=rev1",
  "./data/revisions-g5-u4-w2.js?v=rev1",
  "./data/revisions-g5-u4-w3.js?v=rev1",
  "./data/revisions-g5-u5-w2.js?v=rev1",
  "./data/revisions-g5-u5-w3.js?v=rev1",
  "./data/revisions-g4-u2-w2.js?v=rev1",
  "./data/revisions-g4-u2-w5.js?v=rev1",
  "./data/revisions-g4-u2-w4.js?v=rev1",
  "./data/revisions-g5-u5-w4.js?v=rev1",
  "./data/revisions-g4-u5-w4.js?v=rev1",
  "./data/revisions-g4-u2-w1.js?v=rev1",
  "./data/revisions-g4-u5-w5.js?v=rev1",
  "./data/revisions-g5-u5-w5.js?v=rev1",
  "./data/revisions-g4-u2-w3.js?v=rev1",
  "./data/revisions-g4-u1-w3.js?v=rev1",
  "./data/revisions-g4-u1-w4.js?v=rev1",
  "./data/revisions-g4-u1-w1.js?v=rev1",
  "./data/revisions-g4-u1-w5.js?v=rev1",
  "./data/revisions-g5-u3-w4.js?v=rev1",
  "./data/revisions-g5-u3-w2.js?v=rev1",
  "./data/revisions-g5-u1-w1-textbook.js?v=rev1",
  "./data/revisions-g5-u1-w2-textbook.js?v=rev1",
  "./data/revisions-g5-u1-w4-textbook.js?v=rev1",
  "./data/revisions-g5-u1-w5-textbook.js?v=rev1",
  "./data/revisions-g5-u1-w1-equallength.js?v=rev1",
  "./data/revisions-g5-u1-w2-equallength.js?v=rev1",
  "./data/revisions-g5-u1-w4-equallength.js?v=rev1",
  "./data/revisions-g5-u1-w3-textbook.js?v=rev1",
  "./data/revisions-g5-u2-w1-textbook.js?v=rev1",
  "./data/revisions-g5-u2-w2-textbook.js?v=rev1",
  "./data/revisions-g5-u1-w1-craftfix.js?v=rev1",
  "./data/revisions-g5-u1-w1-reduced15.js?v=rev1",
  "./data/revisions-g5-u1-w2-reduced15.js?v=rev1",
  "./data/revisions-g5-u1-w3-reduced15.js?v=rev1",
  "./data/revisions-g5-u1-w4-reduced15.js?v=rev1",
  "./data/revisions-g5-u1-w5-reduced15.js?v=rev1",
  "./data/revisions-g5-u2-w1-reduced15.js?v=rev1",
  "./data/revisions-g5-u2-w2-reduced15.js?v=rev1",
  "./data/revisions-g5-u2-w3-textbook.js?v=rev1",
  "./data/revisions-g5-u2-w3-reduced15.js?v=rev1",
  "./data/revisions-g5-u2-w4-textbook.js?v=rev1",
  "./data/revisions-g5-u2-w4-reduced15.js?v=rev1",
  "./data/revisions-g5-u2-w5-textbook.js?v=rev1",
  "./data/revisions-g5-u2-w5-reduced15.js?v=rev1",
  "./data/revisions-g5-u3-w1-textbook.js?v=rev1",
  "./data/revisions-g5-u3-w1-reduced15.js?v=rev1",
  "./data/revisions-g5-u3-w3-textbook.js?v=rev1",
  "./data/revisions-g5-u3-w3-reduced15.js?v=rev1",
  "./data/revisions-g5-u3-w4-textbook.js?v=rev1",
  "./data/revisions-g5-u3-w4-reduced15.js?v=rev1",
  "./data/revisions-g5-u3-w5-textbook.js?v=rev1",
  "./data/revisions-g5-u3-w5-reduced15.js?v=rev1",
  "./data/revisions-g5-u3-w2-textbook.js?v=rev1",
  "./data/revisions-g5-u3-w2-reduced15.js?v=rev1",
  "./data/revisions-g5-u4-w1-textbook.js?v=rev1",
  "./data/revisions-g5-u4-w1-reduced15.js?v=rev1",
  "./data/revisions-g5-u4-w4-textbook.js?v=rev1",
  "./data/revisions-g5-u4-w4-reduced15.js?v=rev1",
  "./data/revisions-g5-u4-w5-textbook.js?v=rev1",
  "./data/revisions-g5-u4-w5-reduced15.js?v=rev1",
  "./data/revisions-g5-u4-w2-textbook.js?v=rev1",
  "./data/revisions-g5-u4-w2-reduced15.js?v=rev1",
  "./data/revisions-g5-u4-w3-textbook.js?v=rev1",
  "./data/revisions-g5-u4-w3-reduced15.js?v=rev1",
  "./data/revisions-g5-u5-w1-textbook.js?v=rev1",
  "./data/revisions-g5-u5-w1-reduced15.js?v=rev1",
  "./data/revisions-g5-u5-w4-textbook.js?v=rev1",
  "./data/revisions-g5-u5-w4-reduced15.js?v=rev1",
  "./data/revisions-g5-u5-w3-textbook.js?v=rev1",
  "./data/revisions-g5-u5-w3-reduced15.js?v=rev1",
  "./data/question-categories.js?v=cat10",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/maskable-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
