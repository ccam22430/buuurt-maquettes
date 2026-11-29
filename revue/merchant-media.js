// Keep mockup images in this browser and identify the draft by its tab session.
window.merchantMedia = (() => {
  const demoRegistration = /com-ins-00[1-5]\.html$/.test(location.pathname) &&
    new URLSearchParams(location.search).get("demo") === "1";
  const idKey = demoRegistration ? 'buuurt-media-demo-id' : 'buuurt-media-draft-id';
  let id = sessionStorage.getItem(idKey);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(idKey, id);
  }
  let connection;
  function database() {
    connection ??= new Promise((resolve, reject) => {
      const request = indexedDB.open('buuurt-mockup-media', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('images');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return connection;
  }
  async function access(kind, mode, operation) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('images', mode);
      const request = operation(transaction.objectStore('images'), id + ':' + kind);
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error);
    });
  }
  const pending = new Map();
  function update(kind,operation) {
    const task = (pending.get(kind) || Promise.resolve()).catch(() => {}).then(() => access(kind,'readwrite',operation));
    pending.set(kind,task);
    return task;
  }
  return {
    settled: () => Promise.all(pending.values()),
    get: kind => access(kind, 'readonly', (store, key) => store.get(key)),
    set: (kind, image) => update(kind, (store, key) => store.put(image, key)),
    remove: kind => update(kind, (store, key) => store.delete(key))
  };
})();
