export const letra = 'family=Albert+Sans:wght@400;500;700;800'
export const ph = ['kh18'], gal = ['sal4', 'sal7', 'kh1', 'sal6'], usa = 1
export const ej = { name: 'Clínica del Parque', category: 'Clínica familiar', description: 'Medicina general, nutrición, terapia física y psicología en un mismo lugar, sin salas llenas.', address: 'Colonia Country, Monterrey', instagram: 'clinicadelparque' }
const lupa = '<svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>'
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'); return `<div class="pg"><div class="av"><span>${x.ab}</span>${x.tel ? `<a href="${x.tel}">${x.a(x.cons.find(c => c[0] === 'Teléfono')).replace(/<[^>]+>/g, '')}</a>` : ''}</div><header>${x.mk}${x.nav()}</header>
<section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}<label class="bu"><span class="oc">Buscar un servicio</span>${lupa}<input type="search" id="bq" placeholder="¿Qué necesitas?" autocomplete="off" enterkeyhint="search"></label></div>${x.i(0, '', '(min-width:900px) 45vw,100vw', 1)}</section>
<section class="re" id="servicios"><h2>${x.s.length ? `<span id="bn">${x.s.length}</span> ${x.s.length === 1 ? 'servicio' : 'servicios'} para agendar` : x.t.serv}</h2><div id="bl">${x.s.map(s => `<button ${s.a}>${x.sf(s)}<span><b>${s.n}</b><small>${s.d}</small><em>${s.t}</em></span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div><p class="nh" hidden>No encontramos ese servicio. Prueba con otra palabra.</p></section>
<section class="tr"><div id="horario"><h2>Horario</h2>${x.hs}</div><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>${x.dir ? 'Ubicación' : 'Contacto'}</h2>${x.con}</div></section>
${x.mapa}${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
export function vive(r) {
  const q = r.querySelector('#bq'), l = [...r.querySelectorAll('#bl>button')], z = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  if (!l.length) return
  q.oninput = () => { const v = z(q.value.trim()); let n = 0; l.forEach(b => { b.hidden = v && !z(b.textContent).includes(v); n += !b.hidden }); r.querySelector('#bn').textContent = n; r.querySelector('.nh').hidden = !!n || !l.length }
  q.onkeydown = e => { if (e.key === 'Enter') { q.blur(); r.querySelector('#servicios').scrollIntoView({ behavior: 'smooth' }) } }
}
