// Escribe sw.js con la huella de cada archivo. Correr SIEMPRE antes de subir cambios: node herramientas/version.mjs
// Con --revisa no escribe nada: solo dice si sw.js está al día.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
const R = new URL('../', import.meta.url), lee = p => readFileSync(new URL(p, R))
const de = (d, x) => readdirSync(new URL(d, R)).filter(f => x.test(f)).sort().map(f => d + f)
// Lo que se guarda desde la primera visita y lo que se guarda conforme se va viendo
const ya = ['index.html', 'manifest.webmanifest', 'icon.svg', 'css/base.css', 'css/app.css', ...de('js/', /\.js$/), 'vendor/supabase.js', 'vendor/qrcode.js', 'vendor/instrument.woff2', 'vendor/jakarta.woff2', ...de('img/r/c/', /\.webp$/)]
const luego = ['css/designs.css', 'vendor/inter.woff2', ...de('r/', /\.(js|css|html)$/), ...de('r/d/', /\.(js|css)$/), ...de('img/r/', /\.webp$/), ...de('img/locales/', /\.webp$/), ...de('img/disenos/', /\.webp$/)]
const F = Object.fromEntries([...ya, ...luego].map(p => [p, createHash('sha256').update(lee(p)).digest('base64')]))
const sw = lee('herramientas/sw.plantilla.js').toString().replace('/*F*/{}', JSON.stringify(F)).replace('/*YA*/[]', JSON.stringify(ya))
if (process.argv[2] === '--revisa') { const bien = lee('sw.js').toString() === sw; console.log(bien ? 'sw.js al día' : 'FALTA correr: node herramientas/version.mjs'); process.exit(bien ? 0 : 1) }
writeFileSync(new URL('sw.js', R), sw)
console.log(`sw.js listo: ${ya.length} archivos de entrada (${Math.round(ya.reduce((t, p) => t + lee(p).length, 0) / 1024)} KB) y ${luego.length} después`)
