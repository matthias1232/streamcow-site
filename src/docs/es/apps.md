---
slug: apps
nav: VLC y otras apps
title: Usar StreamCow con VLC, apps de IPTV y Xtream
description: Canales de StreamCow en VLC, apps de IPTV, Kodi IPTV Simple o reproductores Xtream: listas M3U propias, accesos sueltos y lo que ahí no funciona.
---
# VLC, apps de IPTV y Xtream

StreamCow también entrega tus canales como lista M3U o acceso Xtream. Así funcionan las apps que no tienen add-on propio.

> [!NOTE] VLC y la mayoría de las apps de IPTV no admiten Widevine. Ahí solo funcionan los canales sin cifrar. El resto se ve en [Kodi](doc:kodi) o [en el navegador](doc:browser).

## Crear una lista de canales

1. **Channel lists** → **New list**.
2. En **Player**, elige tu app. StreamCow ajusta el formato y las opciones.
3. Si quieres, limita la selección en **Selection by provider, group and country**. Debajo se indica cuántos canales quedan.
4. Pulsa **Save** y copia la dirección con **Copy list**. **Copy EPG** copia la dirección de la guía.

![Ventana para una lista de canales nueva](d-list-add "Para VLC, StreamCow elige HLS y solo canales sin cifrar")

Lo mejor es crear una lista por dispositivo. **New address** anula la dirección anterior por si ha caído en malas manos.

### En VLC

*Medio → Abrir ubicación de red* y pega la dirección. *Ver → Lista de reproducción* muestra los canales.

### En apps de IPTV

Añade la dirección como lista M3U y la de la guía como fuente XMLTV. La mayoría de las listas ya incluye la guía.

## Acceso Xtream

Algunas apps piden servidor, usuario y contraseña. Cada espectador lo crea en [su propia página](doc:browser):

1. Abre **Access** y escribe un nombre.
2. En **Type**, elige **Xtream** y pulsa **Create**.
3. En la app, elige «Xtream Codes» e introduce los tres datos.

![Página de accesos para espectadores](d-w-access "Los espectadores crean sus accesos si su paquete lo permite")

## Accesos sueltos

En **Stream access** creas un token para HLS, DASH o MPEG-TS, por ejemplo para un script o un reproductor multimedia.

> [!WARNING] El token solo se muestra una vez. Quien conozca la dirección ve la tele con tu cuenta. No la compartas.

## Límites

Cada lista y cada token cuentan como un dispositivo, y cada reproducción cuenta para el límite de transmisiones. Con un certificado autofirmado, algunas apps rechazan la conexión. En ese caso solo ayuda un [certificado válido](doc:access).
