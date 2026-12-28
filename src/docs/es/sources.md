---
slug: fuentes-propias
nav: Fuentes propias
title: M3U, Xtream y transmisiones sueltas en StreamCow
description: Añade a StreamCow tus listas M3U, accesos Xtream y transmisiones sueltas, actualízalos de forma automática y únelos con los canales que ya tienes.
---
# Fuentes propias: M3U, Xtream y transmisiones sueltas

Además de las suscripciones de TV, puedes añadir tus propias listas. Van a la misma lista de canales y también pueden servir de reserva cuando falla otra fuente.

## Lista M3U o enlace a una transmisión

1. **Providers** → **Add provider** → **Own M3U / stream link**.
2. Pega el enlace o sube un archivo.
3. Pulsa **Detect**. StreamCow revisa el contenido e indica si es una lista o un solo canal.
4. Ponle un nombre y pulsa **Save**.

![Ventana para añadir una lista M3U propia](d-src-m3u "Basta con un enlace, el resto se detecta")

Los canales sueltos pueden ser HLS, DASH, MPEG-TS, RTSP, RTMP y UDP.

### Ajustes de la lista

**Settings**, en la tarjeta de la fuente, abre estos campos:

![Ajustes de una lista propia](d-src-edit "Grupos, agente de usuario, enlace de la guía y recarga automática")

| Campo | Para qué |
|---|---|
| **Only take these groups** | un grupo por línea; vacío significa todos |
| **User agent (optional)** | cámbialo solo si el proveedor exige uno concreto |
| **EPG link (optional)** | guía en formato XMLTV. StreamCow crea con ella una fuente de la guía. |
| **Reload automatically** | se añaden los canales nuevos y se quitan los desaparecidos |
| **How often** | desde cada hora hasta cada semana |

Si al recargar una lista llega vacía o mucho más corta de lo normal, StreamCow no elimina nada por seguridad.

## Xtream Codes

1. **Add provider** → **Xtream Codes**.
2. Rellena **Server (IP or host name)**, **Port**, **User** y **Password**.
3. Pulsa **Sign in and load channels**.

Se añaden los canales en directo, pero no las películas ni las series.

Si tienes varios accesos (líneas) del mismo proveedor, no crees varias fuentes. Pulsa **+ Identity** en la tarjeta e indica el usuario y la contraseña de la otra línea. StreamCow reparte las reproducciones entre todas. **Streams per line** vale 1 por defecto.

## Proveedor manual

**Manual provider** es una lista que mantienes a mano: cada entrada es un canal con su propia dirección. Resulta práctico para unas cámaras o transmisiones fijas.

## Asociar canales

A menudo, los canales nuevos de tu lista deben completar uno que ya tienes de una suscripción. Hay dos caminos:

- **Assign automatically**, en la tarjeta de la fuente: los nombres iguales se unen solos, sin tener en cuenta HD, SD ni prefijos de país.
- Los casos dudosos se reúnen en la página **Assignment**. Revisa la propuesta y pulsa **Confirm** o **Reject**.

![Página Assignment con propuestas y su fiabilidad en porcentaje](d-assign "Revisar propuestas. Nada cambia sin tu confirmación.")

Si quieres, una IA ayuda con los nombres difíciles. Para ello, indica en **AI endpoint** un servicio compatible con OpenAI. Sin él, StreamCow solo compara los nombres.
