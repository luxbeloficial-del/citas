// Lo arma herramientas/disenos.mjs (acomodo franja): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Archivo+Black&family=Archivo:wght@400;600;700'
export const ph = ['qc43','rc46'], gal = ['rc56','rc141','qc58','rc175']
export const ej = { name: 'A Todo Pulmón', description: 'Canto popular, afinación y micrófono sin pena.', address: 'Zona Centro, Tijuana', instagram: 'atodopulmon', policy: 'Toma agua antes de venir y trae una canción que te guste.', services: [['Clase muestra', 'Encontramos tu voz', 45, 120], ['Canto popular', 'Respiración y afinación', 60, 320], ['Coro', 'En grupo', 90, 180], ['Prepara tu audición', 'Una canción lista', 60, 420]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ff">${x.h(2)}</div>${x.i(1, '', '100vw', 1)}<div class="in">${x.d ? `<p>${x.d}</p>` : `<p>${x.ab}</p>`}${x.c()}</div></section>
<section class="ac" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<details><summary><b>${s.n}</b><strong>${s.p}</strong></summary><div><p>${s.d ? s.d + ' ' : ''}${s.t}</p><button ${s.a}>${x.t.cta}</button></div></details>`).join('') || x.vacio}</div></section>
<section class="fh" id="horario"><h2>Horario</h2>${x.hc}<p>${x.ab}</p></section>
${g.length ? `<section class="gf" id="fotos">${g.join('')}</section>` : ''}
<section class="uf"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div>${x.mapa}</section><footer>${x.fin}</footer></div>` }
