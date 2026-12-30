export const letra = 'family=Italiana&family=Jost:wght@300;400;500'
export const ph = ['spa112', 'ks22'], gal = ['ks5', 'spa10', 'spa6', 'spa105']
export const ej = { name: 'Medianoche', description: 'Masajes con aceite tibio, luz de vela y silencio. Abrimos hasta tarde.', address: 'Calle 60, Mérida', instagram: 'medianoche.masajes' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,78vw'); return `<div class="pg"><header>${x.nav()}</header>
<section class="he" id="inicio">${x.h(3)}${x.i(0, '', '100vw', 1)}<div><p class="${x.abre ? 'si' : ''}">${x.ab}</p>${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="no" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><span>${s.p}</span></button>`).join('') || x.vacio}</section>
<section class="ve">${x.i(1, '', '(min-width:900px) 36vw,70vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hc}</section>
${g.length ? `<section class="ca sc" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
