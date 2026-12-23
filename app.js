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
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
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

const S = { vista: "ranking", perfil: "mio", custom: { ...PERFILES.mio.w }, orden: "total", q: "", pres: "todos", superiores: false, sinSoldada: false, soloFav: false, a: null, b: null, soloDif: false, mias: {}, compra: {}, tiendaId: null, ...load() };
function load() { try { return JSON.parse(localStorage.getItem("compre-compu")); } catch { return null; } }
function save() { try { localStorage.setItem("compre-compu", JSON.stringify(S)); } catch {} }
// lo tuyo de cada compu (favorita, notas, checklist de tienda, precio que viste en el cartel); vive solo en este celu
const mia = id => (S.mias[id] ||= { checks: {} });
const fav = c => S.mias[c.id]?.fav;

// ---------- cálculo ----------
const pesos = () => (S.perfil === "custom" ? S.custom : PERFILES[S.perfil].w);
function total(c) {
  const w = pesos(); let s = 0, t = 0;
  for (const k in w) { s += (c.puntajes[k] || 0) * w[k]; t += w[k]; }
  return t ? Math.round(s / t) : 0;
}
const usd = c => (c.precioCLP ? c.precioCLP / CFG.clpPorUsd : null);

// ---------- costo real: lo que sale de tu bolsillo en dólares, según cómo pagues, + ARCA al volver ----------
const CP = () => ({ ...CFG.compra, ...S.compra });
const arca = u => (CP().arca ? Math.max(0, u - CP().franquicia) * CP().tasaArca / 100 : 0);
function medios(clp) {
  const k = CP(), u = clp / CFG.clpPorUsd;
  return [
    ["Efectivo: dólares cambiados a pesos chilenos", clp / k.cambioEfectivo],
    ["Tarjeta argentina, pagando el resumen con dólares", u],
    [`Tarjeta argentina, pagando en pesos (+${k.percepcion}% percepción)`, u * (1 + k.percepcion / 100)],
  ];
}
function costoDe(clp) { const u = Math.min(...medios(clp).map(m => m[1])); return u + arca(u); }
const costoReal = c => (c.precioCLP ? costoDe(c.precioCLP) : null);
const arUSD = c => (c.precioAR?.ars ? c.precioAR.ars / CFG.arsPorUsd : null);
const ahorroAR = c => (arUSD(c) && costoReal(c) ? arUSD(c) - costoReal(c) : null);

// ---------- qué IA corre: un LLM va tan rápido como el ancho de banda de la memoria donde vive ----------
// Modelos en Q4. 1 GB de VRAM queda para el contexto; 6 GB de RAM para el sistema + IDE. En Mac la GPU usa ~70% de la memoria unificada.
const MODELOS = [["3B", 2, "Llama 3.2 3B, Phi-4 mini"], ["7–8B", 4.9, "Qwen 2.5 7B, Llama 3.1 8B"], ["14B", 9, "Qwen 2.5 14B, Phi-4"], ["32B", 19.5, "Qwen 2.5 Coder 32B"], ["70B", 40, "Llama 3.3 70B"]];
function iaCorre(c) {
  const mac = c.marca === "Apple", vram = mac ? c.ram.gb * 0.7 : c.gpu.vramGB, libre = mac ? 0 : c.ram.gb - 6;
  const bwRam = (c.ram.mhz * 16) / 1000; // doble canal
  return MODELOS.map(([n, gb, ej]) => {
    const g = Math.min(gb, Math.max(0, vram - 1)), r = gb - g;
    if (r > libre + 0.01) return { n, ej, modo: "no" };
    return { n, ej, modo: !r ? "gpu" : g ? "mixto" : "cpu", tps: Math.round(0.8 / ((g ? g / c.gpu.anchoGBs : 0) + r / bwRam)) };
  });
}
const VEL = t => (t >= 20 ? ["fluido", "ok"] : t >= 8 ? ["usable", "acc"] : ["lento", ""]);
const iaCelda = m => (m.modo === "no" ? `<span class="b bad">No entra</span>` : `<span class="b ${VEL(m.tps)[1]}">~${m.tps} tok/s · ${VEL(m.tps)[0]}</span> <small>${{ gpu: "en GPU", mixto: "GPU + RAM", cpu: "en CPU" }[m.modo]}</small>`);
function iaTxt(c) {
  const x = iaCorre(c), g = x.filter(m => m.modo === "gpu").pop(), max = x.filter(m => m.modo !== "no").pop();
  return (g ? `${g.n} rápido (~${g.tps} tok/s)` : "Nada en GPU") + (max && max !== g ? ` · ${max.n} lento` : "");
}

const valor = c => (costoReal(c) ? (total(c) - total(ACTUAL)) / (costoReal(c) / 1000) : null); // puntos de mejora por cada USD 1000 de costo real
const mejora = c => Math.round(((total(c) - total(ACTUAL)) / total(ACTUAL)) * 100);
const supera = c => total(c) >= total(ACTUAL) * 1.1;
function presu(c) {
  const u = costoReal(c); if (u == null) return null;
  return u <= CFG.presupuesto.base ? "ok" : u <= CFG.presupuesto.maximo ? "estira" : "fuera";
}
// la de mayor puntaje que supera a la actual y entra en el tope de presupuesto
const recomendada = () => ALL.filter(c => !c.actual && supera(c) && presu(c) && presu(c) !== "fuera").sort((a, b) => total(b) - total(a))[0]?.id;
const get = (o, p) => p.split(".").reduce((x, k) => (x == null ? x : x[k]), o);

// ---------- formato ----------
const fCLP = n => (n == null ? "—" : "$" + Math.round(n).toLocaleString("es-CL"));
const fUSD = n => (n == null ? "—" : "US$ " + Math.round(n).toLocaleString("es-CL"));
const fARS = n => (n == null ? "—" : "AR$ " + Math.round(n).toLocaleString("es-AR"));
const corto = c => { const [a, b] = c.nombre.split(" · "); return a.split(" ")[1] + (b ? " " + b.split(" ").slice(0, 2).join(" ") : ""); };
const starBtn = c => `<button class="star ${fav(c) ? "on" : ""}" data-fav="${c.id}" aria-label="Favorita" title="Favorita">${ic("star")}</button>`;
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
  const ah = ahorroAR(c);
  if (ah != null) out.push(ah > 0 ? `<span class="b ok">Ahorrás ${fUSD(ah)} vs Argentina</span>` : `<span class="b bad">En Argentina sale ${fUSD(-ah)} menos</span>`);
  return out.join("");
}

// ---------- gráficos ----------
function scatter(L) {
  const pts = L.filter(costoReal); if (pts.length < 2) return "";
  const W = 420, H = 290, m = { l: 26, r: 10, t: 18, b: 30 }, P = CFG.presupuesto, meta = total(ACTUAL) * 1.1;
  const xs = pts.map(costoReal), ys = pts.map(total).concat(meta);
  const x0 = Math.min(...xs, P.base) - 80, x1 = Math.max(...xs, P.maximo) + 80;
  const y0 = Math.max(0, Math.floor(Math.min(...ys) / 5) * 5 - 5), y1 = Math.min(100, Math.ceil(Math.max(...ys) / 5) * 5 + 5);
  const X = v => m.l + ((v - x0) / (x1 - x0)) * (W - m.l - m.r), Y = v => H - m.b - ((v - y0) / (y1 - y0)) * (H - m.t - m.b);
  const xt = []; for (let v = Math.ceil(x0 / 200) * 200; v <= x1; v += 200) xt.push(v);
  const yt = []; for (let v = y0; v <= y1; v += 5) yt.push(v);
  const rec = recomendada();
  return `<section class="card chart"><div class="chart-h"><b>Puntaje vs costo real</b><span>Arriba a la izquierda = más compu por menos plata. Tocá un punto para ver la ficha.</span></div>
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Puntaje de cada compu contra su costo real en dólares">
      ${yt.map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/><text x="${m.l - 6}" y="${Y(v)}" class="ax" text-anchor="end" dominant-baseline="middle">${v}</text>`).join("")}
      ${xt.map(v => `<text x="${X(v)}" y="${H - m.b + 16}" class="ax" text-anchor="middle">${v}</text>`).join("")}
      <text x="${W - m.r}" y="${H - 2}" class="ax" text-anchor="end">US$ costo real</text>
      <rect x="${X(P.maximo)}" y="${m.t}" width="${W - m.r - X(P.maximo)}" height="${H - m.t - m.b}" class="zona"/>
      ${[[P.base, "US$ " + P.base], [P.maximo, "Tope " + P.maximo]].map(([v, t]) => `<line x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}" class="ref"/><text x="${X(v) + 4}" y="${m.t + 8}" class="lbl">${t}</text>`).join("")}
      <line x1="${m.l}" x2="${W - m.r}" y1="${Y(meta)}" y2="${Y(meta)}" class="ref base"/><text x="${m.l + 4}" y="${Y(meta) - 5}" class="lbl base">Tu compu +10% (mínimo)</text>
      ${pts.map((c, i) => { const x = X(costoReal(c)), y = Y(total(c)), up = i % 2 === 0;
        return `<g class="dot ${supera(c) ? "" : "no"} ${c.id === rec ? "rec" : ""}" data-ficha="${c.id}"><title>${esc(c.nombre)}: ${total(c)} pts · ${fUSD(costoReal(c))}</title>
          <circle cx="${x}" cy="${y}" r="16" fill="transparent"/><circle cx="${x}" cy="${y}" r="6"/>
          <text x="${x}" y="${up ? y - 11 : y + 19}" text-anchor="middle" class="lbl">${esc(corto(c))}${c.id === rec ? " ★" : ""}</text></g>`; }).join("")}
    </svg></section>`;
}

function historialSVG(c) {
  const h = c.historial; if (!h || h.length < 2) return "";
  const W = 340, H = 150, m = { l: 4, r: 4, t: 20, b: 22 }, vs = h.map(p => p[1]);
  const lo = Math.min(...vs), hi = Math.max(...vs, c.precioCLP || 0), pad = (hi - lo) * 0.12 || 1;
  const t0 = Date.parse(h[0][0]), t1 = Date.parse(h.at(-1)[0]);
  const X = d => m.l + ((Date.parse(d) - t0) / (t1 - t0)) * (W - m.l - m.r), Y = v => m.t + ((hi + pad - v) / (hi - lo + 2 * pad)) * (H - m.t - m.b);
  const iMin = vs.indexOf(lo), mes = d => new Date(d + "T12:00").toLocaleDateString("es-AR", { month: "short", year: "2-digit" });
  const hoy = c.precioCLP, dif = hoy ? Math.round((hoy / lo - 1) * 100) : null;
  const juicio = hoy == null ? "" : dif <= 3 ? `<b class="ok">Está en su mínimo de los últimos meses.</b>` : `El mínimo fue <b>${fCLP(lo)}</b> (${mes(h[iMin][0])}): este precio está <b>${dif}% arriba</b>.`;
  return `<div class="box"><h5>Historial de precio en Chile</h5><p class="hj">${juicio}</p>
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Precio más bajo por semana en tiendas chilenas">
      ${hoy ? `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(hoy)}" y2="${Y(hoy)}" class="ref"/><text x="${W - m.r}" y="${Y(hoy) - 5}" text-anchor="end" class="lbl">Este precio ${fCLP(hoy)}</text>` : ""}
      <polyline points="${h.map(p => X(p[0]) + "," + Y(p[1])).join(" ")}" class="linea"/>
      ${h.map(p => `<g class="pt"><title>${p[0]}: ${fCLP(p[1])}</title><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="9" fill="transparent"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="2.5"/></g>`).join("")}
      <text x="${X(h[iMin][0])}" y="${Y(lo) + 15}" text-anchor="middle" class="lbl">mín ${fCLP(lo)}</text>
      <text x="${m.l}" y="${H - 4}" class="ax">${mes(h[0][0])}</text><text x="${W - m.r}" y="${H - 4}" class="ax" text-anchor="end">${mes(h.at(-1)[0])}</text>
    </svg><small class="mut">Precio más bajo de cada semana entre todas las tiendas chilenas (SoloTodo).</small></div>`;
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
  precio: ["Menor costo real", (a, b) => (costoReal(a) ?? 1e12) - (costoReal(b) ?? 1e12)],
  ahorro: ["Más ahorro vs Argentina", (a, b) => (ahorroAR(b) ?? -1e9) - (ahorroAR(a) ?? -1e9)],
  ...Object.fromEntries(Object.entries(CATS).map(([k, n]) => [k, ["Mejor " + n, (a, b) => b.puntajes[k] - a.puntajes[k]]])),
};

function lista() {
  const q = S.q.toLowerCase();
  return ALL.filter(c => !c.actual)
    .filter(c => !q || JSON.stringify([c.nombre, c.cpu.modelo, c.gpu.modelo, c.tienda]).toLowerCase().includes(q))
    .filter(c => S.pres === "todos" || (S.pres === "base" ? presu(c) === "ok" : presu(c) && presu(c) !== "fuera"))
    .filter(c => !S.superiores || supera(c))
    .filter(c => !S.sinSoldada || c.ram.soldada !== "si")
    .filter(c => !S.soloFav || fav(c))
    .sort((a, b) => !!a.sinStock - !!b.sinStock || ORDENES[S.orden][1](a, b));
}

function cardPC(c, i) {
  const top = ["cpu", "gpu", "ia", "ram", "conectividad", "linux"];
  return `<article class="card pc ${supera(c) ? "" : "worse"}">
    <div class="pc-head">${thumb(c)}
      <div><div class="rank ${c.id === recomendada() ? "r1" : ""}">#${i + 1}${c.id === recomendada() ? " · RECOMENDADA" : ""}</div><h3>${esc(c.nombre)}</h3><div class="store">${esc(c.tienda)}</div></div>
      ${ring(total(c))}
    </div>
    <div class="price"><strong>${fCLP(c.precioCLP)}</strong><span>${fUSD(usd(c))}</span></div>
    ${costoReal(c) ? `<div class="real">Costo real <b>${fUSD(costoReal(c))}</b>${valor(c) != null ? ` · <span title="Puntos de mejora sobre tu compu por cada US$ 1000">${valor(c).toFixed(1)} pts/US$1k</span>` : ""}</div>` : ""}
    <div class="badges">${badges(c)}</div>
    ${S.mias[c.id]?.nota ? `<div class="nota">“${esc(S.mias[c.id].nota)}”</div>` : ""}
    <div class="kv">
      <span>CPU</span><b>${esc(c.cpu.modelo)}</b><span>GPU</span><b>${esc(c.gpu.modelo)}</b>
      <span>IA local</span><b>${esc(iaTxt(c))}</b>
      <span>RAM</span><b>${c.ram.gb} GB ${esc(c.ram.tipo)} · ${soldTxt[c.ram.soldada]}</b>
      <span>Pantalla</span><b>${c.pantalla.pulgadas}" ${c.pantalla.hz} Hz ${esc(c.pantalla.panel)}</b>
      <span>Peso</span><b>${c.fisico.pesoKg} kg</b>
    </div>
    <div class="bars">${top.map(k => `<div class="bar"><div>${CATS[k]}<b>${c.puntajes[k]}</b></div><i><u style="width:${c.puntajes[k]}%;background:${color(c.puntajes[k])}"></u></i></div>`).join("")}</div>
    <div class="actions">
      ${starBtn(c)}<button class="btn" data-ficha="${c.id}">Ver ficha</button>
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
      <label class="toggle"><input type="checkbox" id="soloFav" ${S.soloFav ? "checked" : ""}>★ Solo favoritas</label>
    </div>
    ${scatter(L)}
    ${L.length ? `<div class="grid">${L.map(cardPC).join("")}</div>` : `<div class="card empty">Nada cumple los filtros. Sacá fotos en la tienda, tiralas en <b>fotos/inbox</b> y decile a Claude "cargá las compus".</div>`}`;
}

// ---------- versus ----------
const yn = v => (v ? "Sí" : "No");
// [etiqueta, ruta, dirección (+ mayor gana / - menor gana), formato, valor numérico para comparar]
const CAMPOS = [
  ["Precio y compra", [
    ["Precio", "precioCLP", "-", (v, c) => `${fCLP(v)} <small>(${fUSD(usd(c))})</small>`],
    ["Costo real", "precioCLP", "-", (v, c) => fUSD(costoReal(c))],
    ["En Argentina", "precioAR.ars", null, (v, c) => (v ? `${fUSD(arUSD(c))} <small>(${fARS(v)})</small>` : "—")],
    ["Más barata hoy en Chile", "otrasTiendas", null, v => (v && Object.keys(v).length ? Object.entries(v).slice(0, 3).map(([t, p]) => `${esc(t)} ${fCLP(p)}`).join("<br>") : "—")],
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
  ["IA local (≈ estimado)", MODELOS.map(([n], i) => [n, "id", "+", (v, c) => iaCelda(iaCorre(c)[i]), (v, c) => iaCorre(c)[i].tps ?? 0])],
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
  if (iaTxt(a) !== iaTxt(b)) out.push(`IA local: ${A} corre ${iaTxt(a)}; ${B} corre ${iaTxt(b)}.`);
  if (costoReal(a) && costoReal(b)) out.push(`Costo real: ${A} ${fUSD(costoReal(a))} · ${B} ${fUSD(costoReal(b))}.`);
  return out.map(x => `<li>${x}</li>`).join("");
}

function filaVs(a, b, [label, path, dir, fmt, num]) {
  const va = get(a, path), vb = get(b, path);
  const show = (v, c) => (fmt ? fmt(v, c) : esc(v));
  if (S.soloDif && JSON.stringify(va) === JSON.stringify(vb)) return "";
  let wa = false, wb = false;
  if (dir && va != null && vb != null) {
    const n = (v, c) => (num ? num(v, c) : +v);
    const x = n(va, a), y = n(vb, b);
    if (!isNaN(x) && !isNaN(y) && x !== y) { const aGana = dir === "+" ? x > y : x < y; wa = aGana; wb = !aGana; }
  }
  const est = (c) => (c.estimados || []).includes(path) ? `<span class="est" title="Dato estimado, no confirmado">≈</span>` : "";
  return `<tr><th>${label}</th><td class="${wa ? "win" : ""}">${show(va, a)}${est(a)}</td><td class="${wb ? "win" : ""}">${show(vb, b)}${est(b)}</td></tr>`;
}

function vVersus() {
  const otras = ALL.filter(c => !c.actual).sort(ORDENES.total[1]);
  if (!S.a || !ALL.find(c => c.id === S.a)) S.a = recomendada() || (otras[0] || ACTUAL).id;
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

// ---------- pesos (dentro de Ajustes) ----------
function pesosUI() {
  const w = pesos();
  return `<section class="card set"><h3>Pesos del puntaje</h3><p>Cuánto importa cada categoría en el puntaje total. Al mover un control pasás al perfil "Personalizado".</p>
    ${perfilesUI()}
    <div class="pesos">${Object.entries(CATS).map(([k, n]) => `<div class="peso">
      <label>${n}<b>${w[k] || 0}</b></label><input type="range" min="0" max="40" value="${w[k] || 0}" data-peso="${k}">
    </div>`).join("")}</div></section>`;
}

// ---------- modo tienda ----------
const CHECK = c => [
  ["Que sea la que investigamos", [
    `La etiqueta de abajo dice ${c.sku}`,
    `El cartel dice ${c.gpu.modelo}${c.gpu.dedicada ? ` ${c.gpu.vramGB} GB` : ""}, ${c.ram.gb} GB de RAM y ${c.disco.gb >= 1024 ? c.disco.gb / 1024 + " TB" : c.disco.gb + " GB"} de disco`,
    `Viene con el cargador (${c.fisico.cargadorW} W)`,
  ]],
  ["Probala ahí", [
    "Teclado: ¿tiene ñ? ¿Te resulta cómodo para escribir un rato?",
    "Pantalla en blanco y en negro: sin píxeles muertos, manchas ni luz que se escape por los bordes",
    "Bisagra firme y teclado que no se hunde al apretar el centro",
    "Si hay demo: ruido de ventiladores y temperatura con algo pesado",
    "Si te dejan: arrancar un USB con Kubuntu y probar WiFi y suspensión",
  ]],
  ["Preguntale al vendedor", [
    "¿La garantía sirve en Argentina? (pedilo por escrito)",
    "¿Cuántos días hay para cambiarla si falla?",
    "¿Hay descuento pagando en efectivo o con alguna tarjeta?",
  ]],
  ["Antes de pagar", [
    "Boleta o factura con número de serie (te la piden en ARCA)",
    "El número de serie de la caja es el mismo que el de la etiqueta",
  ]],
];

// Veredicto con el precio del cartel: no / pensala / comprala, con los motivos
function veredicto(c, clp) {
  const real = costoDe(clp), P = CFG.presupuesto, ok = [], ojo = [];
  if (!supera(c)) return { tipo: "no", t: "No la compres", ok, ojo, no: [`No supera a tu compu por al menos 10% (${total(c)} contra ${total(ACTUAL)} puntos)`] };
  if (real > P.maximo) return { tipo: "no", t: "Se pasa del tope", ok, ojo, no: [`Costo real ${fUSD(real)}: más que los US$ ${P.maximo} que tenés como máximo`] };
  ok.push(`Supera a tu compu por ${mejora(c)}%`);
  ok.push(real <= P.base ? `Entra en el presupuesto base (US$ ${P.base})` : `Entra estirando hasta US$ ${P.maximo}`);
  const barata = Object.entries(c.otrasTiendas || {})[0];
  if (barata && barata[1] < clp * 0.98) ojo.push(`${barata[0]} la tiene a ${fCLP(barata[1])} (${fCLP(clp - barata[1])} menos): pedí que te igualen el precio`);
  const min = c.historial?.length ? Math.min(...c.historial.map(h => h[1])) : null;
  if (min && clp > min * 1.05) ojo.push(`Estuvo a ${fCLP(min)}: hoy está ${Math.round((clp / min - 1) * 100)}% arriba del mínimo`);
  else if (min) ok.push("El precio está en su mínimo de los últimos meses");
  const r = ALL.find(x => x.id === recomendada());
  if (r && r.id !== c.id) {
    if (total(r) > total(c)) ojo.push(`La ${corto(r)} tiene más puntaje (${total(r)} contra ${total(c)}) por ${fUSD(costoReal(r))}`);
    else if (costoReal(r) < real - 50) ojo.push(`La ${corto(r)} rinde parecido y sale ${fUSD(real - costoReal(r))} menos`);
  }
  return ojo.length ? { tipo: "ojo", t: "Pensala", ok, ojo, no: [] } : { tipo: "si", t: "Comprala", ok, ojo, no: [] };
}
function resultadoTienda(c, clp) {
  if (!clp) return `<p class="mut">Escribí el precio del cartel para ver el veredicto.</p>`;
  const v = veredicto(c, clp), d = clp - (c.precioCLP || clp);
  const li = (arr, cls, s) => arr.map(x => `<li class="${cls}"><i>${s}</i>${esc(x)}</li>`).join("");
  return `<div class="veredicto ${v.tipo}"><b>${v.t}</b><ul>${li(v.no, "no", "✕")}${li(v.ojo, "ojo", "!")}${li(v.ok, "si", "✓")}</ul></div>
    <div class="cuenta">
      <div><small>Costo real</small><strong>${fUSD(costoDe(clp))}</strong></div>
      <div><small>Contra lo cargado</small><strong class="${d < 0 ? "ok" : d > 0 ? "bad" : ""}">${d ? (d < 0 ? "−" : "+") + fCLP(Math.abs(d)) : "igual"}</strong></div>
    </div>`;
}
function vTienda() {
  const lst = ALL.filter(c => !c.actual).sort((a, b) => !!fav(b) - !!fav(a) || total(b) - total(a));
  if (!lst.find(c => c.id === S.tiendaId)) S.tiendaId = (lst.find(fav) || lst.find(c => c.id === recomendada()) || lst[0]).id;
  const c = lst.find(x => x.id === S.tiendaId), m = mia(c.id), grupos = CHECK(c);
  const total_ = grupos.reduce((n, [, it]) => n + it.length, 0), hechos = Object.values(m.checks).filter(Boolean).length;
  let i = 0;
  app.innerHTML = `
    <h2>En la tienda</h2><p class="sub">Elegí la compu que tenés enfrente, cargá el precio del cartel y revisá la lista. Todo queda guardado en este celu.</p>
    <div class="chips">${lst.map(x => `<button class="chip ${x.id === c.id ? "on" : ""}" data-tienda="${x.id}">${fav(x) ? "★ " : ""}${esc(corto(x))}</button>`).join("")}</div>
    <section class="card tienda-hero">
      <div class="pc-head">${c.foto ? thumb(c) : ""}<div><h3>${esc(c.nombre)}</h3><div class="store">SKU ${esc(c.sku)}</div></div>${ring(total(c), 54)}${starBtn(c)}</div>
      <label class="cartel"><span>Precio del cartel</span><div><em>$</em><input type="text" inputmode="numeric" autocomplete="off" data-mia="precioVisto" data-id="${c.id}" value="${m.precioVisto ? m.precioVisto.toLocaleString("es-CL") : ""}" placeholder="${c.precioCLP ? c.precioCLP.toLocaleString("es-CL") : "0"}"></div></label>
      <div id="tiendaRes">${resultadoTienda(c, m.precioVisto || c.precioCLP)}</div>
    </section>
    <section class="card set">
      <div class="prog"><h3>Revisá antes de pagar</h3><span>${hechos}/${total_}</span></div>
      <div class="barra"><u style="width:${(hechos / total_) * 100}%"></u></div>
      ${grupos.map(([g, items]) => `<h4 class="grupo">${g}</h4>${items.map(t => { const k = i++; return `<label class="chk"><input type="checkbox" data-check="${k}" ${m.checks[k] ? "checked" : ""}><span>${esc(t)}</span></label>`; }).join("")}`).join("")}
    </section>
    <section class="card set"><h3>Notas</h3>
      <textarea data-mia="nota" data-id="${c.id}" rows="3" placeholder="Cómo se siente el teclado, qué dijo el vendedor…">${esc(m.nota || "")}</textarea>
      <div class="row"><button class="btn" data-ficha="${c.id}">Ver ficha</button><a class="btn pri" href="https://claude.ai/code/new?repo=nicolasb97m/compre-compu" target="_blank" rel="noopener">${ic("camera")}Foto a Claude: "estoy en la tienda"</a></div>
    </section>`;
  app.querySelector(".chip.on")?.scrollIntoView({ inline: "center", block: "nearest" });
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
    <h2>Ajustes</h2><p class="sub">Instalación, avisos, cómo pagás y pesos del puntaje.</p>
    <section class="card set"><h3>Instalar app</h3>
      <p>${standalone() ? "Ya la tenés instalada." : installEvt ? "Queda como una app más, con su ícono y sin barra del navegador." : "En Chrome: menú ⋮ → “Agregar a pantalla principal” (o “Instalar app”)."}</p>
      ${!standalone() && installEvt ? `<div class="row"><button class="btn pri" data-act="install">${ic("download")}Instalar</button></div>` : ""}</section>
    <section class="card set"><h3>Cómo pagás</h3><p>Con esto se calcula el costo real de cada compu: elige la forma de pago más barata y suma ARCA si te pasás de la franquicia.</p>
      <div class="campos">
        <label class="fld">Pesos chilenos por dólar en la casa de cambio<input type="number" step="any" data-compra="cambioEfectivo" value="${CP().cambioEfectivo}"></label>
        <label class="fld">Percepción tarjeta pagando en pesos (%)<input type="number" step="any" data-compra="percepcion" value="${CP().percepcion}"></label>
        <label class="fld">Franquicia ARCA (US$)<input type="number" step="any" data-compra="franquicia" value="${CP().franquicia}"></label>
        <label class="fld">Tasa sobre el excedente (%)<input type="number" step="any" data-compra="tasaArca" value="${CP().tasaArca}"></label>
      </div>
      <label class="toggle"><input type="checkbox" data-compra="arca" ${CP().arca ? "checked" : ""}>Sumar lo que se paga en ARCA</label>
      <p>Dólar en Chile ${fCLP(CFG.clpPorUsd)} · dólar MEP ${fARS(CFG.arsPorUsd)} (${esc(CFG.fechaArs)}). <b>Ojo:</b> varias notas dicen que 1 notebook por persona entra como uso personal sin pagar; otras, que cuenta para la franquicia. Verificalo en ARCA → Viajeros. Si entra libre, destildá "Sumar lo que se paga en ARCA".</p></section>
    ${pesosUI()}
    <section class="card set"><h3>Avisos de compus nuevas</h3><p>Cada vez que Claude cargue una compu, te llega una notificación con el precio y el veredicto.</p>${pushUI()}</section>
    <section class="card set"><h3>Cargar una compu</h3><p>Tocá la cámara de abajo: abre Claude Code en este repo. Mandá las fotos (equipo, specs, precio) y escribí <i>"cargá esta compu"</i>.</p></section>
    <section class="card set"><h3>Datos</h3><p>Dólar: ${fCLP(CFG.clpPorUsd)} · ${esc(CFG.fechaCambio)}<br>Presupuesto: US$ ${CFG.presupuesto.base} (hasta ${CFG.presupuesto.maximo})</p></section>`;
}

// ---------- ficha ----------
function ficha(id) {
  const c = ALL.find(x => x.id === id), m = $("#modal");
  const li = a => (a || []).map(x => `<li>${esc(x)}</li>`).join("");
  m.innerHTML = `<div class="m-head">${thumb(c)}<div><h3>${esc(c.nombre)}</h3><div class="price"><strong>${fCLP(c.precioCLP)}</strong><span>${fUSD(usd(c))} · ${esc(c.tienda)}</span></div></div>${ring(total(c))}${c.actual ? "" : starBtn(c)}<button class="close" data-close>✕</button></div>
    <div class="m-body">
      <div class="badges">${badges(c)}</div>
      <div class="verd">${esc(c.veredicto)}</div>
      ${c.precioNota ? `<small style="color:var(--muted)">${esc(c.precioNota)}</small>` : ""}
      ${c.actual ? "" : `<textarea data-mia="nota" data-id="${c.id}" rows="2" placeholder="Tus notas sobre esta compu…">${esc(S.mias[c.id]?.nota || "")}</textarea>`}
      <div class="m-grid">
        ${c.precioCLP ? `<div class="box"><h5>Costo real</h5><table class="mini">${medios(c.precioCLP).map(([t, u]) => `<tr><td>${t}</td><td>${fUSD(u)}</td></tr>`).join("")}
          <tr><td>ARCA al volver ${CP().arca ? `(${CP().tasaArca}% sobre lo que pasa de US$ ${CP().franquicia})` : "(desactivado)"}</td><td>${fUSD(arca(Math.min(...medios(c.precioCLP).map(m => m[1]))))}</td></tr>
          <tr class="tot"><td>Costo real (forma más barata + ARCA)</td><td>${fUSD(costoReal(c))}</td></tr></table></div>` : ""}
        ${c.precioAR ? `<div class="box"><h5>Contra Argentina</h5><b>${fARS(c.precioAR.ars)}</b> = ${fUSD(arUSD(c))} al MEP
          <div>${ahorroAR(c) > 0 ? `Comprándola en Chile te ahorrás <b class="ok">${fUSD(ahorroAR(c))}</b>.` : `En Argentina sale <b class="bad">${fUSD(-ahorroAR(c))}</b> menos.`}</div>
          <small class="mut">${esc(c.precioAR.nota)} · <a href="${esc(c.precioAR.url)}" target="_blank" rel="noopener">ver</a></small></div>` : ""}
        <div class="box"><h5>Qué IA corre (≈)</h5><table class="mini">${iaCorre(c).map(m => `<tr><td><b>${m.n}</b> <small class="mut">${m.ej}</small></td><td>${iaCelda(m)}</td></tr>`).join("")}</table></div>
        ${c.otrasTiendas && Object.keys(c.otrasTiendas).length ? `<div class="box"><h5>Precio hoy en otras tiendas</h5><table class="mini">${Object.entries(c.otrasTiendas).map(([t, p]) => `<tr><td>${esc(t)}</td><td>${fCLP(p)}</td></tr>`).join("")}</table></div>` : ""}
      </div>
      ${historialSVG(c)}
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
  if (!m.open) m.showModal();
}

// ---------- eventos ----------
function render() {
  document.querySelectorAll("#nav [data-v]").forEach(b => b.classList.toggle("on", b.dataset.v === S.vista));
  ({ ranking: vRanking, versus: vVersus, tienda: vTienda, ajustes: vAjustes }[S.vista] || vRanking)();
  meta(); save();
}
document.querySelectorAll("#nav [data-ic]").forEach(b => b.insertAdjacentHTML("afterbegin", ic(b.dataset.ic)));
$("#nav").onclick = e => { const b = e.target.closest("[data-v]"); if (b) { S.vista = b.dataset.v; render(); scrollTo(0, 0); } };
document.addEventListener("click", e => {
  const t = e.target.closest("[data-tienda],[data-fav],[data-perfil],[data-ficha],[data-vs],[data-close],[data-act]"); if (!t) return;
  const act = t.dataset.act;
  if (t.dataset.tienda) { S.tiendaId = t.dataset.tienda; render(); }
  else if (t.dataset.fav) { const m = mia(t.dataset.fav); m.fav = !m.fav; render(); if ($("#modal").open) ficha(t.dataset.fav); }
  else if (act === "install") instalar();
  else if (act === "push") activarPush();
  else if (act === "testpush") probarPush();
  else if (act === "copysub") navigator.clipboard.writeText(S.pushSub).then(() => { t.querySelector("span").textContent = "¡Copiado!"; });
  else if (t.dataset.perfil) { S.perfil = t.dataset.perfil; render(); }
  else if (t.dataset.ficha) ficha(t.dataset.ficha);
  else if (t.dataset.vs) { S.a = t.dataset.vs; S.b = ACTUAL.id; S.vista = "versus"; render(); scrollTo(0, 0); }
  else if (t.hasAttribute("data-close")) $("#modal").close();
});
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.close(); });
$("#modal").addEventListener("close", () => render()); // la nota o la favorita pueden haber cambiado
document.addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.mia) {
    const c = ALL.find(x => x.id === t.dataset.id);
    if (t.dataset.mia === "precioVisto") {
      const n = +t.value.replace(/\D/g, "") || null;
      t.value = n ? n.toLocaleString("es-CL") : "";
      mia(c.id).precioVisto = n;
      $("#tiendaRes").innerHTML = resultadoTienda(c, n || c.precioCLP);
    } else mia(c.id)[t.dataset.mia] = t.value;
    save();
  }
  else if (t.id === "q") { S.q = t.value; const pos = t.selectionStart; render(); const q = $("#q"); q.focus(); q.setSelectionRange(pos, pos); }
  else if (t.dataset.peso) {
    if (S.perfil !== "custom") { S.custom = { ...pesos() }; S.perfil = "custom"; document.querySelectorAll("[data-perfil]").forEach(b => b.classList.toggle("on", b.dataset.perfil === "custom")); }
    S.custom[t.dataset.peso] = +t.value; t.previousElementSibling.querySelector("b").textContent = t.value; save();
  }
});
app.addEventListener("change", e => {
  const t = e.target;
  if (["orden", "pres"].includes(t.id)) S[t.id] = t.value;
  else if (["superiores", "sinSoldada", "soloDif", "soloFav"].includes(t.id)) S[t.id] = t.checked;
  else if (t.dataset.check) { mia(S.tiendaId).checks[t.dataset.check] = t.checked; }
  else if (t.dataset.compra) S.compra[t.dataset.compra] = t.type === "checkbox" ? t.checked : +t.value;
  else if (t.dataset.side) S[t.dataset.side] = t.value;
  else return;
  render();
});
render();
// Desde la notificación: #ficha=<id> abre la ficha de la compu nueva
const deep = location.hash.match(/^#ficha=(.+)/);
if (deep && ALL.find(c => c.id === deep[1])) { S.vista = "ranking"; render(); ficha(deep[1]); history.replaceState(null, "", location.pathname); }
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
