export const letra = 'family=Yeseva+One&family=Figtree:wght@400;600'
export const ph = ['spa37', 'spa105'], gal = ['spa40', 'ks5', 'ks9', 'spa2', 'ks22', 'spa9']
export const ej = { name: 'La Alameda', description: 'Masaje, baño de flores y té en una casona con patio de azulejo.', address: 'Barrio del Artista, Puebla', instagram: 'laalameda.masajes' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,46vw'); return `<div class="pg"><header>${x.mk}${x.ham}</header>${x.menu}
<section class="he az" id="inicio">${x.i(0, '', '(min-width:900px) 50vw,90vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="da" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}>${x.sf(s) || '<i class="az"></i>'}<span><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<em>${s.t}</em><strong>${s.p}</strong></span></button>`).join('') || x.vacio}</section>
<div class="ti az"></div><section class="in"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="horario"><h2>Horario</h2>${x.hs}</div></section><div class="ti az"></div>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto"><h2>${x.n}</h2>${x.con}<p>${x.fin}</p></footer></div>` }
