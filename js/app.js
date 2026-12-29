// Tuli: Choly marca lo que tiene y Tuli le propone recetas sin azúcar agregada ni harina de trigo.
import { buscar, clave, CATALOGO } from './ingredientes.js';
import { dibujo } from './dibujos.js';
import { RECETAS, ANTOJOS } from './recetas.js';
import { CREDITOS } from './creditos.js';

const NOMBRE = 'Choly';
const GRUPOS = [
  ['Verduras', 'zapallito,berenjena,coliflor,zapallo,acelga,espinaca,brócoli,repollo,tomate,cebolla,cebolla de verdeo,zanahoria,morrón,ajo,lechuga,rúcula,palta,perejil,albahaca'],
  ['Heladera', 'huevo,leche,yogur,queso cremoso,mozzarella,queso en fetas,queso rallado,queso crema,ricota,crema,manteca'],
  ['Carnes', 'pollo,carne picada,carne'],
  ['Frutas', 'banana,manzana,pera,frutilla,limón,naranja,durazno,arándanos,kiwi'],
  ['Alacena', 'puré de tomate,avena,lentejas,garbanzos,porotos,arvejas,aceitunas,maicena,polvo de hornear,edulcorante,cacao,canela,vainilla,nueces,semillas,chía,coco rallado'],
].map(([t, l]) => [t, l.split(',')]);
// Lo que se supone que siempre hay en su cocina.
const SIEMPRE = new Set(['sal', 'aceite', 'pimienta', 'orégano', 'agua', 'vinagre', 'pimentón', 'comino', 'nuez moscada']);
const TIPOS = [['', 'Todo'], ['c', 'Comidas'], ['d', 'Algo dulce'], ['p', 'Para picar'], ['fav', 'Mis preferidas']];

/* ---------- guardado en el celular ---------- */
const CAJON = 'tuli-1';
const e = { tengo: [], fav: [], tipo: '' };
try { const g = JSON.parse(localStorage.getItem(CAJON)); if (g) { e.tengo = (g.tengo ?? []).filter((n) => CATALOGO.has(n)); e.fav = g.fav ?? []; } } catch { /* primera vez */ }
const guardar = () => { try { localStorage.setItem(CAJON, JSON.stringify({ tengo: e.tengo, fav: e.fav })); } catch { /* sin lugar: sigue andando */ } };

/* ---------- cuentas ---------- */
const hay = (n) => SIEMPRE.has(n) || e.tengo.includes(clave(n));
export const mirar = (r) => {
  const faltan = [], tengo = [], opcionales = [];
  for (const [n, c, op, otros = []] of r.ing) {
    const cual = [n, ...otros].find(hay);
    if (cual) tengo.push([n, c, cual]); else (op ? opcionales : faltan).push([n, c, otros]);
  }
  return { faltan, tengo, opcionales, propios: tengo.filter(([, , cual]) => !SIEMPRE.has(cual)).length };
};
const orden = (l) => l.map((r) => [r, mirar(r)]).sort((a, b) => a[1].faltan.length - b[1].faltan.length || b[1].propios - a[1].propios);

/* ---------- pantallas ---------- */
const $ = (s, d = document) => d.querySelector(s), app = $('#app');
const h = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const mayus = (t) => t[0].toUpperCase() + t.slice(1);
const lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} y ${l.at(-1)}`);
const foto = (r, chica) => `img/platos/${r.f ?? r.id}${chica ? '-m' : ''}.webp`;
const tiempo = (m) => (m < 60 ? `${m} minutos` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} hora${m > 60 ? 's' : ''}`);

function tarjeta([r, m]) {
  const estado = !e.tengo.length ? '' : !m.faltan.length ? '<b class="ya">Tenés todo</b>'
    : `<b class="falta">Te falta: ${h(lista(m.faltan.map(([n]) => n)))}</b>`;
  return `<a class="receta" href="#${r.id}"><img src="${foto(r, 1)}" alt="" width="420" height="315" loading="lazy">
    <span><strong>${h(r.n)}</strong><em>Si tenés ganas de ${h(r.en)}</em>${estado}<small>${tiempo(r.min)}</small></span></a>`;
}

const vistas = {
  inicio() {
    return `<header class="banda"><h1>Hola, ${NOMBRE}</h1><p>Tocá lo que tenés en la cocina y te digo qué podés hacer.</p></header>
    <div class="cuerpo">
      ${GRUPOS.map(([t, l]) => `<section><h2>${t}</h2><div class="cosas">${l.map((n) =>
        `<button type="button" class="cosa" data-n="${h(n)}" aria-pressed="${e.tengo.includes(n)}">${dibujo(n)}<span>${h(mayus(n))}</span></button>`).join('')}</div></section>`).join('')}
      <p class="nota">Sal, aceite, orégano y pimienta no hace falta marcarlos.</p>
      <button type="button" class="segundo" id="vaciar" ${e.tengo.length ? '' : 'hidden'}>Desmarcar todo</button>
    </div>
    <div class="fijo"><a class="principal" href="#recetas" id="ver"></a></div>`;
  },
  recetas() {
    let l = RECETAS.filter((r) => (e.tipo === 'fav' ? e.fav.includes(r.id) : !e.tipo || r.t === e.tipo));
    const todas = orden(l), ya = todas.filter(([, m]) => e.tengo.length && !m.faltan.length);
    const casi = todas.filter(([, m]) => e.tengo.length && m.propios && m.faltan.length > 0 && m.faltan.length < 3);
    const resto = todas.filter((x) => !ya.includes(x) && !casi.includes(x));
    const tramo = (t, x) => (x.length ? `<section><h2>${t}</h2><div class="recetas">${x.map(tarjeta).join('')}</div></section>` : '');
    return `<header class="banda"><h1>Qué podés cocinar</h1><p>Todas sin azúcar agregada y sin harina de trigo.</p></header>
    <div class="cuerpo"><div class="fichas">${TIPOS.map(([k, t]) => `<button type="button" class="ficha" data-tipo="${k}" aria-pressed="${e.tipo === k}">${t}</button>`).join('')}</div>
      ${e.tengo.length ? '' : '<p class="aviso">Todavía no marcaste nada. <a href="#inicio">Decime qué tenés</a> y te las ordeno.</p>'}
      ${!l.length ? '<p class="aviso">Todavía no guardaste ninguna. Entrá a una receta y tocá «Guardar entre mis preferidas».</p>' : ''}
      ${tramo('Con lo que tenés', ya)}${tramo('Te falta poquito', casi)}${tramo(e.tengo.length ? 'Para otro día' : 'Todas las recetas', resto)}</div>`;
  },
  antojos() {
    return `<header class="banda"><h1>¿Qué se te antoja?</h1><p>Elegí lo que extrañás y te muestro cómo comer algo parecido.</p></header>
    <div class="cuerpo"><div class="antojos">${ANTOJOS.map(([k, t]) => { const r = RECETAS.find((x) => x.si === k);
      return `<a href="#antojo-${k}"><img src="${foto(r, 1)}" alt="" width="420" height="315"><strong>${t}</strong></a>`; }).join('')}</div></div>`;
  },
  antojo(k) {
    const t = ANTOJOS.find((a) => a[0] === k)[1];
    return `<header class="banda"><a class="volver" href="#antojos">Volver</a><h1>${t}</h1><p>Así te sacás las ganas:</p></header>
    <div class="cuerpo"><div class="recetas">${orden(RECETAS.filter((r) => r.si === k)).map(tarjeta).join('')}</div></div>`;
  },
  receta(r) {
    const m = mirar(r), c = CREDITOS[r.f ?? r.id];
    const fila = (n, cant, cl, extra = '') => `<li class="${cl}"><i>${dibujo(n)}</i><span><b>${h(mayus(n))}</b> ${h(cant)}${extra}</span></li>`;
    const marcas = e.tengo.length > 0;
    return `<article><a class="volver encima" href="#recetas">Volver</a><img class="portada" src="${foto(r)}" alt="${h(r.n)}" width="900" height="600">
    <header class="banda"><h1>${h(r.n)}</h1><p>Si tenés ganas de ${h(r.en)}</p></header>
    <div class="cuerpo">
      <p class="datos"><span>${tiempo(r.min)}</span><span>${r.por === 1 ? '1 porción' : r.por + ' porciones'}</span><span>Sin azúcar agregada</span><span>Sin harina de trigo</span></p>
      ${r.lleva ? `<p class="aviso">Lleva ${h(r.lleva)}, que también ${r.lleva.includes(' y ') || r.lleva === 'legumbres' ? 'tienen' : 'tiene'} hidratos de carbono. Servite una porción moderada.</p>` : ''}
      <button type="button" class="principal" data-cocinar>Cocinar paso a paso</button>
      <section><h2>Ingredientes</h2><ul class="ingredientes">${r.ing.map(([n, cant, op, otros = []]) => {
        const cual = [n, ...otros].find(hay), notas = [];
        if (op) notas.push('si querés');
        if (marcas && cual && cual !== n) notas.push(`usá ${cual}, que tenés`); else if (otros.length && !cual) notas.push(`o ${otros.join(', o ')}`);
        return fila(n, cant, marcas ? (cual ? 'si' : op ? '' : 'no') : '', `${notas.length ? `<small>${h(mayus(notas.join(' · ')))}</small>` : ''}${marcas && !cual && !op ? '<small class="falta">Te falta</small>' : ''}`);
      }).join('')}</ul></section>
      <section><h2>Cómo se hace</h2><ol class="pasos">${r.pasos.map((p) => { const [t, min] = [p].flat(); return `<li>${h(t)}${min ? ` <b>${tiempo(min)}</b>` : ''}</li>`; }).join('')}</ol></section>
      <section class="truco"><h2>El truco de Tuli</h2><p>${h(r.truco)}</p></section>
      <button type="button" class="segundo" data-fav aria-pressed="${e.fav.includes(r.id)}"></button>
      ${c ? `<p class="credito">Foto: ${h(c.autor)} (${h(c.lic)}). Es ilustrativa. <a href="${h(c.url)}" target="_blank" rel="noopener">Ver original</a></p>` : ''}
    </div></article>`;
  },
};

/* ---------- moverse ---------- */
let actual = null;
const alturas = {};
function ir() {
  const k = location.hash.slice(1) || 'inicio', r = RECETAS.find((x) => x.id === k), a = k.match(/^antojo-(.+)$/)?.[1];
  if (actual) alturas[actual] = scrollY;
  callar(); cerrarPasos();
  const vista = r ? 'receta' : a && ANTOJOS.some((x) => x[0] === a) ? 'antojo' : ['recetas', 'antojos'].includes(k) ? k : 'inicio';
  app.innerHTML = vista === 'receta' ? vistas.receta(r) : vistas[vista](a);
  document.body.dataset.vista = vista;
  const pestana = { receta: 'recetas', antojo: 'antojos' }[vista] ?? vista;
  document.querySelectorAll('nav a').forEach((x) => (x.hash === '#' + pestana ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
  if (vista === 'inicio') contar();
  if (r) { pintarFav(r); app.querySelector('[data-cocinar]').onclick = () => abrirPasos(r); app.querySelector('.volver').onclick = (ev) => { if (previa) { ev.preventDefault(); history.back(); } }; }
  previa = actual; actual = k;
  scrollTo(0, vista === 'receta' ? 0 : alturas[k] ?? 0);
}
let previa = null;
function contar() {
  const n = RECETAS.filter((r) => { const m = mirar(r); return m.propios && !m.faltan.length; }).length, c = e.tengo.length;
  $('#ver').textContent = !c ? 'Ver todas las recetas' : n ? `Ver recetas: ${n} para hacer ya` : 'Ver recetas';
  $('#vaciar').hidden = !c;
}
const pintarFav = (r) => { const b = $('[data-fav]'), si = e.fav.includes(r.id); b.setAttribute('aria-pressed', si); b.textContent = si ? 'Guardada en mis preferidas' : 'Guardar entre mis preferidas'; };
app.addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.n) {
    const n = b.dataset.n, si = !e.tengo.includes(n);
    e.tengo = si ? [...e.tengo, n] : e.tengo.filter((x) => x !== n);
    b.setAttribute('aria-pressed', si); guardar(); contar();
  } else if (b.id === 'vaciar') { e.tengo = []; guardar(); app.querySelectorAll('.cosa').forEach((x) => x.setAttribute('aria-pressed', false)); contar(); scrollTo(0, 0);
  } else if ('tipo' in b.dataset) { e.tipo = b.dataset.tipo; const x = $('.fichas').scrollLeft; app.innerHTML = vistas.recetas(); $('.fichas').scrollLeft = x; $(`[data-tipo="${e.tipo}"]`).focus({ preventScroll: true });
  } else if ('fav' in b.dataset) { const r = RECETAS.find((x) => x.id === actual); e.fav = e.fav.includes(r.id) ? e.fav.filter((x) => x !== r.id) : [...e.fav, r.id]; guardar(); pintarFav(r); }
});

/* ---------- paso a paso, con voz ---------- */
const caja = $('#pasos'), voz = window.speechSynthesis;
let en = null, luz = null;
function callar() { voz?.cancel(); const b = $('#leer'); if (b) b.textContent = 'Leémelo en voz alta'; }
function abrirPasos(r) {
  en = { r, k: 0 }; mostrarPaso(); caja.showModal();
  navigator.wakeLock?.request('screen').then((l) => { if (en) luz = l; else l.release(); }).catch(() => {});
}
function cerrarPasos() { if (caja.open) caja.close(); }
caja.addEventListener('close', () => { en = null; callar(); luz?.release(); luz = null; });
function mostrarPaso() {
  callar();
  const { r, k } = en, [t, min] = [r.pasos[k]].flat(), ultimo = k === r.pasos.length - 1;
  $('#cual').textContent = `Paso ${k + 1} de ${r.pasos.length}`;
  $('#avance').style.width = `${((k + 1) / r.pasos.length) * 100}%`;
  $('#texto').textContent = t; $('#cuanto').textContent = min ? `Más o menos ${tiempo(min)}` : '';
  $('#antes').disabled = !k; $('#sigue').textContent = ultimo ? 'Listo, a comer' : 'Siguiente';
  $('#leer').hidden = !voz; $('.lectura').scrollTop = 0;
}
$('#antes').onclick = () => { if (en.k) { en.k--; mostrarPaso(); } };
$('#sigue').onclick = () => { if (en.k < en.r.pasos.length - 1) { en.k++; mostrarPaso(); } else cerrarPasos(); };
$('#salir').onclick = cerrarPasos;
$('#leer').onclick = () => {
  if (voz.speaking) return callar();
  const u = new SpeechSynthesisUtterance(`${$('#texto').textContent} ${$('#cuanto').textContent}`), vs = voz.getVoices();
  u.lang = 'es-AR'; u.rate = 0.9;
  const v = vs.find((x) => /es[-_]AR/i.test(x.lang)) ?? vs.find((x) => /es[-_](419|MX|US)/i.test(x.lang)) ?? vs.find((x) => /^es/i.test(x.lang));
  if (v) u.voice = v;
  u.onend = u.onerror = () => { if (en) $('#leer').textContent = 'Leémelo en voz alta'; };
  $('#leer').textContent = 'Dejar de leer'; voz.speak(u);
};

addEventListener('hashchange', ir);
ir();
if ('serviceWorker' in navigator && /\.github\.io$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
