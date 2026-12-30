// NO EDITAR A MANO: lo escribe herramientas/version.mjs con la huella de cada archivo.
// Guarda la app en el celular para que abra al instante y sin internet. Cada archivo se guarda por su huella,
// así al actualizar solo baja lo que cambió y nunca se mezclan versiones.
const F = /*F*/{}
const YA = /*YA*/[]
const C = 'luxbel', BASE = new URL('./', self.location).href, llave = h => BASE + '_/' + encodeURIComponent(h)

async function trae(c, p, cache) {
  const k = llave(F[p]), hay = await c.match(k, { ignoreVary: true }); if (hay) return hay
  const r = await fetch(BASE + p, { cache, integrity: 'sha256-' + F[p] }); if (!r.ok) throw new Error(p)
  await c.put(k, r.clone()); return r
}
self.addEventListener('install', e => e.waitUntil((async () => {
  // De 4 en 4. Si se corta la señal, la próxima vez sigue donde se quedó
  const c = await caches.open(C), l = [...YA]
  await Promise.all([1, 2, 3, 4].map(async () => { while (l.length) await trae(c, l.shift(), 'no-cache') }))
  await self.skipWaiting()
})()))
self.addEventListener('activate', e => e.waitUntil((async () => {
  const c = await caches.open(C), sirven = new Set(Object.values(F).map(llave))
  await Promise.all((await c.keys()).filter(q => !sirven.has(q.url)).map(q => c.delete(q)))
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  const q = e.request, u = q.url.split(/[?#]/)[0]; if (q.method !== 'GET' || !u.startsWith(BASE)) return
  let p = u.slice(BASE.length); if (!p || p.endsWith('/')) p += 'index.html'
  if (!F[p]) return
  e.respondWith(caches.open(C).then(c => trae(c, p, 'default')).catch(() => fetch(q)))
})
