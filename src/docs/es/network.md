---
slug: proxy-dns
nav: Proxies y DNS
title: Proxy y SmartDNS por proveedor de TV en StreamCow
description: Conecta cada proveedor de TV por proxy o SmartDNS en StreamCow, por separado para inicio de sesión, manifiesto, vídeo y licencia. Con prueba integrada.
---
# Proxies y DNS por proveedor

Muchos proveedores solo emiten en su propio país. En StreamCow decides para cada uno por qué camino se llega a él. En tus dispositivos no hay que cambiar nada, porque solo hablan con StreamCow.

Respeta las condiciones de tu proveedor. No todos permiten el uso desde el extranjero o por un proxy.

## Crear un proxy

1. Abre **Proxies** y pulsa **Proxy**.
2. Escribe el nombre y la dirección, por ejemplo `socks5h://192.0.2.10:1080` o `http://usuario:clave@192.0.2.10:8080`.
3. Pulsa **Save** y comprueba con **Test** si el proxy responde.

![Ventana para crear un proxy](d-proxy-add "Se admiten http, https, socks5 y socks5h")

Con `socks5h`, el proxy también resuelve los nombres, y suele ser la mejor opción. Activa **VPN (allowed for Plex)** solo en un proxy que deba usar [Plex](doc:plex).

## Asignarlo a un proveedor

Abre **Proxy** en el menú de la tarjeta del proveedor. Se elige por tipo de petición:

![Ventana de proxy de un proveedor con cuatro campos](proxy "Cuatro tipos de peticiones, cada uno por separado")

| Petición | Volumen | Nota |
|---|---|---|
| **Sign-in & API** | poco | aquí los proveedores casi siempre comprueban el país |
| **Manifest** | poco | igual |
| **Video** | muchísimo | ir directo ahorra tráfico del proxy si el proveedor lo permite |
| **Licence (DRM)** | poco | solo en canales cifrados |

**Same for all** cambia los cuatro a la vez. Empieza por ahí. Cuando el canal funcione, prueba a poner **Video** en **Direct (no proxy)**.

Si una cuenta concreta debe ir por otro camino, activa en ella **Own proxies for this identity**. **Proxies** → **Assignment** muestra el conjunto.

### Cambio en caso de fallo

En **Failure & switching (experts)** hay dos valores: cuánto espera StreamCow una respuesta antes de pasar a la siguiente fuente (8 segundos por defecto) y durante cuánto tiempo se evita un canal que ha fallado (5 minutos). Con un proxy lento, la espera puede ser algo mayor.

## SmartDNS

Un servicio SmartDNS solo desvía determinados nombres. Para usarlo se crea un conjunto DNS.

1. **DNS** → **Add DNS set**.
2. Rellena **Primary** y, mejor aún, también **Secondary**. Sirve una IP, un nombre de servidor o una dirección como `https://dns.example.net/dns-query`.
3. Activa **Default for all** solo si debe valer para todos los proveedores sin proxy.

![Ventana para añadir un conjunto DNS](d-dns-add "Los dos servidores deberían ser del mismo servicio")

Después elige el conjunto en la tarjeta del proveedor, en **DNS of the provider**, o para una sola cuenta en **DNS of this account**.

![Página DNS con un conjunto creado](dns "Un conjunto DNS con dos servidores y, debajo, las reglas")

> [!TIP] Los servicios SmartDNS suelen pedir que registres tu IP pública. **Test** te la muestra y compara las respuestas con el DNS del sistema.

## ¿Qué tiene prioridad?

1. Lo elegido en la cuenta.
2. Lo elegido en el proveedor.
3. El conjunto predeterminado, pero solo sin proxy.

Un conjunto DNS elegido de forma expresa sustituye al proxy. **System DNS** lo mantiene. Plex no permite elegir DNS, consulta [Plex por un proxy VPN](doc:plex#plex-por-un-proxy-vpn).
