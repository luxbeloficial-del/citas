export const letra = 'family=Shrikhand&family=Nunito:wght@500;700;800'
export const ph = ['kt9', 'kt4'], gal = ['tat7', 'tat14', 'tat1', 'tat3']
export const ej = { name: 'Piel Bonita', description: 'Tatuajes a color, letras y flores en un estudio tranquilo. Nadie te apura y siempre puedes cambiar de idea.', address: 'Colonia San Rafael, Ciudad de México', instagram: 'pielbonita.tattoo' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,74vw'); return `<div class="pg"><section class="he" id="inicio"><header>${x.nav()}</header>${x.i(0, '', '100vw', 1)}${x.h(3)}</section>
<section class="in">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><small>${s.d ? s.d + '. ' : ''}${s.t}</small><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="do">${x.i(1, '', '(min-width:900px) 40vw,90vw')}<div id="horario"><h2>Abrimos</h2>${x.hs}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}
<section class="cu"><h2>${x.t.antes}</h2>${x.pol}<div id="contacto">${x.con}</div><small>${x.fin}</small></section></div>` }
