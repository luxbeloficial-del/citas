// Portadas: una composición por nombre, la misma marca para celular y computadora (portadas.css la acomoda)
import { esc, dur } from '../js/common.js'

const FOTOS = 'https://ertycamsmzpguksirvet.supabase.co/storage/v1/object/public/fotos/'
export function portada(x, D) {
  const { B } = x, own = (B.photos || []).map(p => FOTOS + p), t = x.t
  const im = (i, cls = '') => own[i] ? `<img class="${cls}" src="${esc(own[i])}" alt="" ${i ? '' : 'fetchpriority="high"'} decoding="async">` : `<img class="${cls}" src="../img/p/${D.fo[i]}.webp" srcset="../img/p/m/${D.fo[i]}.webp 900w, ../img/p/${D.fo[i]}.webp 1500w" sizes="${D.fo.length > 1 ? '(max-width:759px) 70vw, 40vw' : '100vw'}" alt="" ${i ? '' : 'fetchpriority="high"'} decoding="async">`
  const w = B.name.trim().split(/\s+/), largo = Math.max(...w.map(v => v.length), 4)
  const h1 = `<div class="hn"><h1 class="${D.up ? 'up' : ''}" style="--n:${(1 / (largo * (D.up ? .72 : .62))).toFixed(3)};--w:${Math.min(1, 3 / w.length).toFixed(2)};--k:${Math.min(w.length, 3)};--l:${B.name.length}">${esc(B.name)}</h1></div>`
  const desc = B.description ? `<p class="pd">${esc(B.description)}</p>` : ''
  const cta = `<a class="pb" href="#servicios">${t.cta}</a>`
  const abre = `<p class="pa ${x.turn ? 'si' : ''}">${x.abierto}</p>`
  const dir = B.address ? `<p>${esc(B.address)}</p>` : ''
  const serv = k => B.services.slice(0, k)
  const c = {
    letrero: () => `${im(0, 'full')}<div class="pc">${h1}${cta}</div><div class="cinta">${abre}${dir}</div>`,
    cartel: () => `${h1}${im(0)}<div class="pc">${desc}${cta}${abre}</div>`,
    precios: () => `<div class="pf">${im(0)}</div><div class="pc">${h1}<ul>${serv(4).map(s => `<li><button data-svc="${esc(s.id)}"><span><b>${esc(s.name)}</b><small>${dur(s.duration_min)}</small></span><strong>${x.p(s)}</strong></button></li>`).join('')}</ul>${cta}${abre}</div>`,
    tira: () => { const f = (own.length > 2 ? own : D.fo).slice(0, 6).map((_, i) => im(i)).join(''); return `${h1}<div class="cine"><div>${f}${f}</div></div><div class="pc">${desc}${cta}</div>` },
    revista: () => `${im(0, 'full')}${h1}<div class="pc">${serv(3).length ? `<ul>${serv(3).map(s => `<li>${esc(s.name)}</li>`).join('')}</ul>` : ''}${cta}</div>`,
    trio: () => `<div class="tres">${im(0)}${im(1)}${im(2)}</div><div class="pc">${h1}${desc}${cta}</div>`,
    mitad: () => `<div class="pc">${h1}${desc}${cta}</div><div class="pf">${im(0)}</div>`,
    color: () => `<div class="pc">${h1}${cta}</div><div class="pf">${im(0)}</div>`,
    marco: () => `${h1}<div class="pf">${im(0)}</div><div class="pc">${desc}${cta}${abre}</div>`,
    mosaico: () => `<div class="qn">${h1}</div>${im(0, 'qa')}${im(1, 'qb')}<a class="qc" href="#servicios">${t.cta}</a>${im(2, 'qd')}`,
    costado: () => `${im(0, 'full')}<div class="banda">${h1}</div><div class="pc">${desc}${cta}</div>`
  }[D.c]()
  return `<section class="po ${D.c}" id="inicio">${c}</section>`
}
// Mide el nombre con su letra ya cargada para que ninguna palabra se parta
export async function ajusta() {
  const h = document.querySelector('.po h1'), l = document.querySelector('#gf'); if (!h) return
  const mide = () => {
    const s = document.createElement('span'); s.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;writing-mode:horizontal-tb;rotate:none'
    h.append(s); const an = t => { s.textContent = t; return s.offsetWidth }, todo = h.firstChild.textContent.trim()
    const m = Math.max(...todo.split(/\s+/).map(an), 150), r = an(todo); s.remove()
    h.style.setProperty('--n', (100 / (m * 1.03)).toFixed(3)); h.style.setProperty('--l', (r / 52).toFixed(2))
  }
  if (l && !l.sheet) await new Promise(r => { l.addEventListener('load', r); l.addEventListener('error', r); setTimeout(r, 4000) })
  const e = getComputedStyle(h); await document.fonts.load(`${e.fontWeight} 40px ${e.fontFamily}`, h.textContent).catch(() => 0)
  if (h.isConnected) mide()
}
