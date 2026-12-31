// Lo arma herramientas/disenos.mjs (acomodo franja): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Alfa+Slab+One&family=Hind:wght@400;600;700'
export const ph = ['tat5','rt51'], gal = ['rt47','tat1','rt33','rt13']
export const ej = { name: 'Aguja Azul', description: 'Tradicional americano, marinero y muy sólido.', address: 'Malecón, Ensenada', instagram: 'agujaazul' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ff">${x.h(2)}</div>${x.i(1, '', '100vw', 1)}<div class="in">${x.d ? `<p>${x.d}</p>` : `<p>${x.ab}</p>`}${x.c()}</div></section>
<section class="ac" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<details><summary><b>${s.n}</b><strong>${s.p}</strong></summary><div><p>${s.d ? s.d + ' ' : ''}${s.t}</p><button ${s.a}>${x.t.cta}</button></div></details>`).join('') || x.vacio}</div></section>
<section class="fh" id="horario"><h2>Horario</h2>${x.hc}<p>${x.ab}</p></section>
${g.length ? `<section class="gf" id="fotos">${g.join('')}</section>` : ''}
<section class="uf"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div>${x.mapa}</section><footer>${x.fin}</footer></div>` }
