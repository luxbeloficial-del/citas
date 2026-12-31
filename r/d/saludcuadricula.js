// Lo arma herramientas/disenos.mjs (acomodo mosaico): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Lexend:wght@400;600;700'
export const ph = ['sal16','n17'], gal = ['rh48','n20','sal6','rs60']
export const ej = { name: 'Come Bien', description: 'Nutrición con platillos reales, no con listas de prohibidos.', address: 'Condesa, Ciudad de México', instagram: 'comebien', policy: 'Trae tus análisis recientes, si tienes.', services: [['Primera consulta', 'Medidas y plan', 60, 700], ['Seguimiento', 'Ajuste del plan', 30, 450], ['Nutrición infantil', 'De 3 a 15 años', 45, 600], ['Nutrición deportiva', 'Antes y después de entrenar', 50, 750]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio"><div class="no">${x.h(3)}</div>${x.i(0, 'a', '(min-width:900px) 50vw,100vw', 1)}${x.i(1, 'z', '(min-width:900px) 25vw,50vw', 1)}<a class="ir" href="#servicios"><span>${x.t.cta}</span><svg viewBox="0 0 24 24" width="34" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 4v15M5 12.500l7 7 7-7"/></svg></a></section>
${x.d ? `<p class="de">${x.d}</p>` : ''}
<section class="cu" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="ho" id="horario"><h2>Horario</h2><div>${x.dias.map(d => `<p class="${d.hoy ? 'hoy' : ''}"><b>${d.n}</b><span>${d.t}</span></p>`).join('')}</div></section>
${g.length ? `<section class="gm" id="fotos">${g.join('')}</section>` : ''}
<section class="da" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.cons.map(c => `<div><small>${c[0]}</small>${x.a(c)}</div>`).join('')}</section><footer>${x.fin}</footer></div>` }
