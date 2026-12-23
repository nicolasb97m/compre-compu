// Precios de notebooks en Chile desde la API pública de SoloTodo. Node 18+, sin dependencias.
//   node scripts/solotodo.mjs precios   → actualiza dólar, historial y otrasTiendas en data/compus.js; deja avisos de bajas en avisos.json
//   node scripts/solotodo.mjs ofertas   → deja en data/ofertas.json las notebooks en Chile que podrían superar a las cargadas (las lee el cazador de Claude, que no tiene acceso a SoloTodo)
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "data/compus.js";
const API = "https://publicapi.solotodo.com";
const TIENDAS = {
  "www.falabella.com": "Falabella", "www.paris.cl": "Paris", "simple.ripley.cl": "Ripley", "tienda.travel.cl": "Travel Tienda",
  "www.hites.com": "Hites", "www.mercadolibre.cl": "MercadoLibre", "www.pcfactory.cl": "PC Factory", "www.lider.cl": "Lider",
  "www.apple.com": "Apple", "www.abcdin.cl": "Abcdin", "www.lapolar.cl": "La Polar", "www.spdigital.cl": "SP Digital",
};
const get = async u => { const r = await fetch(u, { headers: { "User-Agent": "compre-compu" } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.json(); };
// eval de nuestro propio data/compus.js (código del repo, no de afuera): es JS, no JSON
const load = src => { const window = {}; eval(src); return window; };
const fCLP = n => "$" + Math.round(n).toLocaleString("es-CL");
const hoy = new Date().toISOString().slice(0, 10);

// Reemplaza (o agrega debajo del id) la línea `clave: valor` de una compu, sin tocar el resto del archivo.
export function setCampo(src, id, clave, valor, comentario = "") {
  const i = src.indexOf(`id: "${id}"`), j = src.indexOf("\n  },", i);
  const linea = `\n    ${clave}: ${JSON.stringify(valor)},${comentario && " // " + comentario}`;
  const re = new RegExp(`\\n    ${clave}: .*`);
  const bloque = src.slice(i, j);
  return src.slice(0, i) + (re.test(bloque) ? bloque.replace(re, () => linea) : bloque.replace("\n", () => linea + "\n")) + src.slice(j);
}

// Historial (mínimo semanal entre tiendas, 6 meses) y precio de hoy por tienda, de menor a mayor
async function preciosDe(pids) {
  const desde = new Date(Date.now() - 183 * 864e5).toISOString().slice(0, 10), dia = {}, ahora = {};
  for (const pid of pids) {
    for (const { entity: e, pricing_history: h } of await get(`${API}/products/${pid}/pricing_history/?timestamp_after=${desde}T00:00:00Z&exclude_unavailable=1`)) {
      for (const r of h) if (r.is_available) { const d = r.timestamp.slice(0, 10), p = +r.offer_price; dia[d] = Math.min(dia[d] ?? Infinity, p); }
      const a = e.active_registry, host = new URL(e.external_url).host, t = TIENDAS[host] || host;
      if (a?.is_available) ahora[t] = Math.min(ahora[t] ?? Infinity, +a.offer_price);
    }
  }
  const semana = {}; // clave: lunes de cada semana
  for (const d of Object.keys(dia).sort()) {
    const t = new Date(d); t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7)); const k = t.toISOString().slice(0, 10);
    if (!semana[k] || dia[d] < semana[k][1]) semana[k] = [d, dia[d]];
  }
  return { historial: Object.values(semana), otras: Object.fromEntries(Object.entries(ahora).sort((a, b) => a[1] - b[1])) };
}

async function precios() {
  let src = readFileSync(FILE, "utf8");
  const { CONFIG, COMPUS } = load(src);
  const avisos = [];

  const clp = (await get("https://cl.dolarapi.com/v1/cotizaciones/usd")).venta;
  const ars = (await get("https://dolarapi.com/v1/dolares/bolsa")).venta;
  src = src.replace(/clpPorUsd: [\d.]+/, `clpPorUsd: ${clp}`).replace(/fechaCambio: ".*?"/, `fechaCambio: "${hoy} (cl.dolarapi.com)"`)
    .replace(/arsPorUsd: [\d.]+/, `arsPorUsd: ${ars}`).replace(/fechaArs: ".*?"/, `fechaArs: "${hoy} (dólar MEP, dolarapi.com)"`);

  for (const c of COMPUS.filter(c => c.solotodo?.length)) {
    const { historial, otras } = await preciosDe(c.solotodo);
    const antes = Math.min(...Object.values(c.otrasTiendas || {})), despues = Math.min(...Object.values(otras));
    if (isFinite(antes) && despues <= antes * 0.97)
      avisos.push({ id: c.id, title: `Bajó: ${c.nombre}`, body: `${Object.keys(otras)[0]} ${fCLP(despues)} (antes ${fCLP(antes)}, −${Math.round((1 - despues / antes) * 100)}%)` });
    if (historial.length) src = setCampo(src, c.id, "historial", historial, "mínimo semanal entre tiendas chilenas (SoloTodo)");
    src = setCampo(src, c.id, "otrasTiendas", otras, `precio hoy, SoloTodo ${hoy}`);
  }
  writeFileSync(FILE, src);
  writeFileSync("avisos.json", JSON.stringify(avisos));
  console.log(`Dólar ${clp} CLP / ${ars} ARS · ${avisos.length} baja(s)`);
}

async function ofertas() {
  const { CONFIG, COMPUS } = load(readFileSync(FILE, "utf8"));
  const cargadas = new Set(COMPUS.flatMap(c => c.solotodo || []));
  const tope = CONFIG.presupuesto.maximo * CONFIG.clpPorUsd;
  const todas = [];
  for (let page = 1; ; page++) {
    const d = await get(`${API}/categories/1/browse/?page_size=200&page=${page}`);
    for (const b of d.results) for (const e of b.product_entries) todas.push(e);
    if (page * 200 >= d.count) break;
  }
  const lista = todas.map(({ product: p, metadata: m }) => ({ p, s: p.specs, clp: +m.prices_per_currency[0].offer_price }))
    .filter(({ p, s, clp }) => clp <= tope && !cargadas.has(p.id) && ((s.dedicated_video_card_memory_value || 0) >= 6144 || (/apple/i.test(p.brand.name) && s.ram_quantity_value >= 24576)))
    .sort((a, b) => (b.s.dedicated_video_card_speed_score || b.s.processor_gpu_speed_score || 0) - (a.s.dedicated_video_card_speed_score || a.s.processor_gpu_speed_score || 0) || a.clp - b.clp)
    .slice(0, 20)
    .map(({ p, s, clp }) => ({ solotodo: p.id, nombre: p.name, clp, usd: Math.round(clp / CONFIG.clpPorUsd), cpu: s.processor_unicode, cpuScore: s.processor_speed_score,
      gpu: s.dedicated_video_card_unicode || s.processor_gpu_unicode, gpuScore: s.dedicated_video_card_speed_score || s.processor_gpu_speed_score, ram: s.pretty_ram, wifi: s.wifi_card_unicode,
      url: `https://www.solotodo.cl/products/${p.id}` }));
  for (const o of lista) { const { historial, otras } = await preciosDe([o.solotodo]); o.otrasTiendas = otras; o.historial = historial; }
  writeFileSync("data/ofertas.json", JSON.stringify({ fecha: hoy, ofertas: lista }, null, 1));
  console.log(`${todas.length} notebooks revisadas · ${lista.length} candidatas en data/ofertas.json`);
}

if (process.argv[1]?.endsWith("solotodo.mjs")) await ({ precios, ofertas }[process.argv[2]] || (() => { throw new Error("Uso: precios | ofertas"); }))();
