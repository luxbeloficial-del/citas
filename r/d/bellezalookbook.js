export const letra = 'family=Tenor+Sans&family=Karla:wght@400;500;700'
export const ph = ['kl9', 'kl14', 'kl10', 'pel26'], gal = ['kl20', 'pel33', 'kl8', 'kl16', 'pel2', 'kl13']
export const ej = { name: 'Olivia Márquez', description: 'Color, corte y peinado para bodas, sesiones y cualquier martes. Escoge un look y te decimos cómo llegar a él.', address: 'San Miguel de Allende, Guanajuato', instagram: 'oliviamarquez.hair' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,50vw'); return `<div class="pg"><header>${x.mk}${x.c('b', 'Citas')}</header>
<section class="he" id="inicio"><svg viewBox="0 0 800 520" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 90C180-60 300 330 520 250S760 20 840 130" stroke="#f0562f"/><path d="M-20 200C190 60 320 420 530 340S770 120 840 230" stroke="#f7a823"/><path d="M-20 310C200 170 330 510 540 430S780 220 840 330" stroke="#6b2fa0"/></svg><div>${[0, 1, 2, 3].map(k => x.i(k, '', '(min-width:900px) 24vw,46vw', !k)).join('')}</div></section>
<section class="no">${x.h(2)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="mu" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a} class="${s.u ? '' : 'li'}">${x.sf(s)}<span><b>${s.n}</b><strong>${s.p}</strong><small>${s.t}</small></span></button>`).join('') || x.vacio}</div></section>
${g.length ? `<section class="lk" id="fotos"><h2>Looks</h2><div class="sc">${g.map((i, k) => `<figure>${i}<figcaption>${k + 1}</figcaption></figure>`).join('')}</div></section>` : ''}
<section class="da"><div id="horario"><h2>Horario</h2>${x.hs}</div><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.cons.length ? `<div id="contacto"><h2>Contacto</h2>${x.con}</div>` : ''}</section>${x.mapa}<footer>${x.fin}</footer></div>` }
