// Lo mantiene la skill cargar-compu. Editable a mano.
window.CONFIG = {
  clpPorUsd: 1025.34,
  fechaCambio: "2026-12-30 (cl.dolarapi.com)",
  presupuesto: { base: 900, maximo: 1200 },
  arsPorUsd: 1658.8, fechaArs: "2026-12-30 (dólar MEP, dolarapi.com)",
  // Valores por defecto de "Cómo pagás" (se cambian en Ajustes de la app)
  compra: { cambioEfectivo: 995, percepcion: 30, franquicia: 300, tasaArca: 50, arca: true },
};

// Ajuste común a casi todas: cambiar la placa WiFi por una Intel AX210 (~USD 20, M.2 2230) arregla WiFi en Windows y Linux.
window.COMPUS = [
  {
    id: "actual",
    actual: true,
    nombre: "Lenovo IdeaPad Slim 3 15ABR8",
    marca: "Lenovo", modelo: "IdeaPad Slim 3 15ABR8", sku: "82XM",
    tienda: "Mi compu actual", precioCLP: null, foto: null, fechaCarga: "2026-12-23",
    cpu: { modelo: "AMD Ryzen 7 7730U", arquitectura: "Zen 3 (Barcelo-R)", nucleos: 8, hilos: 16, ghzMax: 4.5, tdpW: 15, r23multi: 9500, r23single: 1450 },
    gpu: { modelo: "AMD Radeon Vega 8 (integrada)", dedicada: false, vramGB: 0, tgpW: 0, timeSpy: 1200 },
    ram: { gb: 16, tipo: "DDR4", mhz: 3200, soldada: "parcial", slots: 1, maxGB: 16 },
    disco: { gb: 512, tipo: "NVMe Solidigm P41 Plus (QLC)", pcie: 3, slotsLibres: 0 },
    pantalla: { pulgadas: 15.6, resolucion: "1920x1080", panel: "IPS", hz: 60, nits: 300, srgb: 60, mate: true, tactil: false },
    bateria: { wh: 47, horasReal: 8 },
    fisico: { pesoKg: 1.62, grosorMm: 17.9, materiales: "Plástico", cargadorW: 65 },
    conectividad: { wifiGen: 6, wifiChip: "MediaTek MT7921", bt: "5.2", usb4: false, cargaUSBC: true, hdmi: "1.4b", rj45: false, lectorSD: true,
      puertos: ["1x USB-C 3.2 Gen 1 (datos, PD, DP)", "2x USB-A 3.2 Gen 1", "1x HDMI 1.4b", "Lector SD", "Jack 3.5 mm", "Conector de carga redondo"] },
    extras: { teclado: "Español latinoamericano", retroiluminado: false, numpad: true, webcam: "720p", so: "Windows 11 Home", garantia: "—", garantiaInternacional: false },
    linux: "Funciona bien en general (AMD todo). El WiFi MediaTek MT7921 tiene cortes y bajas de velocidad conocidas, igual que en Windows.",
    puntajes: { cpu: 32, gpu: 8, ia: 10, ram: 45, disco: 40, pantalla: 50, bateria: 64, portabilidad: 74, conectividad: 25, linux: 85, construccion: 50 },
    valePena: { nivel: "justo", nota: "Es la base de comparación." },
    pros: ["Liviana (1,62 kg)", "Carga por USB-C", "Buen CPU para su consumo"],
    contras: ["WiFi MediaTek MT7921 inestable", "RAM al máximo (16 GB) y la mitad soldada", "Sin GPU dedicada: IA local y gaming muy limitados", "Slot M.2 PCIe 3.0, sin segundo slot"],
    veredicto: "Tu compu actual. Cualquier candidata tiene que superarla con claridad, sobre todo en RAM, GPU/VRAM y WiFi.",
    fuentes: [
      { t: "Detectado en esta PC (WMI)", url: "" },
      { t: "PSREF IdeaPad Slim 3 15ABR8", url: "https://psref.lenovo.com/syspool/Sys/PDF/IdeaPad/IdeaPad_Slim_3_15ABR8/IdeaPad_Slim_3_15ABR8_Spec.html" },
      { t: "Notebookcheck", url: "https://www.notebookcheck.net/Lenovo-IdeaPad-Slim-3-15ABR8.818621.0.html" },
    ],
    estimados: ["cpu.r23multi", "cpu.r23single", "gpu.timeSpy", "pantalla.nits", "pantalla.srgb", "bateria.wh", "bateria.horasReal"],
  },

  {
    id: "lenovo-loqe-15arp10e-rtx4050",
    solotodo: [388285, 388444], // ids de producto en SoloTodo (los usa la actualización diaria de precios)
    historial: [["2026-06-30",969990],["2026-07-06",969990],["2026-07-13",989990],["2026-07-20",979990],["2026-07-27",949990],["2026-08-03",949990],["2026-08-11",929990],["2026-08-17",929990],["2026-08-24",929990],["2026-08-31",969990],["2026-09-11",959990],["2026-09-14",959990],["2026-09-21",1039990],["2026-09-28",999990],["2026-10-05",899990],["2026-10-12",999990],["2026-10-23",1029990],["2026-10-26",1029990],["2026-11-07",1009999],["2026-11-09",1009999],["2026-11-16",1049990],["2026-11-25",949990],["2026-11-30",949990],["2026-12-07",949990],["2026-12-14",969990],["2026-12-21",1029990],["2026-12-28",1049990]], // mínimo semanal entre tiendas chilenas (SoloTodo)
    otrasTiendas: {"Hites":1049990,"MercadoLibre":1049990,"Falabella":1079990,"Ripley":1099990,"Paris":1149990,"Travel Tienda":1149990,"centrale.cl":1398830}, // precio hoy, SoloTodo 2026-12-30
    precioAR: { ars: 2701328, nota: "Lenovo LOQ Ryzen 7 · 16 GB · 512 GB · RTX 4050 (catálogo)", url: "https://www.mercadolibre.com.ar/notebook-lenovo-loq-con-ryzen-7-16gb-ram-y-512gb-ssd-rtx-4050-156-full-hd/p/MLA78830231" },
    nombre: "Lenovo LOQe 15ARP10E · RTX 4050",
    marca: "Lenovo", modelo: "LOQ Essential 15 Gen 10 (15ARP10E)", sku: "15ARP10E (83S0)",
    tienda: "MercadoLibre · Tienda oficial Lenovo", precioCLP: 1049990, precioNota: "Nuevo. Antes $1.399.990 (25% OFF). 12 cuotas sin interés. Envío Full.",
    url: "https://www.mercadolibre.cl/loqe-gen-10-ryzen-7-7735hs-16gb-512g-156-144hz-rtx-4050-6g-luna-grey/p/MLC64936236",
    foto: null, fechaCarga: "2026-12-23",
    cpu: { modelo: "AMD Ryzen 7 7735HS", arquitectura: "Zen 3+ (Rembrandt-R)", nucleos: 8, hilos: 16, ghzMax: 4.75, tdpW: 45, r23multi: 14500, r23single: 1530 },
    gpu: { modelo: "NVIDIA GeForce RTX 4050 Laptop", dedicada: true, vramGB: 6, tgpW: 65, timeSpy: 7500, anchoGBs: 192 },
    ram: { gb: 16, tipo: "DDR5", mhz: 4800, soldada: "no", slots: 2, maxGB: 64 },
    disco: { gb: 512, tipo: "NVMe M.2 2242", pcie: 4, slotsLibres: 1 },
    pantalla: { pulgadas: 15.6, resolucion: "1920x1080", panel: "IPS", hz: 144, nits: 300, srgb: 100, mate: true, tactil: false },
    bateria: { wh: 57.5, horasReal: 6 },
    fisico: { pesoKg: 1.8, grosorMm: 22.95, materiales: "Plástico PC-ABS", cargadorW: 135 },
    conectividad: { wifiGen: 6, wifiChip: "No confirmado (Wi-Fi 6 2x2 M.2)", bt: "5.2", usb4: false, cargaUSBC: true, hdmi: "2.1", rj45: true, lectorSD: true,
      puertos: ["1x USB-C 5 Gbps (PD 3.0)", "2x USB-A 5 Gbps", "HDMI 2.1 (8K/60)", "RJ45 Gigabit", "Lector SD", "Jack 3.5 mm"] },
    extras: { teclado: "Español", retroiluminado: true, numpad: true, webcam: "720p con obturador", so: "Windows 11 Home", garantia: "12 meses de fábrica", garantiaInternacional: false },
    linux: "Base AMD, buena compatibilidad. NVIDIA con driver propietario (en Kubuntu se instala fácil). Chip WiFi no confirmado: si es Realtek/MediaTek, cambiarlo por Intel AX210.",
    puntajes: { cpu: 48, gpu: 50, ia: 35, ram: 60, disco: 60, pantalla: 85, bateria: 48, portabilidad: 60, conectividad: 45, linux: 75, construccion: 55 },
    valePena: { nivel: "bueno", nota: "RTX 4050 + pantalla 100% sRGB a ~US$ 1.030 con 25% OFF de tienda oficial. Es la RTX 4050 más barata de las que mandaste." },
    pros: ["Pantalla 300 nits, 100% sRGB, 144 Hz (la mejor de las Windows)", "RAM en 2 slots SODIMM: se amplía a 32/64 GB", "Segundo slot M.2 PCIe 4.0 libre", "1,8 kg: liviana para ser gamer", "HDMI 2.1, RJ45, lector SD"],
    contras: ["RTX 4050 con solo 6 GB de VRAM (modelos de IA de hasta ~7B cómodos)", "TGP bajo (~65 W según Notebookcheck)", "Batería chica (57,5 Wh)", "USB-C sin DisplayPort confirmado"],
    veredicto: "La más equilibrada para vos: supera tu compu en todo menos peso, entra en el tope de US$ 1.200 y es ampliable. Sumale 16 GB de RAM más adelante y una placa Intel AX210.",
    fuentes: [
      { t: "MercadoLibre (Tienda oficial Lenovo)", url: "https://www.mercadolibre.cl/loqe-gen-10-ryzen-7-7735hs-16gb-512g-156-144hz-rtx-4050-6g-luna-grey/p/MLC64936236" },
      { t: "PSREF LOQ 15ARP10E", url: "https://psref.lenovo.com/syspool/Sys/PDF/LOQ/LOQ_15ARP10E/LOQ_15ARP10E_Spec.html" },
      { t: "Notebookcheck LOQ 15ARP10E RTX 4050", url: "https://www.notebookcheck.net/Lenovo-LOQ-15ARP10E-RTX-4050-Reviews-and-Specs.1331162.0.html" },
      { t: "SoloTodo 83S00001CL", url: "https://www.solotodo.cl/products/388285-lenovo-loq-15arp10e-83s00001cl" },
    ],
    estimados: ["cpu.r23multi", "cpu.r23single", "gpu.tgpW", "gpu.timeSpy", "ram.maxGB", "bateria.horasReal", "conectividad.wifiChip"],
  },

  {
    id: "lenovo-loqe-15arp10e-rtx3050",
    solotodo: [385834, 388963], // ids de producto en SoloTodo (los usa la actualización diaria de precios)
    historial: [["2026-07-02",839990],["2026-07-06",839990],["2026-07-16",839990],["2026-07-20",839990],["2026-07-27",829990],["2026-08-03",829990],["2026-08-10",829990],["2026-08-17",849900],["2026-08-26",799990],["2026-09-03",769990],["2026-09-07",849900],["2026-09-14",849900],["2026-09-21",854900],["2026-09-28",799990],["2026-10-05",799990],["2026-10-16",845991],["2026-10-19",845991],["2026-10-26",869990],["2026-11-02",869990],["2026-11-09",869990],["2026-11-16",869990],["2026-11-25",829990],["2026-12-02",804990],["2026-12-11",819990],["2026-12-18",829990],["2026-12-21",829990],["2026-12-28",869990]], // mínimo semanal entre tiendas chilenas (SoloTodo)
    otrasTiendas: {"Ripley":869990,"Paris":899990,"MercadoLibre":899990,"Travel Tienda":929990,"PC Factory":939990,"centrale.cl":950280,"Hites":1099990}, // precio hoy, SoloTodo 2026-12-30
    precioAR: { ars: 2100000, nota: "No hay LOQe RTX 3050 en ML Argentina; equivalente: Acer Nitro V15 Ryzen 5 7535HS · RTX 3050", url: "https://www.mercadolibre.com.ar/acer-nitro-v15-ryzen-5-7535hs-ram-16gb-ssd-512gb-rtx-3050/up/MLAU5757229641" },
    nombre: "Lenovo LOQe 15ARP10E · RTX 3050 6GB",
    marca: "Lenovo", modelo: "LOQ Essential 15 Gen 10 (15ARP10E)", sku: "15ARP10E (83S0)",
    tienda: "MercadoLibre · Tienda oficial Lenovo", precioCLP: 859990, precioNota: "Nuevo. Antes $969.990 (11% OFF). 12 cuotas sin interés.",
    url: "https://www.mercadolibre.cl/loqe-gen-10-ryzen-7-7735hs-16g-512g-156-144hz-rtx-3050-6g-luna-grey/p/MLC64921496",
    foto: null, fechaCarga: "2026-12-23",
    cpu: { modelo: "AMD Ryzen 7 7735HS", arquitectura: "Zen 3+ (Rembrandt-R)", nucleos: 8, hilos: 16, ghzMax: 4.75, tdpW: 45, r23multi: 14500, r23single: 1530 },
    gpu: { modelo: "NVIDIA GeForce RTX 3050 6GB Laptop", dedicada: true, vramGB: 6, tgpW: 65, timeSpy: 5000, anchoGBs: 168 },
    ram: { gb: 16, tipo: "DDR5", mhz: 4800, soldada: "no", slots: 2, maxGB: 64 },
    disco: { gb: 512, tipo: "NVMe M.2 2242", pcie: 4, slotsLibres: 1 },
    pantalla: { pulgadas: 15.6, resolucion: "1920x1080", panel: "IPS", hz: 144, nits: 300, srgb: 100, mate: true, tactil: false },
    bateria: { wh: 57.5, horasReal: 6 },
    fisico: { pesoKg: 1.8, grosorMm: 22.95, materiales: "Plástico PC-ABS", cargadorW: 135 },
    conectividad: { wifiGen: 6, wifiChip: "No confirmado (Wi-Fi 6 2x2 M.2)", bt: "5.2", usb4: false, cargaUSBC: true, hdmi: "2.1", rj45: true, lectorSD: true,
      puertos: ["1x USB-C 5 Gbps (PD 3.0)", "2x USB-A 5 Gbps", "HDMI 2.1 (8K/60)", "RJ45 Gigabit", "Lector SD", "Jack 3.5 mm"] },
    extras: { teclado: "Español", retroiluminado: true, numpad: true, webcam: "720p con obturador", so: "Windows 11 Home", garantia: "12 meses de fábrica", garantiaInternacional: false },
    linux: "Igual que la versión RTX 4050: base AMD buena, NVIDIA propietario, WiFi a confirmar.",
    puntajes: { cpu: 48, gpu: 33, ia: 35, ram: 60, disco: 60, pantalla: 85, bateria: 48, portabilidad: 60, conectividad: 45, linux: 75, construccion: 55 },
    valePena: { nivel: "justo", nota: "La única dentro de US$ 900. Pero por ~$190.000 más la versión RTX 4050 rinde ~50% más en GPU (generación Ada, DLSS 3)." },
    pros: ["Única dentro del presupuesto base (~US$ 846)", "Mismo chasis, pantalla y ampliabilidad que la de RTX 4050", "6 GB de VRAM"],
    contras: ["RTX 3050 es generación vieja (Ampere): bastante menos rendimiento que la 4050", "Batería chica", "WiFi a confirmar"],
    veredicto: "La opción si no querés estirar el presupuesto. Si podés poner ~US$ 190 más, la versión RTX 4050 vale la diferencia.",
    fuentes: [
      { t: "MercadoLibre (Tienda oficial Lenovo)", url: "https://www.mercadolibre.cl/loqe-gen-10-ryzen-7-7735hs-16g-512g-156-144hz-rtx-3050-6g-luna-grey/p/MLC64921496" },
      { t: "PSREF LOQ 15ARP10E", url: "https://psref.lenovo.com/syspool/Sys/PDF/LOQ/LOQ_15ARP10E/LOQ_15ARP10E_Spec.html" },
      { t: "Notebookcheck LOQ 15ARP10E", url: "https://notebookcheck.net/Lenovo-LOQ-15ARP10E-Reviews-and-Specs.1331135.0.html" },
    ],
    estimados: ["cpu.r23multi", "cpu.r23single", "gpu.tgpW", "gpu.timeSpy", "ram.maxGB", "bateria.horasReal", "conectividad.wifiChip"],
  },
];
