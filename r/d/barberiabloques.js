export const letra = 'family=Archivo:wdth,wght@112,500;112,800'
export const ph = ['kb27', 'kb9', 'bar8', 'kb19'], gal = ['bar23', 'bar12', 'kb7', 'bar21', 'bar10']
export const ej = { name: 'Corte Norte', description: 'Entra, siéntate y sal como nuevo. Fades, diseños y barba en menos de una hora.', address: 'Av. Constitución 210, Monterrey', instagram: 'cortenorte.mx' }
export default x => { const g = x.g('q', '(min-width:900px) 25vw,50vw'), co = x.cons.length ? 1 : 0, a = (x.s.length || 1) + 2, z = g.length + 2 + co + (x.mapa ? 2 : 0), le = n => 1 + (4 - n % 4) % 4
  // Los cuadros sueltos se ensanchan para que no queden huecos en la cuadrícula
  const m = 1 + ((x.d ? 2 : 1) + a + g.length + 2 + co) % 2, e1 = le(g.length ? a : a + z), e2 = le(z)
  return `<div class="pg"><header class="q ca" id="inicio">${x.h(2)}${x.nav(x.c('b', 'Reservar'))}</header>
<main class="bl"><div class="q ne alto">${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}<p class="et">${x.ab}</p></div>
${x.d ? `<p class="q di">${x.d}</p>` : ''}<div class="q" style="--e:${x.d ? 1 : 2}">${x.i(1, '', '(min-width:900px) 25vw,50vw')}</div><a class="q poste" href="#servicios"><span>${x.t.cta}</span></a>
<h2 class="q ti" id="servicios">Servicios</h2>${x.s.map((s, i) => `<button class="q sv ${'nbg'[i % 3]}" ${s.a}><b>${s.n}</b><small>${s.t}</small><strong>${s.p}</strong></button>`).join('') || `<div class="q sv n">${x.vacio}</div>`}
<div class="q" style="--e:${e1}">${x.i(2, '', '(min-width:900px) 25vw,50vw')}</div><div class="q hr" id="horario"><h2>Horario</h2>${x.hc}</div>
${g.length ? `<h2 class="q ti" id="fotos">Cortes</h2>${g.join('')}` : ''}<div class="q" style="--m:${m};--e:${g.length ? e2 : 1}">${x.i(3, '', '(min-width:900px) 25vw,50vw')}</div>
<div class="q no"><h2>Antes de venir</h2>${x.pol}</div>${x.cons.length ? `<div class="q co" id="contacto"><h2>Encuéntranos</h2>${x.con}</div>` : ''}${x.mapa ? `<div class="q ma">${x.mapa}</div>` : ''}</main><footer>${x.fin}</footer></div>` }
