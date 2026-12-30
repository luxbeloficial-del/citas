// Escribe sw.js con la huella de cada archivo. Correr SIEMPRE antes de subir cambios: node herramientas/version.mjs
// Con --revisa no escribe nada: solo dice si sw.js está al día.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const R = new URL('../', import.meta.url), lee = p => readFileSync(new URL(p, R))
const de = (d, x) => readdirSync(new URL(d, R)).filter(f => x.test(f)).sort().map(f => d + f)
// Lo que se guarda desde la primera visita y lo que se guarda conforme se va viendo
const ya = ['index.html', 'manifest.webmanifest', 'icon.svg', 'css/base.css', 'css/app.css', ...de('js/', /\.js$/).filter(p => p !== 'js/album.js'), 'vendor/supabase.js', 'vendor/qrcode.js', 'vendor/instrument.woff2', 'vendor/jakarta.woff2', ...de('img/r/c/', /\.webp$/)]
const luego = ['js/album.js', 'css/designs.css', 'vendor/inter.woff2', 'vendor/leaflet.js', 'vendor/leaflet.css', ...de('r/', /\.(js|css|html)$/), ...de('r/d/', /\.(js|css)$/), ...de('img/r/', /\.webp$/), ...de('img/r/g/', /\.webp$/), ...de('img/r/g/c/', /\.webp$/), ...de('img/locales/', /\.webp$/), ...de('img/disenos/', /\.webp$/), ...de('img/portada/', /\.webp$/)]
// La versión va en las dos portadas y en common.js: si no coinciden, la app se actualiza sola. Los colores de index.html se copian a app.css
const con = v => ({
  'index.html': t => t.replace(/w\.V='\w+'/, `w.V='${v}'`).replace(/\?v=\w+"/g, `?v=${v}"`), 'r/index.html': t => t.replace(/w\.V='\w+'/, `w.V='${v}'`).replace(/\?v=\w+"/g, `?v=${v}"`),
  'js/common.js': t => t.replace(/const V = '\w+'/, `const V = '${v}'`),
  'css/app.css': t => t.replace(/\/\*C\*\/.*\/\*C\*\//, () => `/*C*/${lee('index.html').toString().match(/^:root\{.*?\}/m)[0]}/*C*/`)
})
const pon = v => Object.fromEntries(Object.entries(con(v)).map(([p, f]) => [p, f(lee(p).toString())]))
const huella = (x, f = 'base64') => createHash('sha256').update(x).digest(f), cero = pon('0')
const V = huella([...ya, ...luego].map(p => huella(cero[p] ?? lee(p))).join(), 'hex').slice(0, 10), listos = pon(V)
const F = Object.fromEntries([...ya, ...luego].map(p => [p, huella(listos[p] ?? lee(p))]))
const sw = lee('herramientas/sw.plantilla.js').toString().replace('/*F*/{}', JSON.stringify(F)).replace('/*YA*/[]', JSON.stringify(ya))
if (process.argv[2] === '--revisa') { const bien = lee('sw.js').toString() === sw && Object.entries(listos).every(([p, t]) => lee(p).toString() === t); console.log(bien ? 'sw.js al día' : 'FALTA correr: node herramientas/version.mjs'); process.exit(bien ? 0 : 1) }
for (const [p, t] of Object.entries(listos)) writeFileSync(new URL(p, R), t)
writeFileSync(new URL('sw.js', R), sw)
console.log(`Versión ${V}. sw.js listo: ${ya.length} archivos de entrada (${Math.round(ya.reduce((t, p) => t + lee(p).length, 0) / 1024)} KB) y ${luego.length} después`)
