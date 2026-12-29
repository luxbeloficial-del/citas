import { esc, ico, price, dur, hhmm, wa, DAYS, weekday, dayKey, initials } from '../js/common.js'
import { GIRO, MAS } from './giros.js'

const FOTOS = 'https://ertycamsmzpguksirvet.supabase.co/storage/v1/object/public/fotos/'
const N = { barberia: 5, belleza: 5, estetica: 4, spa: 5, salud: 4 }

// ---------- Negocios de ejemplo ----------
const semana = (a, b, sab, dom) => [1, 2, 3, 4, 5].map(weekday => ({ weekday, opens: a, closes: b })).concat(sab ? [{ weekday: 6, opens: sab[0], closes: sab[1] }] : [], dom ? [{ weekday: 0, opens: dom[0], closes: dom[1] }] : [])
export const EJEMPLOS = {
  barberia: { name: 'Barbería Tacuba', category: 'Barbería', description: 'Cortes clásicos, fades y afeitado con navaja. Trabajamos con cita para que no tengas que esperar.', address: 'Colonia Roma Norte, Ciudad de México', instagram: 'barberiatacuba', policy: 'Te esperamos hasta 10 minutos después de tu hora.', hours: semana('10:00', '20:00', ['09:00', '19:00'], ['11:00', '16:00']),
    services: [['Corte de cabello', 'Tijera o máquina, lavado y peinado', 45, 250], ['Fade', 'Degradado bajo, medio o alto', 50, 280], ['Arreglo de barba', 'Perfilado, toalla caliente y aceite', 30, 180], ['Corte y barba', 'El servicio completo', 75, 390], ['Afeitado con navaja', 'Toalla caliente, espuma y bálsamo', 40, 230], ['Corte para niños', 'Hasta 12 años', 35, 190]] },
  belleza: { name: 'Casa Lila', category: 'Salón de belleza', description: 'Cabello, uñas y maquillaje. Cada cita empieza platicando qué quieres y qué le queda bien a tu cabello.', address: 'Colonia Providencia, Guadalajara', instagram: 'casalila.salon', policy: 'Si vienes por color, trae el cabello seco y sin productos.', hours: semana('10:00', '19:00', ['09:00', '18:00']),
    services: [['Corte y secado', 'Con lavado y asesoría', 60, 420], ['Balayage', 'Incluye matiz y tratamiento', 210, 2400], ['Retoque de raíz', 'Hasta 3 cm de crecimiento', 90, 780], ['Manicure en gel', 'Limpieza, forma y esmalte', 60, 350], ['Pedicure', 'Exfoliación y esmalte', 60, 390], ['Maquillaje social', 'Con pestañas', 75, 900]] },
  estetica: { name: 'Clínica Alborada', category: 'Medicina estética', description: 'Tratamientos faciales y corporales después de una valoración. Te explicamos qué esperar y cuántas sesiones necesitas.', address: 'San Pedro Garza García, Nuevo León', instagram: 'clinicaalborada', policy: 'Llega sin maquillaje a los tratamientos faciales. Avísanos si estás embarazada o tomas medicamentos.', hours: semana('09:00', '19:00', ['10:00', '14:00']),
    services: [['Valoración inicial', 'Revisión de piel y plan de tratamiento', 30, 400], ['Limpieza facial profunda', 'Extracción, mascarilla e hidratación', 75, 950], ['Peeling químico', 'Manchas, textura y marcas', 45, 1400], ['Depilación láser', 'Precio por zona', 30, 700], ['Radiofrecuencia facial', 'Firmeza de rostro y cuello', 60, 1300], ['Drenaje linfático', 'Sesión corporal', 60, 850]] },
  spa: { name: 'Agua Quieta', category: 'Spa y masajes', description: 'Masajes y rituales en cabinas privadas. Llega un poco antes, toma un té y deja el teléfono en el casillero.', address: 'Valle de Bravo, Estado de México', instagram: 'aguaquieta.spa', policy: 'Llega 15 minutos antes de tu cita. Tenemos bata, sandalias y casilleros.', hours: [...semana('10:00', '20:00', ['09:00', '20:00'], ['09:00', '18:00'])],
    services: [['Masaje relajante', 'Presión suave en todo el cuerpo', 60, 950], ['Masaje de tejido profundo', 'Para espalda y cuello cargados', 75, 1250], ['Piedras calientes', 'Piedra volcánica y aceite tibio', 90, 1450], ['Facial hidratante', 'Limpieza, masaje y mascarilla', 60, 890], ['Ritual para dos', 'Masaje en cabina doble', 90, 2600]] },
  salud: { name: 'Consultorio San Ángel', category: 'Medicina general y especialidades', description: 'Consulta general, nutrición, fisioterapia y psicología en un mismo lugar.', address: 'San Ángel, Ciudad de México', instagram: '', policy: 'Trae tus estudios recientes y la lista de medicamentos que tomas. En una emergencia, llama al 911.', hours: semana('08:00', '20:00', ['09:00', '14:00']),
    services: [['Consulta general', 'Primera vez o seguimiento', 30, 500], ['Nutrición', 'Medidas y plan de alimentación', 45, 650], ['Fisioterapia', 'Valoración y sesión', 60, 700], ['Psicología', 'Adultos y adolescentes', 50, 800], ['Certificado médico', 'Escolar o laboral', 20, 250]] }
}
export const ejemplo = (id, giro) => { const e = MAS[giro] || EJEMPLOS[id]; return { ...e, services: e.services.map(([name, description, duration_min, price], i) => ({ id: 's' + i, name, description, duration_min, price })) } }

// ---------- Piezas ----------
export function sitio(B, id, demo, giro) {
  const t = GIRO[giro] || GIRO.Otro, ajeno = !!MAS[giro] || giro === 'Otro' // estos giros no usan las fotos de muestra de la estructura
  const own = (B.photos || []).map(p => FOTOS + p), stock = n => `../img/${id}-${(n - 1) % N[id] + 1}.jpg`
  const src = n => own[n - 1] || stock(n)
  // Junto a un servicio: la foto del negocio; si no hay, solo ambientes que no prometan otra cosa
  const junto = i => ajeno ? (own[i + 1] ? foto(i + 2) : '') : demo || own[i + 1] ? foto(i + 2) : id === 'spa' ? `<img src="${stock([5, 2, 3][i])}" alt="" loading="lazy" decoding="async">` : ''
  const foto = (n, cls = '', eager) => `<img class="${cls}" src="${esc(src(n))}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
  const tz = B.timezone, wd = weekday(dayKey(Date.now(), tz)), now = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date())
  const off = B.time_off.some(o => { const k = dayKey(Date.now(), tz); return k >= o.start && k <= o.end })
  const turn = off ? null : B.hours.find(h => h.weekday === wd && now >= h.opens && now < h.closes)
  const abierto = turn ? `Abierto ahora, cierra a las ${hhmm(turn.closes)}` : 'Cerrado en este momento'
  const logo = B.logo ? `<img src="${esc(B.logo)}" alt="">` : ''
  const maps = B.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.address)}` : ''
  const cita = t => `<a class="cta" href="#servicios">${t}</a>`
  const nav = `<nav><a href="#servicios">Servicios</a><a href="#horario">Horario</a>${B.address ? '<a href="#ubicacion">Ubicación</a>' : ''}</nav>`
  const nombre = `<a class="marca" href="#inicio">${logo}<span>${esc(B.name)}</span></a>`
  const horas = `<dl class="horas">${[1, 2, 3, 4, 5, 6, 0].map(d => { const h = B.hours.filter(x => x.weekday === d); return `<div class="${d === wd ? 'hoy' : ''}"><dt>${DAYS[d]}</dt><dd>${h.length ? h.map(x => `${hhmm(x.opens)} – ${hhmm(x.closes)}`).join('<br>') : 'Cerrado'}</dd></div>` }).join('')}</dl>`
  const contacto = `<ul class="contacto">${B.address ? `<li>${ico('map-pin', 19)}<a href="${maps}" target="_blank" rel="noopener">${esc(B.address)}</a></li>` : ''}${B.phone ? `<li>${ico('phone', 19)}<a href="tel:+${B.phone.replace(/\D/g, '')}">${esc(B.phone)}</a></li><li>${ico('message-circle', 19)}<a href="${esc(wa(B.phone, 'Hola, tengo una pregunta sobre las citas.'))}" target="_blank" rel="noopener">WhatsApp</a></li>` : ''}${B.instagram ? `<li>${ico('instagram', 19)}<a href="https://instagram.com/${esc(B.instagram)}" ${demo ? 'data-demo' : 'target="_blank" rel="noopener"'}>@${esc(B.instagram)}</a></li>` : ''}</ul>`
  const mapa = B.address ? `<section class="mapa" id="ubicacion"><iframe title="Mapa de ${esc(B.address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(B.address)}&z=14&output=embed"></iframe></section>` : ''
  const cancela = B.cancel_hours ? `Puedes cambiar o cancelar tu cita hasta ${B.cancel_hours} horas antes.` : 'Puedes cambiar o cancelar tu cita antes de que empiece.'
  const antes = `${B.policy ? `<p>${esc(B.policy)}</p>` : ''}<p>${cancela}</p>`
  const vacio = '<p class="none">Pronto publicaremos nuestros servicios.</p>'
  // La galería solo muestra fotos del propio negocio (o las de ejemplo en la demostración)
  const g = own.length > 1 ? own.slice(1) : demo && !ajeno ? (id === 'belleza' ? [5, 6, 7, 8] : [2, 3, 4, 5].filter(n => n <= N[id])).map(n => `../img/${id}-${n}.jpg`) : []
  const galeria = t => g.length > 1 ? `<section class="galeria n${Math.min(g.length, 7)}"><h2>${t}</h2><div>${g.map(u => `<img src="${esc(u)}" alt="" loading="lazy" decoding="async">`).join('')}</div></section>` : ''
  const pie = `<footer class="pie"><div><strong>${esc(B.name)}</strong>${contacto}</div><p>${demo ? 'Página de ejemplo. El negocio, los precios y los datos son ficticios.' : `© ${new Date().getFullYear()} ${esc(B.name)}`}</p></footer><div class="fija">${cita('Reservar cita')}</div>`
  const foto2 = (n, cls) => ajeno && !own[n - 1] ? '' : foto(n, cls)
  return { t, foto2, B, src, foto, junto, abierto, turn, cita, nav, nombre, horas, contacto, mapa, antes, vacio, galeria, pie, p: s => price(s.price, B.currency), maps }
}

// ---------- Cinco páginas, cada una con su propia estructura ----------
export const PLANTILLAS = {
  barberia: x => `<div class="site">${x.po ? x.cab + x.po : `<header class="cab">${x.nombre}${x.nav}${x.cita('Reservar')}</header>
    <section class="hero" id="inicio">${x.foto(1, '', true)}<div><h1>${esc(x.B.name)}</h1>${x.B.description ? `<p>${esc(x.B.description)}</p>` : ''}${x.cita(x.t.cta)}<p class="abre">${x.abierto}</p></div></section>`}
    <section class="lista" id="servicios"><h2>Servicios y precios</h2><ul>${x.B.services.map(s => `<li><button data-svc="${esc(s.id)}"><span class="l1"><b>${esc(s.name)}</b><i></i><strong>${x.p(s)}</strong></span><span class="l2">${s.description ? esc(s.description) + '. ' : ''}${dur(s.duration_min)}</span></button></li>`).join('') || x.vacio}</ul><p class="tip">Toca un servicio para ver los horarios libres.</p></section>
    ${x.galeria(x.t.gal)}
    <section class="datos" id="horario"><div><h2>Horario</h2>${x.horas}</div><div><h2>Visítanos</h2>${x.contacto}${x.antes}</div></section>${x.mapa}${x.pie}</div>`,

  belleza: x => `<div class="site">${x.po ? x.cab + x.po : `<p class="aviso">${x.abierto}</p><header class="cab">${x.nav}${x.nombre}${x.cita('Reservar')}</header>
    <section class="hero" id="inicio"><div><h1>${esc(x.B.name)}</h1>${x.B.description ? `<p>${esc(x.B.description)}</p>` : ''}${x.cita(x.t.cta)}</div>${x.foto(1, '', true)}</section>`}
    <section class="carta" id="servicios"><h2>Nuestros servicios</h2><div>${x.B.services.map((s, i) => `<button data-svc="${esc(s.id)}">${i < 3 ? x.junto(i) : ''}<span><b>${esc(s.name)}</b>${s.description ? `<small>${esc(s.description)}</small>` : ''}<em>${dur(s.duration_min)}</em></span><strong>${x.p(s)}</strong><u>Reservar</u></button>`).join('') || x.vacio}</div></section>
    ${x.galeria(x.t.gal)}
    <section class="datos" id="horario"><div><h2>Horario</h2>${x.horas}</div><div><h2>${x.t.antes}</h2>${x.antes}<h2>Contacto</h2>${x.contacto}</div></section>${x.mapa}${x.pie}</div>`,

  estetica: x => `<div class="site">${x.po ? x.cab + x.po : `<header class="cab">${x.nombre}${x.nav}${x.cita('Agendar')}</header>
    <section class="hero" id="inicio">${x.foto(1, '', true)}<div><p>${esc(x.B.category)}</p><h1>${esc(x.B.name)}</h1>${x.cita(x.t.cta)}</div></section>`}
    ${x.B.description && (!x.po || /revista|color|letrero|mosaico/.test(x.po.slice(0, 60))) ? `<section class="intro"><p>${esc(x.B.description)}</p></section>` : ''}
    <section class="trat" id="servicios"><div class="lado"><h2>${x.t.serv}</h2>${x.foto2(2)}</div><div>${x.B.services.map((s, i) => `<details name="t" ${i ? '' : 'open'}><summary><b>${esc(s.name)}</b><span>${x.p(s)}</span></summary><div>${s.description ? `<p>${esc(s.description)}.</p>` : ''}<p>Duración: ${dur(s.duration_min)}</p><button data-svc="${esc(s.id)}">Ver fechas disponibles</button></div></details>`).join('') || x.vacio}</div></section>
    <section class="franja">${x.foto2(3)}<div><h2>${x.t.antes}</h2>${x.antes}</div></section>
    ${x.B.photos?.length > 1 ? x.galeria(x.t.gal) : ''}
    <section class="datos" id="horario"><div><h2>Horario de atención</h2>${x.horas}</div><div><h2>Contacto</h2><p>${x.abierto}</p>${x.contacto}</div></section>${x.mapa}${x.pie}</div>`,

  spa: x => `<div class="site">${x.po ? x.cab + x.po : `<header class="cab">${x.nombre}${x.nav}</header>
    <section class="hero" id="inicio">${x.foto(1, '', true)}<div><h1>${esc(x.B.name)}</h1>${x.cita(x.t.cta)}</div></section>`}
    ${x.B.description && (!x.po || /revista|color|letrero|mosaico/.test(x.po.slice(0, 60))) ? `<section class="intro"><p>${esc(x.B.description)}</p></section>` : ''}
    <section class="ritos" id="servicios"><h2>${x.t.serv}</h2>${x.B.services.map((s, i) => i < 3 ? `<article>${x.junto(i)}<div><h3>${esc(s.name)}</h3>${s.description ? `<p>${esc(s.description)}.</p>` : ''}<p>${dur(s.duration_min)}, ${x.p(s)}</p><button data-svc="${esc(s.id)}">Reservar</button></div></article>` : '').join('')}
    ${x.B.services.length > 3 ? `<ul>${x.B.services.slice(3).map(s => `<li><button data-svc="${esc(s.id)}"><span><b>${esc(s.name)}</b><small>${s.description ? esc(s.description) + '. ' : ''}${dur(s.duration_min)}</small></span><strong>${x.p(s)}</strong></button></li>`).join('')}</ul>` : ''}${x.B.services.length ? '' : x.vacio}</section>
    <section class="datos" id="horario"><div><h2>${x.t.antes}</h2>${x.antes}${x.contacto}</div><div><h2>Horario</h2>${x.horas}</div></section>
    ${x.B.photos?.length > 1 ? x.galeria(x.t.gal) : ''}${x.mapa}${x.pie}</div>`,

  salud: x => `<div class="site">${x.po ? x.cab + x.po : `<div class="barra"><span>${x.abierto}</span>${x.B.phone ? `<a href="tel:+${x.B.phone.replace(/\D/g, '')}">${ico('phone', 16)}${esc(x.B.phone)}</a>` : ''}</div><header class="cab">${x.nombre}${x.nav}${x.cita('Agendar cita')}</header>
    <section class="hero" id="inicio">${x.foto(1, '', true)}<div class="en"><h1>${esc(x.B.name)}</h1>${x.B.description ? `<p>${esc(x.B.description)}</p>` : ''}</div>
    <form class="agenda" data-agenda><h2>Agenda tu cita</h2><label for="sv">¿Qué necesitas?</label><select id="sv">${x.B.services.map(s => `<option value="${esc(s.id)}">${esc(s.name)} (${x.p(s)})</option>`).join('')}</select><button type="submit" ${x.B.services.length ? '' : 'disabled'}>Ver horarios disponibles</button></form></section>`}
    <section class="tabla" id="servicios"><h2>Servicios</h2><div>${x.B.services.map(s => `<button data-svc="${esc(s.id)}"><span><b>${esc(s.name)}</b>${s.description ? `<small>${esc(s.description)}</small>` : ''}</span><span class="n"><b>${x.p(s)}</b><small>${dur(s.duration_min)}</small></span>${ico('chevron-right', 20)}</button>`).join('') || x.vacio}</div></section>
    <section class="prep">${x.foto2(2)}<div><h2>${x.t.antes}</h2>${x.antes}</div></section>
    ${x.B.photos?.length > 1 ? x.galeria(x.t.gal) : ''}
    <section class="datos" id="horario"><div><h2>Horario de consulta</h2>${x.horas}</div><div><h2>Cómo llegar</h2>${x.contacto}</div></section>${x.mapa}${x.pie}</div>`
}
