// Lo arma herramientas/disenos.mjs (acomodo columna): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Archivo:wght@400;600;700;800'
export const ph = ['rh39','rh41'], gal = ['n20','kh1','sal6','rh43']
export const ej = { name: 'Fisio en Marcha', description: 'Rehabilitación después de una lesión o una cirugía.', address: 'Portales, Ciudad de México', instagram: 'fisioenmarcha', policy: 'Trae ropa cómoda y tus estudios, si tienes.', services: [['Valoración', 'Revisión y plan de trabajo', 45, 500], ['Terapia física', 'Ejercicio y masaje', 60, 650], ['Rehabilitación', 'Después de una cirugía', 60, 700], ['Lesiones deportivas', 'Rodilla, tobillo y hombro', 50, 680]] }
export default x => { const g = x.g('', '(min-width:900px) 30vw,74vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><figure>${x.i(0, '', '(min-width:900px) 45vw,82vw', 1)}${x.c()}</figure></section>
<section class="nu" id="servicios"><h2>${x.t.serv}</h2><ol>${x.s.map((s, k) => `<li><button ${s.a}><em>${k + 1}</em><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button></li>`).join('')}</ol>${x.s.length ? '' : x.vacio}</section>
${g.length ? `<section class="ti sc" id="fotos">${g.join('')}</section>` : ''}
<section class="ho" id="horario"><h2>Horario</h2>${x.hc}<p>${x.ab}</p></section>
<section class="fi">${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div id="contacto"><h2>Contacto</h2>${x.cot}<div class="po">${x.pol}</div></div></section><footer>${x.fin}</footer></div>` }
