---
name: cargar-compu
description: Carga notebooks al comparador de compre-compu a partir de fotos (vidriera, etiqueta, ficha de tienda). Usar cuando el usuario diga "cargá las compus", "procesá las fotos", "agregá esta compu", pase una foto de una notebook con precio, o pida actualizar/recalcular el comparador.
---

# Cargar compu al comparador

Todo vive en la raíz de este repo (`compre-compu`, en GitHub `nicolasb97m/compre-compu`, local en `C:\repo\Chile\compre-compu`). La app se publica sola con GitHub Pages en https://nicolasb97m.github.io/compre-compu/ con cada push a `main`.

Puede correr en dos lugares:
- **Sesión en la nube** (el caso normal: el usuario desde el celu, notebook apagada).
- **Local / Remote Control** (notebook prendida).

- `fotos/inbox/` → fotos sin procesar
- `fotos/procesadas/` → fotos ya cargadas
- `data/compus.js` → `window.CONFIG` + `window.COMPUS` (la única fuente de datos de la app)
- `index.html` → la app (se abre con doble clic)

## Contexto del comprador (usar para todo juicio)

- Vive en Luján de Cuyo, Mendoza (Argentina). Compra en Chile (Viña del Mar / Marina Arauco, probablemente Tienda Paris; también Falabella, Ripley, PC Factory, Lider).
- Presupuesto: USD 800–900, estirable hasta USD 1200 si conviene mucho.
- Uso: programación (Docker, varios servicios, IDEs), **IA local** (LLMs → importa VRAM / memoria unificada), algo de gaming. Quiere pasarse a **Linux (Kubuntu)**, acepta DOS/sin SO.
- WiFi bueno es prioridad (su placa actual MediaTek MT7921 anda mal).
- Su compu actual es la entrada `id: "actual"`. **Nada igual o peor sirve.**

## Modo rápido: "estoy en la tienda"

Si el usuario dice que está en el local, pide un veredicto rápido o manda una foto con apuro, primero contestar en **menos de 2 minutos** y recién después hacer la carga completa:
1. Identificar el modelo/SKU de la foto. Buscar en SoloTodo (`products/?search=`): specs, precio en otras tiendas e historial.
2. Calcular el costo real igual que la app: `min(clp/CONFIG.compra.cambioEfectivo, clp/clpPorUsd)` + ARCA si `CONFIG.compra.arca` (`tasaArca`% sobre lo que pase de `franquicia`).
3. Comparar contra el top 3 de `data/compus.js` (usar el puntaje "Mi perfil" de cada uno y estimar el de la nueva con la rúbrica).
4. Responder en 4 líneas: **COMPRALA / NO / ESPERÁ**, costo real, contra cuál del top 3 gana o pierde y por qué, y si otra tienda la tiene más barata (para pedir que igualen el precio).
5. Después seguir con el flujo completo de abajo, sin volver a preguntar.

## Flujo

1. Buscar las fotos:
   - **Desde el celu**: el usuario manda las fotos en el chat. Si el mensaje trae una ruta de archivo (Remote Control las guarda en `~/.claude/uploads/`), usar esa ruta. Si en la nube la foto llega solo como imagen, sin archivo, cargar igual los datos con `foto: null` y avisarlo en una línea; no frenar por eso.
   - Si no, listar `compre-compu/fotos/inbox/`.
   - Lo normal es 2–3 fotos por compu (equipo, etiqueta de specs, cartel de precio). Agrupar por compu antes de procesar; si no queda claro qué foto va con cuál, preguntar.
   - **Links de MercadoLibre**: WebFetch da 403. Abrirlos con Playwright y sacar la ficha del HTML: buscar `"technical_specifications"` y extraer los pares `{"id":"…","text":"…"}`. El precio real está después del `<h1>` (los primeros `$` de la página suelen ser publicidad). Revisar vendedor, "no disponible", "Envío desde USA" e "Impuestos estimados" (sumarlos al precio).
2. Leer cada foto con Read. Extraer: marca, modelo, **part number / SKU exacto** (ej. `FA507NV-LP023W`, `82XM00ABCL`), precio CLP (normal y oferta; usar el que pagaría, anotar si requiere tarjeta de la tienda), tienda. Una foto puede tener varias compus; varias fotos pueden ser la misma compu.
   - Si no se puede identificar el modelo exacto, preguntar o buscar por las specs visibles + tienda. Nunca inventar.
3. Actualizar `CONFIG.clpPorUsd` buscando el dólar observado del día (Banco Central de Chile) y `CONFIG.fechaCambio`. Actualizar `CONFIG.arsPorUsd` con el dólar MEP (`curl -s https://dolarapi.com/v1/dolares/bolsa` → `venta`) y `CONFIG.fechaArs`.
4. **Investigar en internet todo**, priorizando por SKU exacto (las configuraciones cambian por SKU):
   - Ficha oficial: PSREF (Lenovo), ficha ASUS/HP/Dell/Acer/MSI/Apple.
   - Notebookcheck (review del modelo + página del CPU/GPU para benchmarks, TGP real, autonomía WiFi, nits, sRGB, ruido, temperaturas).
   - Listing de la tienda chilena + **SoloTodo.cl / Knasta.cl** (historial de precio en Chile, precio en otras tiendas).
   - Compatibilidad Linux: chip WiFi exacto, Arch Wiki, linux-hardware.org, reportes de Kubuntu/Ubuntu.
   - Usar WebSearch `extended` si el `standard` no da el dato.
   - **Historial y otras tiendas (SoloTodo, API pública, anda con curl):**
     - Buscar el producto: `curl -s "https://publicapi.solotodo.com/products/?search=<SKU o modelo>&page_size=15"` → `results[].id`, `name`, `part_number`. Puede haber 2 ids para el mismo equipo (uno por part number y otro genérico): usar los dos.
     - Historial: `curl -s "https://publicapi.solotodo.com/products/<id>/pricing_history/?timestamp_after=<hace 6 meses>T00:00:00Z&exclude_unavailable=1"` → lista por tienda. `pricing_history[]` tiene `timestamp`, `offer_price`, `is_available`; `entity.active_registry` es el precio de hoy y `entity.external_url` la tienda.
     - `historial`: mínimo de `offer_price` disponible por semana ISO, entre todas las tiendas, como `[["AAAA-MM-DD", clp], …]`.
     - `otrasTiendas`: `{ "Ripley": clp, … }` con el precio de hoy, ordenado de menor a mayor y con nombres lindos (Falabella, Paris, Ripley, Lider, PC Factory, Hites, MercadoLibre…).
     - Si la tienda donde está el usuario es más cara que otra, decirlo en el veredicto (sirve para pedir que igualen el precio).
   - **Precio en Argentina:** MercadoLibre Argentina con Playwright. Abrir cualquier página de `listado.mercadolibre.com.ar` y, desde ahí, hacer `fetch('https://listado.mercadolibre.com.ar/<búsqueda-con-guiones>_OrderId_PRICE_NoIndex_True')` con `DOMParser`. Las tarjetas son `.poly-card`, el título es `.poly-component__title` y el precio `.poly-price__current .andes-money-amount__fraction`. Elegir el mismo modelo nuevo; si no existe, el equivalente más cercano (misma GPU, CPU parecido) y decirlo en `nota`. Ignorar repuestos y reacondicionados.
5. Completar la entrada con el esquema de abajo. **Ningún campo vacío si existe en internet.** Lo no confirmado va igual, pero su ruta se agrega a `estimados`.
6. Calcular `puntajes` con la rúbrica. Escribir `pros`, `contras`, `valePena`, `veredicto` pensando en ESTE comprador.
7. Agregar/actualizar la entrada en `data/compus.js` (si ya existe el mismo SKU, actualizar precio/tienda). Si hay entradas con `ejemplo: true`, borrarlas al cargar la primera compu real.
8. Copiar las fotos a `fotos/procesadas/<id>-1.<ext>`, `<id>-2.<ext>`… (de uploads se copian; de inbox se mueven). En `foto` va la que mejor muestra el equipo.
9. **Publicar**: `git add -A && git commit -m "Cargar <nombre>" && git push origin HEAD:main`. Si el push a `main` es rechazado, subir la rama y crear un PR con `gh pr create --fill` (y mergearlo con `gh pr merge --merge` si se puede); avisar si quedó pendiente de merge. GitHub Pages tarda ~1 minuto en actualizarse.
10. Responder **corto, pensando en la pantalla del celu**: una línea por compu con nombre, precio CLP/US$, puntaje "Mi perfil", si supera a la actual, posición en el ranking y veredicto en una frase. Terminar diciendo si conviene más que la recomendada actual.

## Cazador de ofertas (lo corre un agente programado todos los días)

1. `git pull` y leer `data/ofertas.json`. Lo genera GitHub Actions todos los días a las 8:00 de Argentina, porque las sesiones en la nube no llegan a SoloTodo (el proxy da 403). Trae las notebooks de SoloTodo Chile que:
   - entran en el tope de presupuesto,
   - tienen GPU de ≥6 GB (o son Mac con ≥24 GB),
   - todavía no están cargadas.

   Vienen ordenadas por GPU, con `otrasTiendas` y `historial` ya calculados. Si `fecha` no es de hoy o de ayer, avisarlo y seguir igual.
2. Elegir **como máximo 2** que valgan la pena frente a la recomendada actual (la de mayor "Mi perfil" que supera a la actual y entra en el tope **por costo real**). Valen la pena si cumplen al menos una de estas:
   - puntaje estimado mayor y costo real dentro del tope;
   - puntaje estimado dentro de 3 puntos y costo real al menos US$ 100 menor (mejor precio-calidad);
   - GPU de una gama superior (por ejemplo, 4050 → 4060, o 8 GB de VRAM) y costo real dentro del tope.

   Descartar:
   - las de 8 GB de RAM soldada,
   - las que tienen WiFi Realtek o MediaTek y no compensan con otra cosa,
   - modelos "(clone)" de SoloTodo o importados sin garantía en Chile, salvo que sean muy superiores.
3. Cargar cada una con el flujo completo:
   - `foto: null`;
   - `tienda` y `precioCLP`: la primera de `otrasTiendas`;
   - `solotodo: [id]`;
   - `historial` y `otrasTiendas` copiados de la oferta.

   La investigación de specs va con WebSearch/WebFetch. Si MercadoLibre Argentina no se puede abrir desde la nube, omitir `precioAR`.

   El push dispara el aviso al celu.
4. Si ninguna justifica la carga, no hacer commit. Terminar con una línea: "Sin ofertas mejores hoy".

`node scripts/solotodo.mjs precios` actualiza el dólar, el historial y otrasTiendas de todas las cargadas. Lo corre GitHub Actions todos los días (`precios-diarios.yml`) y avisa si alguna baja ≥3%. No hace falta correrlo a mano.

## Avisos al celu

- El workflow `.github/workflows/aviso-compu-nueva.yml` manda una notificación push por cada compu nueva que llega a `main` (compara los ids con el commit anterior). No hay que hacer nada extra al cargar.
- Si el usuario pasa un "código de activación" (JSON con `endpoint` y `keys`): `gh secret set PUSH_SUB --repo nicolasb97m/compre-compu` con ese JSON. Si `gh` no tiene permiso en esa sesión, pedirle que lo haga desde la notebook o en GitHub → Settings → Secrets → Actions → `PUSH_SUB`.

## Esquema de una entrada

```js
{
  id: "asus-tuf-a15-fa507nv-lp023w",   // kebab del SKU
  nombre: "ASUS TUF Gaming A15 FA507NV",
  marca: "ASUS", modelo: "TUF Gaming A15 (2023)", sku: "FA507NV-LP023W",
  tienda: "Paris Marina Arauco", precioCLP: 1219990, precioNota: "Oferta con tarjeta Cencosud", 
  url: "https://...", foto: "fotos/procesadas/asus-tuf-a15-fa507nv-lp023w.jpg", fechaCarga: "2026-12-28",
  solotodo: [123456],                                                // ids de producto en SoloTodo (si existe); con esto se actualiza solo el precio todos los días
  historial: [["2026-07-06", 1199990], ["2026-07-13", 1149990]],   // mínimo semanal en Chile (SoloTodo)
  otrasTiendas: { "Ripley": 1149990, "Paris": 1219990 },            // precio hoy, de menor a mayor
  precioAR: { ars: 2499999, nota: "Mismo SKU" | "Equivalente: …", url: "https://www.mercadolibre.com.ar/..." },
  cpu: { modelo, arquitectura, nucleos, hilos, ghzMax, tdpW, r23multi, r23single },
  gpu: { modelo, dedicada: true, vramGB, tgpW, timeSpy, anchoGBs }, // timeSpy = 3DMark Time Spy Graphics; anchoGBs = ancho de banda de la VRAM (GB/s; en Mac el de la memoria unificada). La app lo usa para estimar tokens/s de IA local
  ram: { gb, tipo, mhz, soldada: "no"|"parcial"|"si", slots, maxGB },
  disco: { gb, tipo, pcie, slotsLibres },
  pantalla: { pulgadas, resolucion, panel, hz, nits, srgb, mate: true, tactil: false },
  bateria: { wh, horasReal },                                        // horasReal = test WiFi de Notebookcheck
  fisico: { pesoKg, grosorMm, materiales, cargadorW },
  conectividad: { wifiGen: 6|6.5|7, wifiChip, bt, usb4: bool, cargaUSBC: bool, hdmi, rj45: bool, lectorSD: bool, puertos: ["1x USB4 (DP, PD)", "..."] },
  extras: { teclado, retroiluminado: bool, numpad: bool, webcam, so, garantia, garantiaInternacional: bool },
  linux: "Texto: qué anda y qué no en Kubuntu (WiFi, GPU, suspensión, lector de huella, audio).",
  puntajes: { cpu, gpu, ia, ram, disco, pantalla, bateria, portabilidad, conectividad, linux, construccion },
  valePena: { nivel: "bueno"|"justo"|"caro", nota: "Comparado con SoloTodo / otras tiendas / equivalentes" },
  pros: [], contras: [], veredicto: "2-3 líneas para este comprador",
  fuentes: [{ t: "PSREF", url: "..." }],
  estimados: ["pantalla.nits", "bateria.horasReal"]
}
```

## Rúbrica de puntajes (0–100, redondear, tope 100)

- **cpu**: `r23multi / 300` (30.000 pts = 100).
- **gpu**: `timeSpy / 150` (15.000 = 100). iGPU sin dato: 5–15.
- **ia** (lo que entra en memoria rápida): VRAM dedicada 6GB=35, 8GB=50, 12GB=70, 16GB=85, 24GB+=100. Sin GPU dedicada: 10. Mac con memoria unificada: 16GB=40, 24GB=60, 32GB=75, 48GB+=90.
- **ram**: 8GB=20, 16GB=50, 24GB=65, 32GB=85, 64GB=100. +10 si se puede ampliar; −5 si `parcial`; −15 si `si` (toda soldada).
- **disco**: 512GB=40, 1TB=70, 2TB=90. +10 si PCIe 4.0+, +10 si hay slot M.2 libre.
- **pantalla**: base 30; IPS +20 / OLED o mini-LED +35; sRGB ≥95% +15; ≥300 nits +10; ≥120 Hz +10; resolución > FHD +10.
- **bateria**: `horasReal × 8` (12,5 h = 100).
- **portabilidad** por peso: ≤1,2 kg=100, 1,5=80, 1,8=60, 2,2=35, ≥2,6=15 (interpolar).
- **conectividad**: WiFi 7=40, 6E=30, 6=20; −10 si chip MediaTek o Realtek (Intel/Qualcomm sin descuento); USB4/TB +15; HDMI 2.1 +10; RJ45 +10; carga USB-C +10; lector SD +5.
- **linux**: 100 base; −10 NVIDIA (driver propietario); −15 WiFi MediaTek, −20 Realtek; −10 si hay reportes de suspensión/audio rotos. Mac Apple Silicon M1/M2 = 30, M3+ = 10.
- **construccion** (juicio): materiales, rigidez, temperaturas, ruido, teclado, calidad general según reviews. Plástico básico ≈ 45, buena gama media ≈ 65, aluminio premium ≈ 85.

## Lo que calcula la app (no cargarlo a mano)

- **Costo real**: la forma de pago más barata (efectivo cambiado o tarjeta pagada con dólares) + ARCA si supera la franquicia. Los valores por defecto están en `CONFIG.compra` y el usuario los cambia en Ajustes. El presupuesto, el "pts/US$1k" y la recomendada usan el costo real, no el precio de la tienda. El `veredicto` tiene que hablar en costo real.
- **Qué IA corre**: sale de `gpu.vramGB`, `gpu.anchoGBs`, `ram.gb` y `ram.mhz`. Por eso esos campos tienen que estar bien.
- Favoritas, notas y el checklist del modo tienda quedan solo en el celu del usuario (localStorage); no están en el repo.

## valePena

- **bueno**: precio ≤ promedio SoloTodo de ese SKU, o claramente mejor relación que equivalentes en Chile.
- **justo**: en línea con el mercado.
- **caro**: por encima del historial o hay equivalentes notablemente mejores por lo mismo.
- Mencionar también si en Argentina sale mucho más caro (referencia, no obligatorio) y recordar que al volver por Cristo Redentor aplica la franquicia de ARCA (verificar el monto vigente; no afirmar cifras sin buscarlas).
