// Lo arma herramientas/disenos.mjs (acomodo tarjeta): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Rokkitt:wght@800&family=Cabin:wght@400;600;700'
export const ph = ['rc7','kc16'], gal = ['rc157','rc21','qc44','rc154']
export const ej = { name: 'Seis Cuerdas', description: 'Tu primera canción completa en la segunda clase.', address: 'Portales, Ciudad de México', instagram: 'seiscuerdas', policy: 'Trae tu guitarra. Si aún no tienes, te prestamos una.', services: [['Clase muestra', 'Tu primera canción', 45, 100], ['Guitarra acústica', 'Acordes y ritmo', 60, 260], ['Guitarra clásica', 'Lectura y técnica', 60, 300], ['Ukulele', 'Para empezar rápido', 45, 220]] }
export default x => { const g = x.g('', '(min-width:900px) 22vw,44vw'); return `<div class="pg"><section class="he" id="inicio"><div class="tj"><div class="re">${x.i(0, '', '(min-width:900px) 420px,86vw', 1)}</div>${x.cat ? `<small>${x.cat}</small>` : ''}${x.h(3)}${x.dir ? `<p>${x.dir}</p>` : ''}${x.c()}</div></section>
${x.d ? `<p class="de">${x.d}</p>` : ''}
<section class="tb" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.d || s.t}</span>${s.d ? `<em>${s.t}</em>` : ''}</button>`).join('') || x.vacio}</div></section>
<section class="dt"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div><div class="pl"><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 33vw,100vw')}</section>
${g.length ? `<section class="cn" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
