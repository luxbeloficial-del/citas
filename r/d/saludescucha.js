// Lo arma herramientas/disenos.mjs (acomodo tiras): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Fraunces:wght@600&family=Figtree:wght@400;600;700'
export const ph = ['rh7','n20'], gal = ['rh55','qh85','rh43','n114']
export const ej = { name: 'Te Escucho', description: 'Terapia psicológica individual y de pareja, en persona o en línea.', address: 'Coyoacán, Ciudad de México', instagram: 'teescucho', policy: 'Lo que hablamos aquí se queda aquí.', services: [['Primera sesión', 'Para conocernos', 50, 600], ['Terapia individual', 'Adultos y adolescentes', 50, 800], ['Terapia de pareja', 'Los dos juntos', 80, 1200], ['Sesión en línea', 'Por videollamada', 50, 750]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio"><div class="tt">${x.i(0, 'u', '(min-width:900px) 60vw,60vw', 1)}${x.i(1, 'd', '(min-width:900px) 20vw,40vw', 1)}<i></i></div><div class="tx">${x.h(2)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="gr" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.p} · ${s.t}</span></button>`).join('') || x.vacio}</section>
<section class="ho" id="horario"><h2>Horario</h2><div>${x.grupos.map(h => `<p><b>${h.b ? `${h.a.n} a ${h.b.n.toLowerCase()}` : h.a.n}</b><span>${h.t}</span></p>`).join('')}</div></section>
${g.length ? `<section class="gt" id="fotos">${g.slice(0, 3).join('')}</section>` : ''}
<section class="fz"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
