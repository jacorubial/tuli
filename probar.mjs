// node probar.mjs: revisa que cada receta tenga foto, pasos, y que no lleve azúcar ni harina de trigo.
import assert from 'node:assert/strict'; import { existsSync } from 'node:fs';
import { RECETAS, ANTOJOS } from './js/recetas.js'; import { CREDITOS } from './js/creditos.js'; import { CATALOGO, buscar, tiene } from './js/ingredientes.js';
const PROHIBIDO = /^(azúcar|miel|dulce de leche|leche condensada|mermelada|harina|harina leudante|pan.*|fideos.*|galletitas.*|chocolate|granola)$/;
const app = (await import('node:fs')).readFileSync('js/app.js', 'utf8'), fallas = [];
const ids = new Set();
const marcables = new Set(app.match(/const GRUPOS[\s\S]*?\]\.map/)[0].match(/'[^']+'/g).flatMap((s) => s.slice(1, -1).split(',')).concat(app.match(/SIEMPRE = new Set\(\[(.*?)\]/)[1].match(/[^', ][^',]*/g)));
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
for (const r of RECETAS) {
  const f = r.f ?? r.id, no = (x) => fallas.push(`${r.id}: ${x}`);
  if (ids.has(r.id)) no('id repetido'); ids.add(r.id);
  for (const s of ['', '-m']) if (!existsSync(`img/platos/${f}${s}.webp`)) no('sin foto');
  if (!CREDITOS[f]?.autor) no('sin crédito');
  if (r.pasos.length < 3) no('pocos pasos'); if (!ANTOJOS.some((a) => a[0] === r.si)) no('antojo'); if (!/^[cdp]$/.test(r.t)) no('tipo');
  const texto = norm(r.pasos.flat().join(' '));
  for (const [n, c, , o = []] of r.ing) { assert(c); for (const x of [n, ...o]) { if (!CATALOGO.has(x)) no('no está en catálogo ' + x); if (PROHIBIDO.test(x) || (tiene(x, 'g') && x !== 'avena')) no('prohibido ' + x); if (!marcables.has(x)) no('no se puede marcar ' + x); }
    if (![n, ...n.split(' ')].some((w) => w.length > 2 && texto.includes(norm(w).slice(0, 5)))) no('ningún paso nombra ' + n); }
}
for (const [k] of ANTOJOS) assert(RECETAS.some((r) => r.si === k), k);
const usados = new Set(RECETAS.flatMap((r) => r.ing.flatMap(([n, , , o = []]) => [n, ...o])));
console.log('Marcables sin receta:', [...marcables].filter((m) => CATALOGO.has(m) && !usados.has(m)).join(', ') || 'ninguno');
console.log(RECETAS.length, 'recetas'); if (fallas.length) { console.log(fallas.join('\n')); process.exit(1); } console.log('Todo bien');
