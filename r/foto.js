// Fotos que salen rápido: cada una aparta su lugar con su color y baja solo el tamaño que hace falta
import { esc } from '../js/common.js'
import FOTO from './fotos.js'

const FOTOS = 'https://ertycamsmzpguksirvet.supabase.co/storage/v1/object/public/fotos/'
const red = navigator.connection, ahorra = !!red && (red.saveData || /2g/.test(red.effectiveType)), cel = matchMedia('(max-width:759px)').matches
const carga = (sizes, ya) => ya ? `sizes="${sizes}" fetchpriority="high"` : `sizes="auto, ${sizes}" loading="lazy"`
// Foto de muestra (img/p): 480, 800 y 1500 de ancho. En celular nunca baja la de computadora
export const stock = (n, cls = '', sizes = '100vw', ya) => {
  const [w, h, t] = FOTO[n], src = ahorra ? `src="../img/p/c/${n}.webp"` : `src="../img/p/m/${n}.webp" srcset="../img/p/c/${n}.webp 480w, ../img/p/m/${n}.webp 800w${cel ? '' : `, ../img/p/${n}.webp 1500w`}"`
  return `<img class="${cls}" ${src} ${carga(sizes, ya)} width="${w}" height="${h}" style="background-color:#${t}" alt="" decoding="async">`
}
// Foto que subió el negocio: la grande (1440) y su versión chica (640)
const chica = p => FOTOS + p.replace(/\.(\w+)$/, '-m.$1')
export const propia = (p, cls = '', sizes = '100vw', ya) => `<img class="${cls}" src="${esc(FOTOS + p)}" srcset="${esc(chica(p))} 640w, ${esc(FOTOS + p)} 1440w" sizes="${ahorra ? '1px' : sizes}" ${ya ? 'fetchpriority="high"' : 'loading="lazy"'} alt="" decoding="async">`
// Lo que devuelve fotoServicio: nombre de muestra, foto subida o dirección ya hecha
export const fotoDe = (u, cls, sizes, ya) => FOTO[u] ? stock(u, cls, sizes, ya) : /^[0-9a-f-]{36}\//.test(u) ? propia(u, cls, sizes, ya) : `<img class="${cls}" src="${esc(u)}" ${ya ? 'fetchpriority="high"' : 'loading="lazy"'} alt="" decoding="async">`
export const mini = u => FOTO[u] ? `../img/p/c/${u}.webp` : /^[0-9a-f-]{36}\//.test(u) ? chica(u) : u
