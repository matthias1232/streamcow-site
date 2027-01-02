---
nav: Resumen
title: Documentación de StreamCow: configuración y uso
description: El manual completo de StreamCow: instalar el servidor, añadir proveedores y listas, vincular Kodi, grabar, crear usuarios, actualizar y hacer copias.
---
# Configurar y usar StreamCow

StreamCow funciona en tu propio servidor y reúne suscripciones de streaming, listas de reproducción y Plex en una sola lista de canales para Kodi, el navegador y otras apps. Aquí se explica cómo configurarlo y qué hace cada página de la interfaz.

![Página inicial de la interfaz con los canales en marcha](now "La página «Now»: qué se está viendo, quién lo ve y cómo están las fuentes")

> [!NOTE] La interfaz web está en inglés y alemán. Por eso este manual usa los nombres en inglés, en negrita, tal como aparecen en pantalla. El add-on de Kodi sí está en español.

## El camino más corto hasta la primera imagen

1. [Instala el servidor](doc:install): un comando en un equipo con Linux, una máquina virtual ya preparada, un [contenedor de Proxmox](doc:proxmox) o un [archivo Compose](doc:compose).
2. [Inicia sesión y añade la primera fuente](doc:start), por ejemplo una suscripción de TV o una lista M3U.
3. [Conecta Kodi](doc:kodi) o [mira la tele en el navegador](doc:browser).

Calcula algo más de media hora para estos tres pasos. Lo demás se puede configurar después, poco a poco.

## ¿Qué quieres hacer?

| Objetivo | Capítulo |
|---|---|
| Añadir una suscripción como Zattoo, Joyn o waipu.tv | [Proveedores](doc:providers) |
| Usar o2 TV, blue TV, Salt TV y otros con Telerising | [Telerising y easyEPG](doc:telerising) |
| Añadir una fuente M3U o Xtream propia | [Fuentes propias](doc:sources) |
| Crear un canal con una lista de Plex | [Canales 24/7 con Plex](doc:plex) |
| Conectar un proveedor por proxy o SmartDNS | [Proxies y DNS](doc:network) |
| Ordenar canales y elegir fuentes de reserva | [Lista de canales](doc:channels) |
| Grabar programas | [Grabaciones](doc:recordings) |
| Conectar VLC o una app de IPTV | [Otras apps](doc:apps) |
| Dar acceso a familiares o amigos | [Usuarios y paquetes](doc:users) |
| Ver la tele fuera de casa | [Dirección, puertos y certificado](doc:access) |
| Dejar que una IA configure canales, guía y Plex | [Asistente de IA](doc:assistant) |
| Actualizar y hacer copias de seguridad | [Mantenimiento](doc:maintenance) |
| Encontrar un fallo | [Solución de problemas](doc:trouble) |
| Consultar los ajustes finos del `.env` | [Variables de entorno](doc:env) |

## Cómo encaja todo

- Los **Providers** son tus fuentes: suscripciones de TV, Telerising, listas propias y Plex.
- Cada canal de una fuente es al principio un servicio independiente. StreamCow une los servicios iguales en un solo canal con varias fuentes.
- Tus dispositivos solo hablan con StreamCow, nunca directamente con el proveedor.
- Los canales cifrados siguen cifrados durante todo el camino. Solo se descifran en tu dispositivo, como se explica en [Detalles técnicos](doc:internals).

## Lo que StreamCow no es

- No incluye canales. Necesitas tu propia cuenta con cada proveedor y debes cumplir sus condiciones.
- No admite tarjetas de antena, cable o satélite. Para eso, la opción adecuada es Tvheadend.
- Los canales cifrados se pueden ver, pero no grabar.

Las imágenes proceden de un servidor de prueba y casi todos sus canales son inventados.
