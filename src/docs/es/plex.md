---
slug: plex
nav: Canales 24/7 con Plex
title: Crear canales 24/7 con listas de Plex y StreamCow
description: StreamCow convierte cada lista de Plex en un canal de TV con guía y rebobinado. Así conectas Plex, creas listas y eliges los números de los canales.
---
# Canales 24/7 con Plex

StreamCow convierte cada lista de vídeo de Plex en un canal que emite todo el día, con guía y rebobinado. Si nadie lo ve, tampoco hay tráfico.

![Canales 24/7 en la guía de Kodi](247 "Tres canales de Plex en la guía de Kodi")

## Conectar Plex

1. **Providers** → **Add provider** → **Plex**.
2. Pulsa **Sign in with Plex** y confirma en la página de Plex. La ventana detecta sola cuándo has terminado.
3. También puedes usar **Sign in with username and password**, incluso con el código de tu app de autenticación.
4. StreamCow obtiene las listas y crea un canal con cada una.

Esto incluye a los demás usuarios de tu servidor Plex, que aparecen en la tarjeta en **Plex users**.

## Una lista se convierte en canal

- El canal se llama `24x7` más el nombre de la lista.
- Los títulos se emiten en el orden de la lista y después vuelve a empezar.
- La guía llega 14 días hacia delante y, por defecto, 14 días hacia atrás.
- Si cambias la lista, el programa actual termina y después se aplica la nueva programación.
- Si la borras en Plex, el canal también desaparece.

Puedes crear listas en Plex o en StreamCow, en **24/7 channels** → **Playlists**. Para que puedas buscar títulos, StreamCow lee el catálogo una vez al día. **Scan catalogue**, en la tarjeta de Plex, lo hace al momento.

![Lista con cinco películas y su duración](plexlist "Una lista en StreamCow")

## Plex por un proxy VPN

Sin un proxy propio, StreamCow se conecta a Plex directamente. En cuanto hay una entrada en **Proxies** con **VPN (allowed for Plex)** activado, Plex solo usa ese tipo de proxies. Si todos están desactivados, Plex se queda sin conexión en lugar de salir directamente. Plex nunca usa proxies normales. En [Proxies y DNS](doc:network) se explica cómo crear uno.

## Números y rebobinado

En **Settings** → **Automation**:

| Campo | Significado |
|---|---|
| **Automatic sync** | busca en Plex listas nuevas, cambiadas y borradas |
| **First channel number** | desde aquí se numeran los canales 24/7 por orden alfabético, saltando los números ocupados |
| **Lookback (days)** | de 1 a 30 días hacia atrás |
| **Rebuild** | vuelve a crear la programación y la guía de todos los canales |

## Si algo no cuadra

- **No aparece ningún canal:** Solo cuentan las listas de vídeo, no las de música. **Sync now**, en la tarjeta, inicia la sincronización al momento.
- **La lista ha cambiado en Plex y en StreamCow:** La tarjeta pregunta qué versión debe valer.
- **La imagen va a saltos:** Los formatos adecuados solo se copian, los demás los tiene que convertir el servidor. Eso exige potencia.
