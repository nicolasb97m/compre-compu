---
name: post-compra
description: Después de comprar la notebook. Arma la lista de pruebas del primer día y un script para instalar Kubuntu en ESE modelo (drivers, Docker, Ollama, entorno de programación). Usar cuando el usuario diga "ya la compré", "compré la X", "preparame Kubuntu" o "qué pruebo ahora".
---

# Post-compra

1. Identificar cuál compró (de `data/compus.js` o de lo que diga el usuario), el precio que pagó y la tienda. Marcarla en `data/compus.js` con `comprada: true` y `precioPagadoCLP`, y hacer push.
2. **Pruebas del primer día**, para hacer **antes** de volver a Argentina (después, el cambio es mucho más difícil):
   - píxeles muertos (fondo blanco, negro y de colores) y luz que se escapa por los bordes;
   - batería: cargar al 100% y ver que el porcentaje baja normal;
   - todos los puertos, la webcam, el micrófono, los parlantes y el teclado completo (un tester de teclado online);
   - WiFi: velocidad cerca del router y lejos;
   - estrés de 10 minutos (OCCT o `stress-ng` desde un USB live) mirando temperaturas;
   - número de serie de la caja = el de la etiqueta = el de la boleta.

   Dejarlo como checklist corta para el celu.
3. **Script de Kubuntu**: crear `kubuntu/<id>-setup.sh` en este repo, idempotente, con `set -euo pipefail` y comentarios cortos:
   - Drivers: NVIDIA con `ubuntu-drivers install`; o WiFi/firmware si el chip lo pide (ver el campo `linux` y Arch Wiki del modelo). Si el WiFi es MediaTek/Realtek y hay problemas conocidos, recomendar la Intel AX210.
   - Base de programación: git, build-essential, curl, Docker Engine (repo oficial + grupo docker), Node LTS con fnm, Python con uv, VS Code (repo de Microsoft).
   - IA local: Ollama + `ollama pull` del modelo más grande que entra en GPU según `iaCorre` de la app (ej. `qwen2.5-coder:7b`), y cómo verificar que use la GPU (`nvidia-smi`).
   - Ajustes del modelo: perfil de energía, límite de carga de batería si el fabricante lo soporta (Lenovo conservation mode, ASUS `asusctl`), suspensión.
4. Pasos para instalar Kubuntu en dual boot o pisando Windows (preguntar cuál prefiere): achicar la partición desde Windows, desactivar BitLocker y el inicio rápido, arrancar desde USB, y qué elegir en el instalador.
5. Commit y push. Responder con la checklist del primer día y el comando para correr el script.
