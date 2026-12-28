---
slug: problemas
nav: Solución de problemas
title: Problemas con StreamCow: pantalla negra, acceso, cortes
description: Soluciones a problemas frecuentes de StreamCow: administración inaccesible, Kodi sin canales, pantalla negra, cortes, guía ausente y límites de uso.
---
# Solución de problemas

Primero averigua dónde está el fallo. Si el canal funciona en el navegador, en la página **Now**, el servidor y la fuente están bien y el problema es el dispositivo. Si tampoco funciona ahí, mira en **Providers**.

## Instalación

### «These ports are already in use»

Otro programa usa uno de los puertos, a menudo un servidor web en el 443. El instalador indica cuál. Ciérralo o elige otros puertos, por ejemplo `--port 4443 --admin-port 9443`.

### Sin certificado de Let's Encrypt

El dominio debe apuntar a tu conexión y el puerto 443 de internet debe llegar al servidor. StreamCow sigue intentándolo. Mientras tanto puedes abrir la administración con la dirección IP.

## Inicio de sesión y acceso

### La administración no responde desde fuera

Es intencionado: el puerto 8443 solo responde a tu red local y a la [lista de permitidos](doc:access).

### Te has quedado fuera

Desde tu red local funciona casi siempre. Si no, ayuda `access-reset`, consulta [Mantenimiento](doc:maintenance).

### Los espectadores ven «No active package»

El paquete predeterminado solo permite iniciar sesión. Asigna un [paquete](doc:users) en **Users**.

## Kodi

### Kodi no puede abrir la fuente

Con un certificado autofirmado, la dirección debe terminar en `|verifypeer=false`: `https://<servidor>/repo/|verifypeer=false`.

### No hay canales tras la instalación

El dispositivo aún no está vinculado o la **Dirección del servidor** no es correcta. Empieza por `https://` y no lleva el puerto de administración 8443. Con un certificado autofirmado, **Confiar en cualquier certificado** debe estar activado.

### Faltan algunos canales

El dispositivo indica que no tiene Widevine y StreamCow oculta los canales cifrados. En **My devices** ves lo que ha comunicado. Revisa también **Channels** → **Visibility**.

### Un código no funciona

Los códigos de vinculación valen poco tiempo. Vuelve a iniciar la vinculación en el televisor.

## Reproducción

### La pantalla se queda en negro, con o sin sonido

En los canales del grupo RTL, la causa más frecuente es [HDCP](doc:channels). La prueba de Widevine y HDCP de los ajustes del add-on indica qué admite tu dispositivo. Una segunda fuente para el canal lo soluciona.

### La imagen va a saltos o se para a cargar

1. En Kodi, inicia la prueba de conexión desde la barra del reproductor y acepta la recomendación.
2. Conecta el dispositivo por cable en lugar de wifi.
3. ¿Va **Video** por un proxy lento? Prueba a ponerlo sin proxy.

### «Límite alcanzado»

Todas las transmisiones permitidas están en uso. Kodi indica qué dispositivo está reproduciendo. Detén ahí la reproducción o en **Live**, o sube el límite del [usuario o paquete](doc:users) o del [proveedor](doc:providers).

### Algunos canales no funcionan en VLC

VLC no admite Widevine. Usa Kodi o el navegador.

## Proveedores

### «sign-in needed» o «error»

Pulsa **Check** y después **Sign in again**. ¿Puedes entrar en la web del proveedor con los mismos datos? Si no, el problema es la cuenta.

### País equivocado

El proveedor avisa de un bloqueo geográfico o no muestra canales. Necesitas un [proxy o SmartDNS](doc:network) en el país adecuado. Empieza con **Same for all**.

### Plex no se conecta

Si has creado un proxy con **VPN (allowed for Plex)**, Plex solo usa ese. Comprueba en **Proxies** que esté activado y responda a **Test**. Si no es eso, usa **Sign in again** en la tarjeta de Plex.

### Telerising no responde

Mira su estado en **Settings** → **Services** y pulsa **Restart**. Si falta el contenedor, `docker compose up -d` lo inicia.

## Guía

### Canales sin guía

Activa el filtro **Only without source or EPG** en la lista de canales y asigna una [fuente de la guía](doc:epg).

### Las horas no coinciden

Revisa `TZ` en el `.env`, consulta [Mantenimiento](doc:maintenance).

## Leer el registro

En **Status** → **Log** sigues el registro en directo. Para un caso difícil:

1. En **Debug level**, elige el nivel y la duración, marca el área adecuada y pulsa **Enable**.
2. Provoca otra vez el fallo.
3. Filtra por el nombre del canal con **Search**.

![Registro con nivel de depuración, áreas y filtros](d-log "Al terminar el tiempo, el registro de depuración se desactiva solo")

> [!WARNING] Quita contraseñas, tokens y direcciones antes de compartir fragmentos o publicarlos en un foro.
