const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement; raiz.classList.add('js');
const quieto = raiz.classList.contains('calma'); // ?calma en la dirección apaga las animaciones
const plata = n => '$' + n.toLocaleString('es-AR', { useGrouping: 'always' });
const PLATOS = Object.fromEntries(CARTA.flatMap(r => r.items.map(i => [i.id, { ...i, rubro: r.nombre }])));
const PREFIJO = { Hamburguesas: 'Hamburguesa', Pizzas: 'Pizza' };
const nombreLargo = p => PREFIJO[p.rubro] ? `${PREFIJO[p.rubro]} ${p.nombre.toLowerCase()}` : p.nombre;

/* --- video de portada: arranca cuando cae el muro y descansa fuera de pantalla --- */
const video = $('#portada-video'); let portadaVisible = true;
function verVideo() { if (quieto || !portadaVisible || raiz.classList.contains('muro')) video.pause(); else video.play().catch(() => {}) }
new IntersectionObserver(([e]) => { portadaVisible = e.isIntersecting; verVideo() }).observe(video);

/* --- muro de entrada: cada ladrillo es un recorte del muro pintado --- */
function levantarMuro() {
  const c = document.createElement('canvas'); c.id = 'lienzo'; c.setAttribute('aria-hidden', 'true');
  const W = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio || 1, 1.5); c.width = W * d; c.height = H * d;
  const g = c.getContext('2d'), logo = new Image(); let fin = false, marco;
  g.fillStyle = '#FE0000'; g.fillRect(0, 0, c.width, c.height); document.body.append(c);
  const abrir = () => { raiz.classList.remove('muro'); verVideo() };
  const terminar = () => { if (fin) return; fin = true; cancelAnimationFrame(marco); abrir(); c.remove(); };
  const arrancar = () => {
    if (fin) return;
    const an = Math.max(74, W / 15), al = an * .4, mz = Math.max(2, an * .035), muro = document.createElement('canvas'); muro.width = c.width; muro.height = c.height;
    const m = muro.getContext('2d'); m.scale(d, d); m.fillStyle = '#4a0000'; m.fillRect(0, 0, W, H);
    const ladrillos = [], filas = Math.ceil(H / al);
    for (let f = 0; f < filas; f++) for (let x = f % 2 ? -an / 2 : 0; x < W; x += an) {
      const y = f * al, t = Math.random();
      m.fillStyle = t < .12 ? '#c40000' : t < .3 ? '#e30000' : '#FE0000'; m.fillRect(x + mz / 2, y + mz / 2, an - mz, al - mz);
      m.fillStyle = 'rgba(0,0,0,.16)'; m.fillRect(x + mz / 2, y + al - mz * 1.6, an - mz, mz * 1.1);
      const cx = x + an / 2, cy = y + al / 2, dx = cx - W / 2, dy = cy - H * .48, dist = Math.hypot(dx, dy);
      ladrillos.push({ x, y, cx, cy, t0: .8 + dist / Math.hypot(W, H) * 1.1 + Math.random() * .12, vx: dx / W * 520 + (Math.random() - .5) * 160, vy: -120 - Math.random() * 200, w: (Math.random() - .5) * 7 });
    }
    if (logo.naturalWidth) {
      const pr = logo.naturalHeight / logo.naturalWidth, lh = Math.min(H * .62, W * .8 * pr), lw = lh / pr;
      m.drawImage(logo, (W - lw) / 2, H * .48 - lh / 2, lw, lh);
      m.fillStyle = 'rgba(74,0,0,.45)'; for (let f = 1; f < filas; f++) m.fillRect(0, f * al - mz / 4, W, mz / 2);
    }
    let ini, abierto = false;
    const pintar = ahora => {
      ini ??= ahora; const t = (ahora - ini) / 1000; let vivos = 0;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
      if (t > .9 && !abierto) { abierto = true; abrir() }
      for (const b of ladrillos) {
        const s = Math.max(0, t - b.t0), x = b.cx + b.vx * s, y = b.cy + b.vy * s + 1500 * s * s; if (y > H + an) continue; vivos++;
        const a = b.w * s, co = Math.cos(a) * d, si = Math.sin(a) * d; g.setTransform(co, si, -si, co, x * d, y * d);
        const sx = Math.max(0, b.x), sw = Math.min(W, b.x + an) - sx, sh = Math.min(H, b.y + al) - b.y; if (sw <= 0 || sh <= 0) continue;
        g.drawImage(muro, sx * d, b.y * d, sw * d, sh * d, sx - b.cx, b.y - b.cy, sw + .6, sh + .6);
      }
      vivos ? marco = requestAnimationFrame(pintar) : terminar();
    };
    marco = requestAnimationFrame(pintar);
  };
  c.onclick = terminar; logo.onload = logo.onerror = arrancar; logo.src = 'img/logo-blanco.webp'; setTimeout(terminar, 5000);
}
if (raiz.classList.contains('muro')) levantarMuro();

/* --- abierto o cerrado, con hora de Argentina --- */
const verHorario = () => {
  const h = +new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date());
  const si = h >= BAR.abre || h < BAR.cierra, e = $('#estado');
  e.textContent = si ? 'Abierto ahora' : `Abre a las ${BAR.abre}`; e.classList.toggle('abierto', si);
};
verHorario(); setInterval(verHorario, 60000);

const src = f => f.startsWith('http') ? f : `img/${f}.webp`;
const ilustrativa = f => f.startsWith('http');

/* --- carta --- */
const control = id => `<div class="cantidad" data-id="${id}"></div>`;
const precio = p => p.precio == null ? '<span class="precio sin">Consultar</span>' : `<span class="precio">${plata(p.precio)}</span>`;
$('#rubros').innerHTML = CARTA.map(r => `<a href="#${r.id}">${r.nombre}</a>`).join('');
$('#lista').innerHTML = CARTA.map(r => `<section class="rubro" id="${r.id}" aria-labelledby="t-${r.id}">
  <header class="rubro-titulo"><h3 id="t-${r.id}">${r.nombre}</h3><p>${r.frase || ''}</p></header>
  <ul>${r.items.map(i => { const f = i.foto || r.foto; return `<li class="plato${r.compacta ? ' corto' : ''}" data-plato="${i.id}">
    ${r.compacta ? '' : `<div class="plato-foto"><img src="${src(f)}" alt="" loading="lazy">${ilustrativa(f) ? '<small>Foto ilustrativa</small>' : ''}</div>`}
    <div class="info"><h4><button type="button" data-ver="${i.id}">${i.nombre}</button></h4>${i.detalle ? `<p>${i.detalle}</p>` : ''}</div>${precio(i)}${control(i.id)}</li>` }).join('')}</ul></section>`).join('');

/* --- cinta roja: los platos de la carta (salen de menu.js, sin las secciones compactas), en loop --- */
{
  const platos = CARTA.filter(r => !r.compacta).flatMap(r => r.items.map(i => `<span>${nombreLargo({ ...i, rubro: r.nombre })}</span><i></i>`));
  const pista = $('.cinta-pista'); pista.innerHTML = platos.join('') + platos.join('');
  pista.style.animationDuration = platos.length * 5 + 's';
}

/* --- ficha del plato --- */
const ficha = $('#ficha');
function verPlato(id) {
  const p = PLATOS[id], f = p.foto || CARTA.find(r => r.nombre === p.rubro).foto;
  $('#ficha-cuerpo').innerHTML = `<div class="ficha-foto"><img src="${src(f)}" alt="">${ilustrativa(f) ? '<small>Foto ilustrativa</small>' : ''}</div>
    <div class="ficha-texto"><h2 id="ficha-nombre">${nombreLargo(p)}</h2>${p.detalle ? `<p>${p.detalle}</p>` : ''}${p.precio == null ? '<p class="ficha-nota">El precio te lo confirmamos por WhatsApp.</p>' : ''}<div class="ficha-pie">${precio(p)}${control(id)}</div></div>`;
  dibujar(); ficha.showModal();
}
$('#lista').addEventListener('click', e => { const b = e.target.closest('[data-ver]'); if (b) verPlato(b.dataset.ver) });
$('#ficha-cerrar').onclick = () => ficha.close();
ficha.onclick = e => { if (e.target === ficha) ficha.close() };

const llano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function filtrar() {
  const q = llano($('#buscar').value.trim()); let hay = 0;
  $$('.rubro').forEach(r => {
    let n = 0;
    $$('.plato', r).forEach(li => { const p = PLATOS[li.dataset.plato], ok = llano(`${p.nombre} ${p.detalle} ${p.tipo || p.rubro}`).includes(q); li.hidden = !ok; n += ok });
    r.hidden = !n; hay += n;
  });
  $('#vacio').hidden = !!hay;
}
const limpiar = () => { $('#buscar').value = ''; filtrar() };
$('#buscar').oninput = filtrar; $('#limpiar').onclick = () => { limpiar(); $('#buscar').focus() };
$('#rubros').onclick = limpiar;
function marcar() {
  let act = CARTA[0].id; $$('.rubro:not([hidden])').forEach(r => { if (r.getBoundingClientRect().top < 240) act = r.id });
  $$('#rubros a').forEach(a => {
    const si = a.hash === '#' + act; if (si === a.classList.contains('activo')) return;
    a.classList.toggle('activo', si); if (si) { const n = a.parentNode; n.scrollTo({ left: a.offsetLeft - n.offsetLeft - 20, behavior: quieto ? 'auto' : 'smooth' }) }
  });
  $('.cabecera').classList.toggle('fija', scrollY > 40);
}
addEventListener('scroll', marcar, { passive: true }); marcar();

/* --- pedido --- */
let pedido = {}; try { pedido = JSON.parse(localStorage.pedido || '{}') || {} } catch (e) {}
for (const k in pedido) if (!PLATOS[k] || !(pedido[k] > 0)) delete pedido[k];
const dlg = $('#pedido'), form = $('#f-pedido'), campos = form.elements; let reloj;
const resumen = () => {
  const ids = Object.keys(pedido);
  return { ids, n: ids.reduce((a, i) => a + pedido[i], 0), total: ids.reduce((a, i) => a + (PLATOS[i].precio || 0) * pedido[i], 0), sin: ids.some(i => PLATOS[i].precio == null) };
};
function dibujar() {
  const { ids, n, total, sin } = resumen(), act = document.activeElement;
  const foco = act?.dataset?.accion && [act.closest('#lineas') ? '#lineas' : act.closest('#ficha') ? '#ficha' : '#lista', act.closest('.cantidad').dataset.id, act.dataset.accion];
  $('#lineas').innerHTML = ids.map(i => `<li><h3>${nombreLargo(PLATOS[i])}</h3>${precio(PLATOS[i])}${control(i)}</li>`).join('');
  $$('.cantidad').forEach(c => {
    const q = pedido[c.dataset.id] || 0, nom = nombreLargo(PLATOS[c.dataset.id]);
    c.innerHTML = (q ? `<button type="button" data-accion="-1" aria-label="Quitar ${nom}">−</button><span>${q}</span>` : '') + `<button type="button" class="mas" data-accion="1" aria-label="Sumar ${nom}">+</button>`;
  });
  if (foco) {
    const c = $(`${foco[0]} .cantidad[data-id="${foco[1]}"]`);
    ((c && ($(`[data-accion="${foco[2]}"]`, c) || $('.mas', c))) || (dlg.open ? $('#cerrar') : null))?.focus({ preventScroll: true });
  }
  $$('[data-cuenta]').forEach(c => { c.hidden = !n; if (c.textContent !== String(n)) { c.textContent = n; c.classList.remove('salta'); void c.offsetWidth; c.classList.add('salta') } });
  $('#pedido-vacio').hidden = !!n; $('#pedido-datos').hidden = $('#pedido-pie').hidden = !n;
  $('#total-texto').textContent = !total ? 'Te pasamos el total por WhatsApp' : sin ? 'Total parcial, falta confirmar precios' : 'Total de referencia';
  $('#total').textContent = total ? plata(total) : '';
  try { localStorage.pedido = JSON.stringify(pedido) } catch (e) {}
}
function avisar(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(reloj); reloj = setTimeout(() => a.classList.remove('ver'), 1900) }
/* la foto del plato viaja hasta el botón del pedido */
function volar(id, desde) {
  const destino = $$('[data-abrir-pedido]').find(b => b.offsetParent || b.getClientRects().length); if (quieto || !destino) return;
  const a = desde.getBoundingClientRect(), b = destino.getBoundingClientRect(), p = PLATOS[id], n = document.createElement('div');
  n.className = 'vuela'; const f = p.foto || CARTA.find(r => r.nombre === p.rubro).foto; n.style.cssText = `left:${a.right - 64}px;top:${a.top - 10}px;background-image:url("${src(f)}")`; document.body.append(n);
  const x = b.left + b.width / 2 - a.right + 32, y = b.top + b.height / 2 - a.top - 22;
  n.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'translateY(-26px) scale(1)', opacity: 1, offset: .25 }, { transform: `translate(${x}px,${y}px) scale(.2)`, opacity: .6 }], { duration: 750, easing: 'cubic-bezier(.5,0,.2,1)' }).onfinish = () => n.remove();
}
function sumar(id, d) {
  pedido[id] = (pedido[id] || 0) + d; if (pedido[id] <= 0) delete pedido[id]; dibujar();
  if (d > 0 && !dlg.open) avisar(`Sumaste ${nombreLargo(PLATOS[id])}`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-accion]'), s = e.target.closest('[data-sumar]');
  if (b) { const id = b.closest('.cantidad').dataset.id; if (b.dataset.accion === '1' && !dlg.open && !ficha.open) volar(id, b); sumar(id, +b.dataset.accion) }
  else if (s) { volar(s.dataset.sumar, s); sumar(s.dataset.sumar, 1) }
  else if (e.target.closest('[data-abrir-pedido]')) dlg.showModal();
});
$('#cerrar').onclick = () => dlg.close();
$('#ir-carta').onclick = () => { dlg.close(); $('#carta').scrollIntoView() };
dlg.onclick = e => { if (e.target === dlg) dlg.close() };
function limpiarError() { $('#error').textContent = ''; $$('[aria-invalid]', form).forEach(i => i.removeAttribute('aria-invalid')) }
function verLugar() {
  const m = campos.modo.value, c = $('#campo-lugar'); c.hidden = m === 'Retiro';
  $('span', c).textContent = m === 'Delivery' ? 'Dirección' : 'Número de mesa (opcional)'; campos.lugar.autocomplete = m === 'Delivery' ? 'street-address' : 'off';
}
$$('[name=modo]', form).forEach(r => r.onchange = () => { campos.lugar.value = ''; verLugar() });
form.addEventListener('input', limpiarError);
const abrirWa = (tel, lineas) => window.open(`https://wa.me/${tel}?text=${encodeURIComponent(lineas.filter(l => l !== null).join('\n'))}`, '_blank', 'noopener');
form.onsubmit = e => {
  e.preventDefault(); const { ids, total, sin } = resumen(); if (!ids.length) return;
  const m = campos.modo.value, nombre = campos.nombre.value.trim(), lugar = campos.lugar.value.trim(), nota = campos.nota.value.trim();
  const falla = !nombre ? [campos.nombre, 'Escribí tu nombre para enviar el pedido.'] : m === 'Delivery' && !lugar ? [campos.lugar, 'Escribí la dirección para el delivery.'] : null;
  if (falla) { falla[0].setAttribute('aria-invalid', 'true'); $('#error').textContent = falla[1]; falla[0].focus(); return }
  abrirWa(BAR.pedidos, ['Hola, quiero hacer un pedido:', '',
    ...ids.map(i => `${pedido[i]} x ${nombreLargo(PLATOS[i])}${PLATOS[i].precio == null ? ' (consultar precio)' : ' ' + plata(PLATOS[i].precio * pedido[i])}`), '',
    total ? `${sin ? 'Total parcial' : 'Total de referencia'}: ${plata(total)}` : null,
    `Nombre: ${nombre}`, `Entrega: ${m}`, m !== 'Retiro' && lugar ? `${m === 'Delivery' ? 'Dirección' : 'Mesa'}: ${lugar}` : null, nota ? `Aclaraciones: ${nota}` : null]);
};
verLugar(); dibujar();

/* --- reservas --- */
const fr = $('#f-reserva').elements, hoy = new Date();
fr.dia.min = fr.dia.value = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
fr.hora.innerHTML = Array.from({ length: 10 }, (_, i) => { const t = `${19 + (i >> 1)}:${i % 2 ? '30' : '00'}`; return `<option${t === '21:00' ? ' selected' : ''}>${t}</option>` }).join('');
$('#f-reserva').onsubmit = e => {
  e.preventDefault(); const [a, m, d] = fr.dia.value.split('-').map(Number);
  abrirWa(BAR.reservas, ['Hola, quiero reservar una mesa.', '', `Nombre: ${fr.nombre.value.trim()}`, `Personas: ${fr.personas.value}`,
    `Día: ${new Date(a, m - 1, d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}`, `Hora: ${fr.hora.value}`]);
};

/* --- eventos --- */
{
  const ahora = Date.now(), evs = EVENTOS.map(e => ({ ...e, t: new Date(e.fecha) })), futuros = evs.filter(e => +e.t + 5 * 36e5 > ahora).sort((a, b) => a.t - b.t);
  const dia = (t, anio) => t.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', ...(anio && { year: 'numeric' }) });
  const hora = t => t.getHours() + (t.getMinutes() ? ':' + String(t.getMinutes()).padStart(2, '0') : '') + ' h';
  const prox = futuros[0];
  $('#proxima').textContent = prox ? `Próxima fecha: ${prox.titulo}, ${dia(prox.t)} a las ${hora(prox.t)}.` : 'La próxima fecha se anuncia en Instagram.';
  $('#afiches').innerHTML = [...futuros, ...evs.filter(e => !futuros.includes(e)).sort((a, b) => b.t - a.t)].slice(0, 3).map(e => `<figure><img src="${src(e.foto)}" alt="Afiche: ${e.titulo}, ${dia(e.t, true)}" loading="lazy"><figcaption><strong>${e.titulo}</strong>${e.detalle}, ${dia(e.t, true)}</figcaption></figure>`).join('');
}

/* --- menú de 3 líneas (celular) --- */
const cab = $('.cabecera'), hamb = $('.hamburguesa');
const menu = si => { cab.classList.toggle('menu-abierto', si); hamb.setAttribute('aria-expanded', si); hamb.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú') };
hamb.onclick = () => menu(!cab.classList.contains('menu-abierto'));
$$('#menu a').forEach(a => a.addEventListener('click', () => menu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false) });
document.addEventListener('click', e => { if (!cab.contains(e.target)) menu(false) });

/* --- títulos que suben palabra por palabra --- */
$$('h1,.carta-titulo h2,.patio h2,.eventos h2,.reservas h2').forEach(h => {
  h.innerHTML = h.textContent.trim().split(/ /).map((p, i) => `<span class="pal${h.tagName === 'H1' && /^muro/i.test(p) ? ' destacada' : ''}"><span style="--i:${i}">${p}</span></span>`).join(' '); h.classList.add('palabras');
});

/* --- profundidad al desplazar --- */
if (!quieto) {
  const capas = [[video, .16], [$('.portada-texto'), .28]], fotoE = $('.estrella-foto'), luces = $('.luces'); let pide = false;
  const mover = () => {
    pide = false; const h = innerHeight, y = scrollY;
    if (y < h * 1.1) { capas.forEach(([e, k]) => e.style.translate = `0 ${y * k}px`); $('.portada-texto').style.opacity = y > 8 ? Math.max(0, 1 - y / (h * .75)) : '' }
    const r = fotoE.getBoundingClientRect(); if (r.top < h && r.bottom > 0) fotoE.firstElementChild.style.translate = `0 ${((r.top + r.height / 2) / h - .5) * -7}%`;
  };
  addEventListener('scroll', () => { if (!pide) { pide = true; requestAnimationFrame(mover) } }, { passive: true }); mover();
}

/* --- aparición suave --- */
$$('#pared img').forEach((i, n) => i.style.transitionDelay = n % 4 * 90 + 'ms');
const ojo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('puesto'); ojo.unobserve(e.target) } }), { threshold: .12 });
$$('.rubro ul').forEach(u => [...u.children].forEach((li, i) => { li.classList.add('entra-plato'); li.style.setProperty('--i', i) }));
$$('#afiches figure').forEach((f, i) => f.style.setProperty('--i', i));
$$('.aparece,#pared img,.palabras:not(h1),.entra-plato,#afiches figure,.rubro-titulo').forEach(e => ojo.observe(e));
