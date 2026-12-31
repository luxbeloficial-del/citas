// Lo arma herramientas/disenos.mjs (acomodo periodico): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Libre+Bodoni:wght@700&family=Public+Sans:wght@400;600;700'
export const ph = ['n111','rs63'], gal = ['est1','est2','qs78','n62']
export const ej = { name: 'Dermis', description: 'Una revista entera sobre tu piel, y el primer capítulo es tu cita.', address: 'Polanco, Ciudad de México', instagram: 'dermis' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(2)}<div class="fr"><span>${x.ab}</span><a href="#servicios">${x.t.menu}</a><a href="#contacto">Contacto</a></div><div class="pp"><figure>${x.i(0, '', '(min-width:900px) 60vw,100vw', 1)}</figure><div>${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></div></section>
<section class="cl" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<span>${s.d}</span>` : ''}<p><strong>${s.p}</strong><em>${s.t}</em></p></button>`).join('') || x.vacio}</div></section>
<section class="tr"><div id="horario"><h2>Horario</h2>${x.hs}</div><figure>${x.i(1, '', '(min-width:900px) 33vw,100vw')}</figure><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gp" id="fotos">${g.join('')}</section>` : ''}<section class="cx" id="contacto">${x.cot}</section><footer>${x.fin}</footer></div>` }
