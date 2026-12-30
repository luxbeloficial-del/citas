// Datos ya listos para que cada diseño (r/d/<id>.js) arme su propia página. Aquí no hay diseño, solo contenido.
import { esc, dur, hhmm, price, wa, DAYS, weekday, dayKey } from '../js/common.js'
import { GIRO } from './giros.js'
import { fotoServicio } from './movil.js'

const FOTOS = 'https://ertycamsmzpguksirvet.supabase.co/storage/v1/object/public/fotos/'
// Si el negocio usa un diseño de otro giro y aún no sube fotos, ve fotos de su propio giro
const PROPIAS = {
  'Barbería': ['kb21', 'bar2', 'kb15', 'kb19', 'bar9'], 'Belleza': ['pel3', 'pel7', 'kl6', 'pel29', 'pel33'], 'Uñas': ['nn3', 'una6', 'una2', 'una4', 'una9'], 'Estética': ['est1', 'est4', 'ks23', 'est6', 'ks24'],
  'Spa y masajes': ['spa5', 'ks5', 'spa9', 'spa8', 'ks24'], 'Salud': ['sal6', 'sal4', 'kh1', 'sal7', 'kh20'], 'Tatuajes': ['tat7', 'kt6', 'tat1', 'tat3', 'tat8'], 'Entrenamiento': ['kg26', 'gym10', 'gym2', 'gym6', 'kg7'],
  'Clases': ['kc1', 'kc8', 'kc4', 'kc2', 'gym3'], 'Mascotas': ['mas1', 'km21', 'mas14', 'km28', 'mas4'], 'Otro': ['ks14', 'ks12', 'ks27', 'ks13']
}
const stock = (n, cls = '', sizes = '100vw', ya) => `<img class="${cls}" src="../img/p/${n}.webp" srcset="../img/p/m/${n}.webp 900w, ../img/p/${n}.webp 1500w" sizes="${sizes}" alt="" ${ya ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
const propia = (u, cls = '', ya) => `<img class="${cls}" src="${esc(u)}" alt="" ${ya ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`

export function kit(B, D, M, demo, giro) {
  const own = (B.photos || []).map(p => FOTOS + p), ph = giro === D.g ? M.ph : PROPIAS[giro] || PROPIAS.Otro, usa = M.usa ?? M.ph.length
  const tz = B.timezone, hoy = weekday(dayKey(Date.now(), tz)), now = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
  const off = B.time_off.some(o => { const k = dayKey(Date.now(), tz); return k >= o.start && k <= o.end })
  const turn = off ? null : B.hours.find(h => h.weekday === hoy && now >= h.opens && now < h.closes)
  const dias = [1, 2, 3, 4, 5, 6, 0].map(d => { const h = B.hours.filter(x => x.weekday === d); return { n: DAYS[d], c: DAYS[d].slice(0, 3), hoy: d === hoy, h, t: h.length ? h.map(x => `${hhmm(x.opens)} – ${hhmm(x.closes)}`.replace(/ ([ap])/g, '\u00a0$1')).join('<br>') : 'Cerrado' } })
  const grupos = []; for (const d of dias) { const u = grupos.at(-1); u && u.t === d.t ? u.b = d : grupos.push({ a: d, t: d.t, hoy: false }) }
  const maps = B.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.address)}` : '', num = (B.phone || '').replace(/\D/g, '')
  const cons = [B.address && ['Dirección', esc(B.address), maps, 1], num && ['Teléfono', esc(B.phone), 'tel:+' + num], num && ['WhatsApp', 'Escribir por WhatsApp', esc(wa(B.phone, 'Hola, tengo una pregunta sobre las citas.')), 1], B.instagram && ['Instagram', '@' + esc(B.instagram), `https://instagram.com/${esc(B.instagram)}`, 1]].filter(Boolean)
  const a = c => `<a href="${c[2]}" ${demo && c[0] === 'Instagram' ? 'data-demo' : c[3] ? 'target="_blank" rel="noopener"' : ''}>${c[1]}</a>`
  const fila = (n, t, h) => `<div class="${h ? 'hoy' : ''}"><dt>${n}</dt><dd>${t}</dd></div>`
  const gal = own.length ? own.slice(usa) : []
  const x = {
    B, demo, mio: giro === D.g, suyas: own.length, t: GIRO[giro] || GIRO.Otro, n: esc(B.name), d: esc(B.description || ''), dir: esc(B.address || ''), cat: B.category === 'Otro' ? '' : esc(B.category || ''), ini: esc((B.name || '?').trim().split(/\s+/).slice(0, 2).map(w => [...w][0]).join('').toUpperCase()),
    s: B.services.map((s, i) => ({ i, n: esc(s.name), d: s.description ? esc(s.description) : '', t: dur(s.duration_min), m: s.duration_min, p: price(s.price, B.currency), own: !!s.photo, a: `data-svc="${esc(s.id)}"`, u: s.ph ? `../img/p/m/${s.ph}.webp` : fotoServicio(s, D.estilo, giro) })),
    vacio: '<p class="none">Pronto publicaremos nuestros servicios.</p>',
    // h: nombre del negocio; el tamaño del CSS es el máximo y se achica hasta caber en "l" renglones
    h: (l = 3, cls = '') => `<h1 class="${cls}" data-fit="${l}">${esc(B.name)}</h1>`,
    // Con dos o más fotos propias ya no se mezclan fotos de muestra
    i: (k, cls, sizes, ya) => own[k] || own[1] ? propia(own[k % own.length], cls, ya) : stock(ph[k % ph.length], cls, sizes, ya),
    f: stock,
    sf: (s, cls = '') => s.u ? propia(s.u, cls) : '',
    g: (cls = '', sizes = '60vw') => own.length ? (gal.length > 1 ? gal.map(u => propia(u, cls)) : []) : demo ? M.gal.map(n => stock(n, cls, sizes)) : [],
    dias, hs: `<dl class="hs">${dias.map(d => fila(d.n, d.t, d.hoy)).join('')}</dl>`,
    hc: `<dl class="hs">${grupos.map(g => fila(g.b ? `${g.a.n} a ${g.b.n.toLowerCase()}` : g.a.n, g.t)).join('')}</dl>`,
    ab: turn ? `Abierto ahora, cierra a las ${hhmm(turn.closes)}` : 'Cerrado en este momento', abre: !!turn,
    cons, a, con: `<ul class="con">${cons.map(c => `<li>${a(c)}</li>`).join('')}</ul>`, cot: `<dl class="cot">${cons.map(c => `<div><dt>${c[0]}</dt><dd>${a(c)}</dd></div>`).join('')}</dl>`,
    maps, tel: num ? 'tel:+' + num : '', ws: num ? esc(wa(B.phone, 'Hola, tengo una pregunta sobre las citas.')) : '',
    mapa: B.address ? `<iframe class="mapa" title="Mapa de ${esc(B.address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(B.address)}&z=15&output=embed"></iframe>` : '',
    pol: `${B.policy ? `<p>${esc(B.policy)}</p>` : ''}<p>${B.cancel_hours ? `Puedes cambiar o cancelar tu cita hasta ${B.cancel_hours} horas antes.` : 'Puedes cambiar o cancelar tu cita antes de que empiece.'}</p>`,
    mk: `<a class="mk" href="#inicio">${B.logo ? `<img src="${esc(B.logo)}" alt="">` : ''}<span>${esc(B.name)}</span></a>`,
    c: (cls = 'b', q = (GIRO[giro] || GIRO.Otro).cta) => `<a class="${cls}" href="#servicios">${q}</a>`,
    fin: demo ? 'Página de ejemplo. El negocio, los precios y los datos son ficticios.' : `© ${new Date().getFullYear()} ${esc(B.name)}`
  }
  x.nav = (extra = '') => `<nav class="nv"><a href="#servicios">${x.t.serv.split(' ')[0]}</a>${x.g().length > 1 ? '<a href="#fotos">Fotos</a>' : ''}<a href="#horario">Horario</a>${cons.length ? '<a href="#contacto">Contacto</a>' : ''}${extra}</nav>`
  x.menu = `<dialog class="mm" aria-label="Menú"><div>${x.mk}<button class="ham x" data-cierra aria-label="Cerrar menú"><i></i><i></i></button></div>${x.nav()}${x.con}</dialog>`
  x.ham = '<button class="ham" data-menu aria-label="Abrir menú"><i></i><i></i></button>'
  return x
}

// Achica el nombre del negocio ([data-fit]) y los de servicios desde el tamaño de su CSS hasta que ninguna palabra se corte y quepan en sus renglones
export function cabe() {
  for (const h of document.querySelectorAll('[data-fit],.pg [data-svc] b,.pg summary b')) {
    h.style.fontSize = ''; if (!h.clientWidth) continue
    const e = getComputedStyle(h), lh = parseFloat(e.lineHeight) / parseFloat(e.fontSize) || 1.15; let f = parseFloat(e.fontSize)
    const pad = parseFloat(e.paddingTop) + parseFloat(e.paddingBottom), r = document.createRange(); r.selectNodeContents(h)
    const max = +h.dataset.fit || 99, piso = h.tagName === 'H1' ? 17 : 13
    for (let k = 0; k < 60 && f > piso && (h.scrollWidth > h.clientWidth + 1 || h.clientHeight - pad > lh * f * (max + .4)); k++) h.style.fontSize = (f *= .95) + 'px'
  }
}
