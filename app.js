const CFG = window.CONFIG;
const ALL = window.COMPUS;
const ACTUAL = ALL.find(c => c.actual);
const $ = s => document.querySelector(s);
const app = $("#app");
const VAPID = "BP4zfIVuPDpHFkeJ3AIGobbLfLGRHw_AgrfRsiu5E9Z5S4B4sWakKjrsDTbJrJkNa6Ou50NySB96PKhRhAazb9E";
const IC = {
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  versus: '<path d="M4 4l7 7M4 4v4M4 4h4M20 20l-7-7M20 20v-4M20 20h-4M20 4l-6 6M4 20l6-6"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

const CATS = {
  cpu: "CPU", gpu: "GPU", ia: "IA local", ram: "RAM", disco: "Disco", pantalla: "Pantalla",
  bateria: "Batería", portabilidad: "Portabilidad", conectividad: "WiFi y puertos", linux: "Linux", construccion: "Construcción",
};
const PERFILES = {
  mio:      { n: "Mi perfil", w: { cpu: 18, ram: 14, ia: 14, gpu: 12, conectividad: 10, linux: 10, pantalla: 7, bateria: 5, disco: 5, portabilidad: 3, construccion: 2 } },
  prog:     { n: "Programación", w: { cpu: 25, ram: 22, disco: 10, pantalla: 10, bateria: 10, linux: 10, conectividad: 8, portabilidad: 5 } },
  ia:       { n: "IA local", w: { ia: 40, gpu: 20, ram: 20, cpu: 10, disco: 10 } },
  gaming:   { n: "Gaming", w: { gpu: 40, cpu: 20, pantalla: 15, ram: 10, construccion: 10, disco: 5 } },
  portatil: { n: "Para llevar", w: { portabilidad: 30, bateria: 30, pantalla: 15, cpu: 15, construccion: 10 } },
  custom:   { n: "Personalizado", w: null },
};

const S = load() || { vista: "ranking", perfil: "mio", custom: { ...PERFILES.mio.w }, orden: "total", q: "", pres: "todos", superiores: false, sinSoldada: false, a: null, b: null, soloDif: false };
function load() { try { return JSON.parse(localStorage.getItem("compre-compu")); } catch { return null; } }
function save() { try { localStorage.setItem("compre-compu", JSON.stringify(S)); } catch {} }

// ---------- cálculo ----------
const pesos = () => (S.perfil === "custom" ? S.custom : PERFILES[S.perfil].w);
function total(c) {
  const w = pesos(); let s = 0, t = 0;
  for (const k in w) { s += (c.puntajes[k] || 0) * w[k]; t += w[k]; }
  return t ? Math.round(s / t) : 0;
}
const usd = c => (c.precioCLP ? c.precioCLP / CFG.clpPorUsd : null);
const valor = c => (usd(c) ? (total(c) - total(ACTUAL)) / (usd(c) / 1000) : null); // puntos de mejora por cada USD 1000
const mejora = c => Math.round(((total(c) - total(ACTUAL)) / total(ACTUAL)) * 100);
const supera = c => total(c) >= total(ACTUAL) * 1.1;
function presu(c) {
  const u = usd(c); if (u == null) return null;
  return u <= CFG.presupuesto.base ? "ok" : u <= CFG.presupuesto.maximo ? "estira" : "fuera";
}
// la de mayor puntaje que supera a la actual y entra en el tope de presupuesto
const recomendada = () => ALL.filter(c => !c.actual && supera(c) && presu(c) && presu(c) !== "fuera").sort((a, b) => total(b) - total(a))[0]?.id;
const get = (o, p) => p.split(".").reduce((x, k) => (x == null ? x : x[k]), o);

// ---------- formato ----------
const fCLP = n => (n == null ? "—" : "$" + Math.round(n).toLocaleString("es-CL"));
const fUSD = n => (n == null ? "—" : "US$ " + Math.round(n).toLocaleString("es-CL"));
const esc = s => String(s ?? "—").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
const color = v => (v >= 70 ? "var(--win)" : v >= 45 ? "var(--accent)" : v >= 25 ? "var(--gold)" : "var(--lose)");
function ring(v, size = 62) {
  const r = size / 2 - 5, C = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--soft)" stroke-width="6"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color(v)}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(C * v) / 100} ${C}"/>
  </svg><b>${v}</b></div>`;
}
const thumb = c => (c.foto ? `<div class="thumb" style="background-image:url('${esc(c.foto)}')"></div>` : `<div class="thumb">${esc(c.marca[0])}</div>`);
const soldTxt = { no: "No (slots)", parcial: "Parcial", si: "Sí, toda" };

function badges(c) {
  const out = [];
  if (c.ejemplo) out.push(`<span class="b ex">EJEMPLO</span>`);
  if (c.sinStock) out.push(`<span class="b bad">SIN STOCK</span>`);
  if (!c.actual) out.push(supera(c) ? `<span class="b ok">+${mejora(c)}% vs tu compu</span>` : `<span class="b bad">No supera tu compu</span>`);
  const p = presu(c);
  if (p) out.push({ ok: `<span class="b ok">En presupuesto</span>`, estira: `<span class="b acc">Estirando a 1200</span>`, fuera: `<span class="b bad">Fuera de presupuesto</span>` }[p]);
  if (c.ram.soldada === "si") out.push(`<span class="b bad">RAM soldada</span>`);
  else if (c.ram.soldada === "parcial") out.push(`<span class="b">RAM parcialmente soldada</span>`);
  if (c.valePena && !c.actual) out.push({ bueno: `<span class="b ok">Buen precio</span>`, justo: `<span class="b">Precio justo</span>`, caro: `<span class="b bad">Caro</span>` }[c.valePena.nivel]);
  if (c.gpu.dedicada) out.push(`<span class="b acc">${c.gpu.vramGB} GB VRAM</span>`);
  return out.join("");
}

// ---------- header ----------
function meta() {
  $("#meta").innerHTML = `<span class="pill">Dólar <b>${fCLP(CFG.clpPorUsd)}</b></span>
    <span class="pill">Presupuesto <b>US$ ${CFG.presupuesto.base}</b> → <b>${CFG.presupuesto.maximo}</b></span>
    <span class="pill"><b>${ALL.length - 1}</b> cargadas</span>`;
}
function perfilesUI() {
  return `<div class="perfiles">${Object.entries(PERFILES).map(([k, p]) =>
    `<button class="chip ${S.perfil === k ? "on" : ""} ${k === "custom" ? "ghost" : ""}" data-perfil="${k}">${p.n}</button>`).join("")}</div>`;
}

// ---------- ranking ----------
const ORDENES = {
  total: ["Mejor puntaje", (a, b) => total(b) - total(a)],
  valor: ["Mejor precio-calidad", (a, b) => (valor(b) ?? -1e9) - (valor(a) ?? -1e9)],
  precio: ["Menor precio", (a, b) => (a.precioCLP ?? 1e12) - (b.precioCLP ?? 1e12)],
  ...Object.fromEntries(Object.entries(CATS).map(([k, n]) => [k, ["Mejor " + n, (a, b) => b.puntajes[k] - a.puntajes[k]]])),
};

function lista() {
  const q = S.q.toLowerCase();
  return ALL.filter(c => !c.actual)
    .filter(c => !q || JSON.stringify([c.nombre, c.cpu.modelo, c.gpu.modelo, c.tienda]).toLowerCase().includes(q))
    .filter(c => S.pres === "todos" || (S.pres === "base" ? presu(c) === "ok" : presu(c) && presu(c) !== "fuera"))
    .filter(c => !S.superiores || supera(c))
    .filter(c => !S.sinSoldada || c.ram.soldada !== "si")
    .sort((a, b) => !!a.sinStock - !!b.sinStock || ORDENES[S.orden][1](a, b));
}

function cardPC(c, i) {
  const top = ["cpu", "gpu", "ia", "ram", "conectividad", "linux"];
  return `<article class="card pc ${supera(c) ? "" : "worse"}">
    <div class="pc-head">${thumb(c)}
      <div><div class="rank ${c.id === recomendada() ? "r1" : ""}">#${i + 1}${c.id === recomendada() ? " · RECOMENDADA" : ""}</div><h3>${esc(c.nombre)}</h3><div class="store">${esc(c.tienda)}</div></div>
      ${ring(total(c))}
    </div>
    <div class="price"><strong>${fCLP(c.precioCLP)}</strong><span>${fUSD(usd(c))}</span>${valor(c) != null ? `<span title="Puntos de mejora sobre tu compu por cada US$ 1000">· ${valor(c).toFixed(1)} pts/US$1k</span>` : ""}</div>
    <div class="badges">${badges(c)}</div>
    <div class="kv">
      <span>CPU</span><b>${esc(c.cpu.modelo)}</b><span>GPU</span><b>${esc(c.gpu.modelo)}</b>
      <span>RAM</span><b>${c.ram.gb} GB ${esc(c.ram.tipo)} · ${soldTxt[c.ram.soldada]}</b>
      <span>Pantalla</span><b>${c.pantalla.pulgadas}" ${c.pantalla.hz} Hz ${esc(c.pantalla.panel)}</b>
      <span>Peso</span><b>${c.fisico.pesoKg} kg</b>
    </div>
    <div class="bars">${top.map(k => `<div class="bar"><div>${CATS[k]}<b>${c.puntajes[k]}</b></div><i><u style="width:${c.puntajes[k]}%;background:${color(c.puntajes[k])}"></u></i></div>`).join("")}</div>
    <div class="actions">
      <button class="btn" data-ficha="${c.id}">Ver ficha</button>
      <button class="btn pri" data-vs="${c.id}">Versus vs mi compu</button>
    </div>
  </article>`;
}

function vRanking() {
  const L = lista();
  app.innerHTML = `
    <h2>Ranking</h2><p class="sub">Ordenado según el perfil elegido. La base es tu compu actual: lo que no la supera por al menos 10% aparece atenuado.</p>
    ${installEvt && !standalone() ? `<div class="card banner"><div class="ico">${ic("download")}</div><div><b>Instalá la app</b><p>Queda en tu pantalla de inicio y te avisa cuando entra una compu nueva.</p></div><button class="btn pri" data-act="install">Instalar</button></div>` : ""}
    ${perfilesUI()}
    <section class="card base">
      ${ring(total(ACTUAL), 70)}
      <div><div class="tag">Tu compu actual · la base</div><h3>${esc(ACTUAL.nombre)}</h3>
        <div class="specs">${esc(ACTUAL.cpu.modelo)} · ${ACTUAL.ram.gb} GB ${esc(ACTUAL.ram.tipo)} (${soldTxt[ACTUAL.ram.soldada].toLowerCase()} soldada) · ${esc(ACTUAL.gpu.modelo)} · WiFi ${esc(ACTUAL.conectividad.wifiChip)}</div></div>
      <button class="btn" data-ficha="actual">Ver ficha</button>
    </section>
    <div class="toolbar">
      <input type="search" id="q" placeholder="Buscar modelo, CPU, GPU, tienda…" value="${esc(S.q)}">
      <select id="orden">${Object.entries(ORDENES).map(([k, [n]]) => `<option value="${k}" ${S.orden === k ? "selected" : ""}>${n}</option>`).join("")}</select>
      <select id="pres">
        <option value="todos" ${S.pres === "todos" ? "selected" : ""}>Cualquier precio</option>
        <option value="base" ${S.pres === "base" ? "selected" : ""}>Hasta US$ ${CFG.presupuesto.base}</option>
        <option value="max" ${S.pres === "max" ? "selected" : ""}>Hasta US$ ${CFG.presupuesto.maximo}</option>
      </select>
      <label class="toggle"><input type="checkbox" id="superiores" ${S.superiores ? "checked" : ""}>Solo las que superan la mía</label>
      <label class="toggle"><input type="checkbox" id="sinSoldada" ${S.sinSoldada ? "checked" : ""}>Sin RAM toda soldada</label>
    </div>
    ${L.length ? `<div class="grid">${L.map(cardPC).join("")}</div>` : `<div class="card empty">Nada cumple los filtros. Sacá fotos en la tienda, tiralas en <b>fotos/inbox</b> y decile a Claude "cargá las compus".</div>`}`;
}

// ---------- versus ----------
const yn = v => (v ? "Sí" : "No");
// [etiqueta, ruta, dirección (+ mayor gana / - menor gana), formato, valor numérico para comparar]
const CAMPOS = [
  ["Precio y compra", [
    ["Precio", "precioCLP", "-", (v, c) => `${fCLP(v)} <small>(${fUSD(usd(c))})</small>`],
    ["Tienda", "tienda"], ["SKU", "sku"], ["¿Vale la pena?", "valePena.nivel", null, (v, c) => `${esc(v)} — ${esc(c.valePena?.nota)}`],
    ["Garantía", "extras.garantia"], ["Garantía internacional", "extras.garantiaInternacional", "+", yn],
  ]],
  ["Procesador", [
    ["Modelo", "cpu.modelo"], ["Arquitectura", "cpu.arquitectura"], ["Núcleos", "cpu.nucleos", "+"], ["Hilos", "cpu.hilos", "+"],
    ["Frecuencia máx.", "cpu.ghzMax", "+", v => `${v} GHz`], ["TDP", "cpu.tdpW", null, v => `${v} W`],
    ["Cinebench R23 multi", "cpu.r23multi", "+", v => v?.toLocaleString("es-CL")], ["Cinebench R23 single", "cpu.r23single", "+", v => v?.toLocaleString("es-CL")],
  ]],
  ["Gráficos", [
    ["GPU", "gpu.modelo"], ["Dedicada", "gpu.dedicada", "+", yn], ["VRAM", "gpu.vramGB", "+", v => (v ? `${v} GB` : "Compartida")],
    ["TGP", "gpu.tgpW", "+", v => (v ? `${v} W` : "—")], ["3DMark Time Spy", "gpu.timeSpy", "+", v => v?.toLocaleString("es-CL")],
  ]],
  ["Memoria RAM", [
    ["Capacidad", "ram.gb", "+", v => `${v} GB`], ["Tipo", "ram.tipo"], ["Velocidad", "ram.mhz", "+", v => `${v} MHz`],
    ["¿Soldada?", "ram.soldada", "+", v => soldTxt[v], v => ({ si: 0, parcial: 1, no: 2 }[v])],
    ["Slots", "ram.slots", "+"], ["Máximo soportado", "ram.maxGB", "+", v => `${v} GB`],
  ]],
  ["Almacenamiento", [
    ["Capacidad", "disco.gb", "+", v => (v >= 1024 ? `${v / 1024} TB` : `${v} GB`)], ["Tipo", "disco.tipo"],
    ["PCIe", "disco.pcie", "+", v => `Gen ${v}`], ["Slots M.2 libres", "disco.slotsLibres", "+"],
  ]],
  ["Pantalla", [
    ["Tamaño", "pantalla.pulgadas", null, v => `${v}"`], ["Resolución", "pantalla.resolucion", "+", null, v => v.split("x").reduce((a, b) => a * b, 1)],
    ["Panel", "pantalla.panel"], ["Frecuencia", "pantalla.hz", "+", v => `${v} Hz`], ["Brillo", "pantalla.nits", "+", v => `${v} nits`],
    ["Color sRGB", "pantalla.srgb", "+", v => `${v}%`], ["Mate", "pantalla.mate", null, yn], ["Táctil", "pantalla.tactil", null, yn],
  ]],
  ["Batería y físico", [
    ["Batería", "bateria.wh", "+", v => `${v} Wh`], ["Autonomía real (WiFi)", "bateria.horasReal", "+", v => `${v} h`],
    ["Peso", "fisico.pesoKg", "-", v => `${v} kg`], ["Grosor", "fisico.grosorMm", "-", v => `${v} mm`],
    ["Materiales", "fisico.materiales"], ["Cargador", "fisico.cargadorW", null, v => `${v} W`],
  ]],
  ["Conectividad", [
    ["WiFi", "conectividad.wifiGen", "+", v => `Wi-Fi ${v === 6.5 ? "6E" : v}`], ["Chip WiFi", "conectividad.wifiChip"], ["Bluetooth", "conectividad.bt", "+", null, v => parseFloat(v)],
    ["USB4 / Thunderbolt", "conectividad.usb4", "+", yn], ["Carga USB-C", "conectividad.cargaUSBC", "+", yn],
    ["HDMI", "conectividad.hdmi", "+", null, v => parseFloat(v)], ["Ethernet RJ45", "conectividad.rj45", "+", yn], ["Lector SD", "conectividad.lectorSD", "+", yn],
    ["Puertos", "conectividad.puertos", null, v => (v || []).map(esc).join("<br>")],
  ]],
  ["Extras", [
    ["Teclado", "extras.teclado"], ["Retroiluminado", "extras.retroiluminado", "+", yn], ["Numpad", "extras.numpad", null, yn],
    ["Webcam", "extras.webcam"], ["Sistema operativo", "extras.so"], ["Linux", "linux"],
  ]],
  ["Puntajes", Object.entries(CATS).map(([k, n]) => [n, "puntajes." + k, "+"])],
];

function radar(a, b) {
  const ks = Object.keys(CATS), R = 120, cx = 170, cy = 150, n = ks.length;
  const pt = (i, v) => { const ang = (Math.PI * 2 * i) / n - Math.PI / 2; return [cx + Math.cos(ang) * R * v / 100, cy + Math.sin(ang) * R * v / 100]; };
  const poly = c => ks.map((k, i) => pt(i, c.puntajes[k]).join(",")).join(" ");
  const rings = [25, 50, 75, 100].map(v => `<polygon points="${ks.map((_, i) => pt(i, v).join(",")).join(" ")}" fill="none" stroke="var(--line)"/>`).join("");
  const labels = ks.map((k, i) => { const [x, y] = pt(i, 118); return `<text x="${x}" y="${y}" font-size="10.5" font-weight="700" fill="var(--muted)" text-anchor="${x < cx - 5 ? "end" : x > cx + 5 ? "start" : "middle"}" dominant-baseline="middle">${CATS[k]}</text>`; }).join("");
  return `<svg viewBox="-45 0 430 300" width="100%" style="max-width:400px">${rings}${labels}
    <polygon points="${poly(a)}" fill="rgba(59,91,219,.18)" stroke="var(--accent)" stroke-width="2"/>
    <polygon points="${poly(b)}" fill="rgba(112,72,232,.14)" stroke="var(--base)" stroke-width="2" stroke-dasharray="${b.actual ? "5 4" : "0"}"/>
  </svg><div class="legend"><span><i style="background:var(--accent)"></i>${esc(a.nombre)}</span><span><i style="background:var(--base)"></i>${esc(b.nombre)}</span></div>`;
}

function resumen(a, b) {
  const out = [], A = `<b class="a">${esc(a.marca)} ${esc(a.modelo)}</b>`, B = `<b class="c">${esc(b.marca)} ${esc(b.modelo)}</b>`;
  const ta = total(a), tb = total(b);
  out.push(ta === tb ? `Empate en puntaje total (${ta}).` : `${ta > tb ? A : B} gana en el perfil <b>${PERFILES[S.perfil].n}</b>: ${Math.max(ta, tb)} vs ${Math.min(ta, tb)}.`);
  const ganaA = [], ganaB = [];
  for (const k in CATS) { const d = a.puntajes[k] - b.puntajes[k]; if (d >= 8) ganaA.push(CATS[k]); if (d <= -8) ganaB.push(CATS[k]); }
  if (ganaA.length) out.push(`${A} es claramente mejor en: ${ganaA.join(", ")}.`);
  if (ganaB.length) out.push(`${B} es claramente mejor en: ${ganaB.join(", ")}.`);
  if (a.precioCLP && b.precioCLP) { const d = a.precioCLP - b.precioCLP; out.push(`${d > 0 ? B : A} cuesta ${fCLP(Math.abs(d))} (${fUSD(Math.abs(d) / CFG.clpPorUsd)}) menos.`); }
  const dp = Math.round((a.fisico.pesoKg - b.fisico.pesoKg) * 1000);
  if (Math.abs(dp) >= 100) out.push(`${dp > 0 ? B : A} pesa ${Math.abs(dp)} g menos.`);
  if (a.ram.soldada !== b.ram.soldada) out.push(`RAM: ${A} ${soldTxt[a.ram.soldada].toLowerCase()} · ${B} ${soldTxt[b.ram.soldada].toLowerCase()}.`);
  if (a.gpu.vramGB !== b.gpu.vramGB) out.push(`Para IA local: ${a.gpu.vramGB > b.gpu.vramGB ? A : B} tiene ${Math.max(a.gpu.vramGB, b.gpu.vramGB)} GB de VRAM contra ${Math.min(a.gpu.vramGB, b.gpu.vramGB) || "0 (integrada)"}.`);
  return out.map(x => `<li>${x}</li>`).join("");
}

function filaVs(a, b, [label, path, dir, fmt, num]) {
  const va = get(a, path), vb = get(b, path);
  const show = (v, c) => (fmt ? fmt(v, c) : esc(v));
  if (S.soloDif && JSON.stringify(va) === JSON.stringify(vb)) return "";
  let wa = false, wb = false;
  if (dir && va != null && vb != null) {
    const n = v => (num ? num(v) : typeof v === "boolean" ? +v : +v);
    const x = n(va), y = n(vb);
    if (!isNaN(x) && !isNaN(y) && x !== y) { const aGana = dir === "+" ? x > y : x < y; wa = aGana; wb = !aGana; }
  }
  const est = (c) => (c.estimados || []).includes(path) ? `<span class="est" title="Dato estimado, no confirmado">≈</span>` : "";
  return `<tr><th>${label}</th><td class="${wa ? "win" : ""}">${show(va, a)}${est(a)}</td><td class="${wb ? "win" : ""}">${show(vb, b)}${est(b)}</td></tr>`;
}

function vVersus() {
  const otras = ALL.filter(c => !c.actual).sort(ORDENES.total[1]);
  if (!S.a || !ALL.find(c => c.id === S.a)) S.a = (otras[0] || ACTUAL).id;
  if (!S.b || !ALL.find(c => c.id === S.b)) S.b = ACTUAL.id;
  const a = ALL.find(c => c.id === S.a), b = ALL.find(c => c.id === S.b);
  const ta = total(a), tb = total(b);
  const opts = sel => ALL.map(c => `<option value="${c.id}" ${c.id === sel ? "selected" : ""}>${c.actual ? "★ Mi compu actual — " : ""}${esc(c.nombre)}${c.precioCLP ? " · " + fCLP(c.precioCLP) : ""}</option>`).join("");
  const side = (c, t, w, key) => `<div class="card side ${w ? "w" : ""}">
      <select data-side="${key}">${opts(c.id)}</select>
      <div class="big">${thumb(c)}<div><div class="crown">${w ? "★ GANADORA" : "&nbsp;"}</div><strong>${esc(c.nombre)}</strong><div class="price"><span>${fCLP(c.precioCLP)} · ${fUSD(usd(c))}</span></div></div>${ring(t)}</div>
      <div class="badges">${badges(c)}</div></div>`;
  app.innerHTML = `
    <h2>Versus</h2><p class="sub">Elegí dos compus. Cada fila marca en verde a la que gana; ≈ indica dato estimado.</p>
    ${perfilesUI()}
    <div class="vs-pick">${side(a, ta, ta > tb, "a")}<div class="vs-x">VS</div>${side(b, tb, tb > ta, "b")}</div>
    <div class="vs-mid">
      <div class="card radar">${radar(a, b)}</div>
      <div class="card summary"><h4>Resumen</h4><ul>${resumen(a, b)}</ul></div>
    </div>
    <div class="card tbl">
      <div class="tbl-head"><b>Todas las especificaciones</b><label class="toggle"><input type="checkbox" id="soloDif" ${S.soloDif ? "checked" : ""}>Mostrar solo diferencias</label></div>
      <table>${CAMPOS.map(([sec, filas]) => { const rows = filas.map(f => filaVs(a, b, f)).join(""); return rows ? `<tr class="sec"><td colspan="3">${sec}</td></tr>${rows}` : ""; }).join("")}</table>
    </div>`;
}

// ---------- pesos ----------
function vPesos() {
  const w = pesos();
  app.innerHTML = `
    <h2>Pesos del puntaje</h2><p class="sub">Cuánto importa cada categoría en el puntaje total. Al mover un control pasás al perfil "Personalizado".</p>
    ${perfilesUI()}
    <div class="card pesos">${Object.entries(CATS).map(([k, n]) => `<div class="peso">
      <label>${n}<b>${w[k] || 0}</b></label><input type="range" min="0" max="40" value="${w[k] || 0}" data-peso="${k}">
    </div>`).join("")}</div>`;
}

// ---------- ajustes: instalar + avisos ----------
let installEvt = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; render(); });
addEventListener("appinstalled", () => { installEvt = null; render(); });
async function instalar() { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); }

async function activarPush() {
  try {
    if (await Notification.requestPermission() !== "granted") throw new Error("Necesito permiso para mandarte notificaciones.");
    const reg = await navigator.serviceWorker.ready;
    const key = Uint8Array.from(atob(VAPID.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key });
    S.pushSub = JSON.stringify(sub); render();
  } catch (e) { $("#pushErr") && ($("#pushErr").textContent = "No se pudo activar: " + e.message); }
}
async function probarPush() {
  (await navigator.serviceWorker.ready).showNotification("Nueva compu: ejemplo", { body: "Así te va a llegar el aviso.", icon: "icon-192.png", badge: "icon-192.png" });
}

function pushUI() {
  if (!("PushManager" in window) || !("serviceWorker" in navigator)) return `<p>Este navegador no soporta notificaciones. Abrila desde Chrome en Android.</p>`;
  if (Notification.permission === "denied") return `<p>Bloqueaste las notificaciones. Activalas en Ajustes de Android → Apps → Chrome → Notificaciones.</p>`;
  if (!S.pushSub) return `<div class="row"><button class="btn pri" data-act="push">${ic("bell")}Activar avisos</button></div><p id="pushErr"></p>`;
  return `<p><b>Último paso:</b> copiá el código y pasáselo a Claude diciendo <i>"activá los avisos de compre-compu con este código"</i>. Se guarda como secreto en GitHub (una sola vez).</p>
    <div class="row"><button class="btn pri" data-act="copysub">${ic("copy")}<span>Copiar código</span></button><button class="btn" data-act="testpush">${ic("bell")}Probar aviso</button></div>`;
}

function vAjustes() {
  app.innerHTML = `
    <h2>Ajustes</h2><p class="sub">Instalá la app y activá los avisos de compus nuevas.</p>
    <section class="card set"><h3>Instalar app</h3>
      <p>${standalone() ? "Ya la tenés instalada." : installEvt ? "Queda como una app más, con su ícono y sin barra del navegador." : "En Chrome: menú ⋮ → “Agregar a pantalla principal” (o “Instalar app”)."}</p>
      ${!standalone() && installEvt ? `<div class="row"><button class="btn pri" data-act="install">${ic("download")}Instalar</button></div>` : ""}</section>
    <section class="card set"><h3>Avisos de compus nuevas</h3><p>Cada vez que Claude cargue una compu, te llega una notificación con el precio y el veredicto.</p>${pushUI()}</section>
    <section class="card set"><h3>Cargar una compu</h3><p>Tocá la cámara de abajo: abre Claude Code en este repo. Mandá las fotos (equipo, specs, precio) y escribí <i>"cargá esta compu"</i>.</p></section>
    <section class="card set"><h3>Datos</h3><p>Dólar: ${fCLP(CFG.clpPorUsd)} · ${esc(CFG.fechaCambio)}<br>Presupuesto: US$ ${CFG.presupuesto.base} (hasta ${CFG.presupuesto.maximo})</p></section>`;
}

// ---------- ficha ----------
function ficha(id) {
  const c = ALL.find(x => x.id === id), m = $("#modal");
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  m.innerHTML = `<div class="m-head">${thumb(c)}<div><h3>${esc(c.nombre)}</h3><div class="price"><strong>${fCLP(c.precioCLP)}</strong><span>${fUSD(usd(c))} · ${esc(c.tienda)}</span></div></div>${ring(total(c))}<button class="close" data-close>✕</button></div>
    <div class="m-body">
      <div class="badges">${badges(c)}</div>
      <div class="verd">${esc(c.veredicto)}</div>
      ${c.precioNota ? `<small style="color:var(--muted)">${esc(c.precioNota)}</small>` : ""}
      <div class="m-grid">
        <div class="box"><h5>Pros</h5><ul>${li(c.pros)}</ul></div>
        <div class="box"><h5>Contras</h5><ul>${li(c.contras)}</ul></div>
        <div class="box"><h5>¿Vale la pena?</h5><b>${esc(c.valePena?.nivel)}</b><div>${esc(c.valePena?.nota)}</div></div>
        <div class="box"><h5>Linux (Kubuntu)</h5>${esc(c.linux)}</div>
      </div>
      <div class="bars">${Object.entries(CATS).map(([k, n]) => `<div class="bar"><div>${n}<b>${c.puntajes[k]}</b></div><i><u style="width:${c.puntajes[k]}%;background:${color(c.puntajes[k])}"></u></i></div>`).join("")}</div>
      <table>${CAMPOS.filter(([s]) => s !== "Puntajes").map(([sec, filas]) => `<tr class="sec"><td colspan="2">${sec}</td></tr>` + filas.map(([l, p, , f]) => {
        const v = get(c, p); return `<tr><th>${l}</th><td>${f ? f(v, c) : esc(v)}${(c.estimados || []).includes(p) ? `<span class="est" title="Dato estimado">≈</span>` : ""}</td></tr>`;
      }).join("")).join("")}</table>
      <div class="box"><h5>Fuentes</h5><ul>${(c.fuentes || []).map(f => `<li>${f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.t)}</a>` : esc(f.t)}</li>`).join("")}</ul></div>
    </div>`;
  m.showModal();
}

// ---------- eventos ----------
function render() {
  document.querySelectorAll("#nav [data-v]").forEach(b => b.classList.toggle("on", b.dataset.v === S.vista));
  ({ ranking: vRanking, versus: vVersus, pesos: vPesos, ajustes: vAjustes }[S.vista] || vRanking)();
  meta(); save();
}
document.querySelectorAll("#nav [data-ic]").forEach(b => b.insertAdjacentHTML("afterbegin", ic(b.dataset.ic)));
$("#nav").onclick = e => { const b = e.target.closest("[data-v]"); if (b) { S.vista = b.dataset.v; render(); scrollTo(0, 0); } };
document.addEventListener("click", e => {
  const t = e.target.closest("[data-perfil],[data-ficha],[data-vs],[data-close],[data-act]"); if (!t) return;
  const act = t.dataset.act;
  if (act === "install") instalar();
  else if (act === "push") activarPush();
  else if (act === "testpush") probarPush();
  else if (act === "copysub") navigator.clipboard.writeText(S.pushSub).then(() => { t.querySelector("span").textContent = "¡Copiado!"; });
  else if (t.dataset.perfil) { S.perfil = t.dataset.perfil; render(); }
  else if (t.dataset.ficha) ficha(t.dataset.ficha);
  else if (t.dataset.vs) { S.a = t.dataset.vs; S.b = ACTUAL.id; S.vista = "versus"; render(); scrollTo(0, 0); }
  else if (t.hasAttribute("data-close")) $("#modal").close();
});
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.close(); });
app.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "q") { S.q = t.value; const pos = t.selectionStart; render(); const q = $("#q"); q.focus(); q.setSelectionRange(pos, pos); }
  else if (t.dataset.peso) {
    if (S.perfil !== "custom") { S.custom = { ...pesos() }; S.perfil = "custom"; document.querySelectorAll("[data-perfil]").forEach(b => b.classList.toggle("on", b.dataset.perfil === "custom")); }
    S.custom[t.dataset.peso] = +t.value; t.previousElementSibling.querySelector("b").textContent = t.value; save();
  }
});
app.addEventListener("change", e => {
  const t = e.target;
  if (["orden", "pres"].includes(t.id)) S[t.id] = t.value;
  else if (["superiores", "sinSoldada", "soloDif"].includes(t.id)) S[t.id] = t.checked;
  else if (t.dataset.side) S[t.dataset.side] = t.value;
  else return;
  render();
});
render();
// Desde la notificación: #ficha=<id> abre la ficha de la compu nueva
const deep = location.hash.match(/^#ficha=(.+)/);
if (deep && ALL.find(c => c.id === deep[1])) { S.vista = "ranking"; render(); ficha(deep[1]); history.replaceState(null, "", location.pathname); }
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
