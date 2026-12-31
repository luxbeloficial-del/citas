// Lo arma herramientas/disenos.mjs (acomodo arco): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Libre+Baskerville:wght@700&family=Nunito+Sans:wght@400;600;700'
export const ph = ['rc147','rc44'], gal = ['rc13','kc18','qc44','rc25']
export const ej = { name: 'Cuatro Cuerdas', description: 'Violín y viola desde cero, con recital cada semestre.', address: 'Centro, Morelia', instagram: 'cuatrocuerdas', policy: 'Si no tienes violín, aquí te prestamos uno las primeras clases.', services: [['Clase muestra', 'Prueba el instrumento', 45, 120], ['Violín inicial', 'Postura, arco y primeras notas', 50, 280], ['Viola', 'Todos los niveles', 50, 280], ['Lectura musical', 'En grupo', 60, 160]] }
export default x => { const g = x.g('', '(min-width:900px) 30vw,46vw'); return `<div class="pg"><section class="he" id="inicio"><div class="ar">${x.i(0, '', '(min-width:900px) 40vw,78vw', 1)}</div><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ca" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<span>${s.d}</span>` : ''}<strong>${s.p}</strong><small>${s.t}</small></button>`).join('') || x.vacio}</div></section>
<section class="ve"><div class="ar">${x.i(1, '', '(min-width:900px) 34vw,60vw')}</div><div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.map(i => `<div class="ar">${i}</div>`).join('')}</section>` : ''}
<section class="fn" id="contacto"><h2>${x.t.antes}</h2>${x.pol}${x.con}</section><footer>${x.fin}</footer></div>` }
