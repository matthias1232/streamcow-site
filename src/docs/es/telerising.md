---
slug: telerising
nav: Telerising y easyEPG
title: Usar Telerising y easyEPG en StreamCow
description: Telerising y easyEPG ya vienen integrados en StreamCow. Así añades o2 TV, blue TV, Salt TV y otros proveedores, y completas la guía de los canales.
---
# Telerising y easyEPG

Los dos programas vienen instalados en la imagen de StreamCow y ya están conectados. Telerising añade muchos más proveedores de TV y easyEPG aporta la guía de los canales que no la tienen. No hay que instalar nada más.

![Ajustes, pestaña Services, con Telerising y easyEPG](services "Ajustes, pestaña «Services»: los dos están en marcha")

## Añadir un proveedor con Telerising

1. Abre **Settings** → **Services** y pulsa **Show** en Telerising para ver su contraseña.
2. Pulsa **Manage providers in Telerising**. La interfaz se abre en el puerto 5000.
3. Entra con esa contraseña y añade tu proveedor con tus datos.
4. A los pocos segundos aparece en StreamCow, en **Providers**, pestaña **Telerising**.

![Interfaz de Telerising con un proveedor conectado](telerising "Telerising: el estado OK indica que la sesión del proveedor está iniciada")

Con Telerising funcionan, entre otros, o2 TV, 1&1 TV, M-net TVplus, NetTV, blue TV Air, Salt TV, SAK TV y Monaco Telecom TV. La lista completa está en la [página de inicio](home#providers).

## La tarjeta en StreamCow

Cada servicio se convierte en un proveedor independiente, con su prioridad, sus transmisiones y sus proxies.

![Tarjeta de un servidor Telerising con indicadores de estado](trcard "Los puntos indican si Telerising responde, si la sesión está iniciada y si la lista está cargada")

- **Choose providers** decide qué proveedores usa StreamCow, con cuántas transmisiones y con qué prioridad.
- **Sync now** aplica los cambios al momento.
- StreamCow comprueba cada 30 segundos que todo funcione. Si un proveedor falla, usa mientras tanto otras fuentes.

## Conectar tu propio Telerising

Si ya usas Telerising, elige **Telerising API** en **Add provider**. Escribe la dirección y la contraseña y pulsa **Scan**. Después selecciona los proveedores y confirma con **Apply**.

## Contraseña, código de la API y salida

Todo está en **Settings** → **Services**:

- **Password** protege la interfaz de Telerising. Al cambiarla, Telerising se reinicia un momento y StreamCow cubre los canales en marcha.
- **API protection code** evita que otros obtengan listas de canales directamente de Telerising. StreamCow se adapta solo.
- **Telerising internet exit** envía todos los proveedores de Telerising por un proxy. Teleboy, por ejemplo, necesita ahí una salida en Suiza.

## easyEPG

easyEPG obtiene la guía de los canales cuyo proveedor no la ofrece.

1. Pulsa **Open easyEPG** en **Settings** → **Services**.
2. Elige allí tus canales y guarda.
3. De vuelta en StreamCow, **Fetch guide now** inicia la primera descarga.

![Interfaz de easyEPG con la lista de canales y una descarga en marcha](easyepg "easyEPG: los canales elegidos mientras se descarga la guía")

StreamCow importa el resultado como fuente de la guía. En [Guía y teletexto](doc:epg) se explica cómo se asocian fuentes y canales.

easyEPG no tiene contraseña por defecto, pero solo es accesible desde tu red. Si pones una, el usuario es `streamcow`.

## Desactivar y actualizar

Si no necesitas uno de los dos, desactiva **Enabled**. Las versiones nuevas llegan con las [actualizaciones](doc:maintenance) de StreamCow.

Gracias a sunsettrack4 y DEvmIb por ambos proyectos. Para dudas sobre Telerising y easyEPG está el [foro Kodinerds](https://www.kodinerds.net/thread/72127/) (en alemán).
