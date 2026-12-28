---
slug: tecnica
nav: Detalles técnicos
title: Cómo funciona StreamCow: estructura, Widevine, API
description: Cómo está hecho StreamCow, qué camino sigue una transmisión, cómo trata Widevine y los datos de acceso, además de la API, la importación y las variables.
---
# Detalles técnicos

Para quien quiera saber qué ocurre por dentro. Para configurar StreamCow no necesitas este capítulo.

## Estructura

```text
Kodi, navegador, VLC
      │  HTTPS
      ▼
Caddy        443 dispositivos · 8443 administración · 5000 Telerising · 4000 easyEPG
      │  solo interno
      ▼
StreamCow    Python con FastAPI  ──  PostgreSQL
      │
      ▼
Proveedor    directo, por proxy o con SmartDNS
```

Desde fuera solo se llega a Caddy. La base de datos, el servidor, Telerising y easyEPG escuchan únicamente en `127.0.0.1`.

## El camino de una transmisión

1. El dispositivo pide un canal y se identifica con su token.
2. StreamCow comprueba el paquete y los límites, y elige la primera fuente libre.
3. Obtiene el manifiesto del proveedor, unifica la línea de tiempo y sustituye las direcciones por las suyas.
4. Los segmentos de vídeo pasan por el servidor hasta el dispositivo. Si varias personas ven el mismo canal, cada segmento se descarga una sola vez siempre que sea posible.
5. Si la fuente falla, StreamCow continúa con la siguiente.

Por tanto, todo el tráfico pasa por el servidor. Un canal en HD necesita entre 5 y 8 Mbit/s por espectador, y fuera de casa cuenta la velocidad de subida de tu conexión.

## Canales cifrados

StreamCow no descifra nada y nunca ve una clave.

- Los segmentos cifrados se entregan sin cambios.
- La petición de licencia de tu dispositivo llega sin cambios al proveedor, y la respuesta vuelve sin cambios.
- El descifrado se hace en el módulo Widevine de tu dispositivo.

Por eso estos canales no se pueden grabar, y los dispositivos sin Widevine no pueden mostrarlos.

## Datos de acceso y dispositivos

- Las contraseñas de tus proveedores se guardan cifradas en la base de datos, con la clave en el `.env`.
- Cada dispositivo recibe un token propio al vincularse. Puedes bloquearlo por separado.
- Sin vinculación no hay canales, ni guía, ni transmisiones.

## API

La descripción de todas las funciones está en tu servidor, en `https://<servidor>:8443/docs`. Las peticiones que hagas desde ahí usan tu sesión y cambian datos reales.

## Importar datos

Un archivo JSON permite traer cuentas, canales, usuarios y listas de otro sistema:

```bash
docker compose exec -T app python -m streamcow.cli import --dry-run - < import.json
docker compose exec -T app python -m streamcow.cli import - < import.json
```

El primer comando solo cuenta, el segundo escribe.

## Variables de entorno útiles

Van en `app` → `environment`, dentro de `docker-compose.override.yml`, como se muestra en el apartado del [teletexto](doc:epg).

| Variable | Por defecto | Efecto |
|---|---|---|
| `STREAMCOW_TELETEXT` | 0 | con 1 se activa el teletexto |
| `STREAMCOW_EPG_CACHE_MB` | 32 | memoria para la guía |
| `STREAMCOW_IDLE_TRIM_S` | 300 | libera memoria tras esos segundos sin actividad |

## Licencias

El servidor tiene licencia MIT y el add-on de Kodi, GPL-2.0-or-later. StreamCow es un proyecto independiente, sin relación con proveedores de TV, Kodi, Plex ni Tvheadend.
