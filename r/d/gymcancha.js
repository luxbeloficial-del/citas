// Lo arma herramientas/disenos.mjs (acomodo franja): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Josefin+Sans:wght@700&family=Hind:wght@400;600;700'
export const ph = ['rg43','rg135'], gal = ['rg148','rg99','rg101','rg84']
export const ej = { name: 'Saque y Red', description: 'Tenis y pádel con maestro, en cancha de arcilla.', address: 'San Pedro, Nuevo León', instagram: 'saqueyred', policy: 'Trae tenis para arcilla. La raqueta te la prestamos.', services: [['Clase muestra', 'Golpes básicos', 60, 180], ['Tenis individual', 'Uno a uno', 60, 480], ['Tenis en grupo', 'Hasta 4 personas', 90, 260], ['Pádel', 'Clase con maestro', 60, 420]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ff">${x.h(2)}</div>${x.i(1, '', '100vw', 1)}<div class="in">${x.d ? `<p>${x.d}</p>` : `<p>${x.ab}</p>`}${x.c()}</div></section>
<section class="ac" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<details><summary><b>${s.n}</b><strong>${s.p}</strong></summary><div><p>${s.d ? s.d + ' ' : ''}${s.t}</p><button ${s.a}>${x.t.cta}</button></div></details>`).join('') || x.vacio}</div></section>
<section class="fh" id="horario"><h2>Horario</h2>${x.hc}<p>${x.ab}</p></section>
${g.length ? `<section class="gf" id="fotos">${g.join('')}</section>` : ''}
<section class="uf"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div>${x.mapa}</section><footer>${x.fin}</footer></div>` }
