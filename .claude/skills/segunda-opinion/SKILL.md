---
name: segunda-opinion
description: Audita las compus mejor rankeadas de compre-compu antes de comprar, verificando cada dato con fuentes independientes. Usar cuando el usuario diga "segunda opinión", "auditá el top", "revisá antes de comprar", "¿estás seguro de los datos?" o esté por decidir entre finalistas.
---

# Segunda opinión antes de comprar

El objetivo es no comprar por un dato mal cargado. Trabajar sobre `data/compus.js` y seguir la rúbrica y el esquema de `.claude/skills/cargar-compu/SKILL.md`.

1. Tomar el top 3 por "Mi perfil" que supera a la actual y entra en el tope por costo real (o las que nombre el usuario). Incluir siempre a la recomendada.
2. Para cada una, **re-verificar desde cero sin mirar las `fuentes` cargadas**, con al menos 2 fuentes independientes: ficha oficial del SKU exacto, Notebookcheck y una review o foro. Revisar sobre todo lo que decide la compra:
   - RAM soldada o en slots, y máximo ampliable;
   - chip WiFi exacto (Intel, MediaTek o Realtek) y qué tan bien anda en Linux;
   - TGP real de la GPU y VRAM;
   - slot M.2 libre;
   - brillo y sRGB de **ese** panel (los SKU cambian de panel);
   - garantía en Chile y si sirve en Argentina.
3. Todo lo que no coincida: corregirlo, recalcular `puntajes` y sacar o agregar rutas en `estimados`. Lo que siga sin confirmarse queda en `estimados`.
4. Buscar problemas conocidos del modelo: bisagras, temperaturas, coil whine, BIOS, suspensión en Linux (Reddit, foros de Lenovo/ASUS/Acer, Arch Wiki).
5. Commit "Segunda opinión: …" y push a main (igual que cargar-compu).
6. Responder corto: por compu, qué cambió (dato viejo → nuevo) y si eso mueve el ranking. Cerrar con la recomendación final en una línea.
