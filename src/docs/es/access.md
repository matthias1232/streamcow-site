---
slug: acceso
nav: Dirección, puertos, certificado
title: StreamCow: puertos, certificado y acceso desde fuera
description: Qué puertos necesita StreamCow, cómo ver la tele fuera de casa con seguridad, abrir la administración y obtener un certificado de Let's Encrypt.
---
# Dirección, puertos y certificado

StreamCow separa por completo lo que necesitan los dispositivos de la administración. Solo un puerto debe estar abierto a internet.

## Los cuatro puertos

| Puerto | Para qué | Accesible desde |
|---|---|---|
| 443 | dispositivos, transmisiones, listas de canales, repositorio de Kodi y página para espectadores | cualquier sitio |
| 8443 | administración | solo red local y lista de permitidos |
| 5000 | interfaz de Telerising | solo red local y lista de permitidos |
| 4000 | interfaz de easyEPG | solo red local y lista de permitidos |

Los cuatro usan únicamente HTTPS y comparten el mismo certificado.

## Ver la tele fuera de casa

1. En el router, redirige solo el puerto 443 al servidor.
2. Haz que un dominio apunte a tu conexión. Si tu IP cambia, ayuda un servicio de DNS dinámico.
3. Consigue un certificado válido, como se explica más abajo.
4. Escribe el dominio en **Settings** → **Access**, en **Fixed hostname (optional)**, y pulsa **Apply hostname**.

A partir de ahí, ese nombre aparece en todas las direcciones que entrega StreamCow: listas de canales, accesos, vinculación y repositorio de Kodi. Si lo dejas vacío, se usa el nombre con el que se abre el servidor en cada momento.

![Ajustes, pestaña Access, con el nombre, la lista de permitidos y los proxies](d-set-access "Ajustes, pestaña «Access»")

> [!TIP] Si el dominio funciona fuera pero no en casa, tu router no admite NAT loopback. Añade el dominio con la IP local del servidor en el router o en tu servidor DNS.

## Abrir la administración al exterior

Desde fuera, la administración solo responde a las direcciones que permitas de forma expresa.

1. Abre **Settings** → **Access**.
2. En **Allowlist** (lista de permitidos), pulsa **+ Entry**. Se admiten direcciones IPv4 e IPv6, rangos y nombres DNS. **+ My address** añade la que estás usando.
3. **Applies to** decide si la entrada vale para todo o solo para la administración, Telerising o easyEPG.
4. Pulsa **Save and apply** y después **Confirm** dentro del tiempo indicado. Sin esa confirmación, StreamCow restaura las reglas anteriores para que no te quedes fuera.

StreamCow vuelve a resolver los nombres DNS con regularidad, algo práctico si la dirección cambia.

Si aun así te has quedado fuera, este comando vacía la lista en el servidor:

```bash
cd /opt/streamcow
docker compose exec app python -m streamcow.cli access-reset
```

## Proxy inverso propio

Si tienes un proxy propio delante de StreamCow, escribe su dirección en **Trusted proxies**, una por línea. Solo entonces cuenta la dirección real del visitante que llega en `X-Forwarded-For`. Sin esa entrada, StreamCow solo ve el proxy.

El proxy debe conectarse a StreamCow por HTTPS y transmitir el nombre de host original.

## Certificado

| Tipo | Adecuado para |
|---|---|
| Autofirmado | la red local. El navegador avisa una vez y en Kodi activas **Confiar en cualquier certificado**. |
| Let's Encrypt | un dominio propio. Sin avisos, y StreamCow lo renueva solo. |
| Certificado propio | si ya tienes uno, por ejemplo un certificado comodín |

Lo más fácil es elegirlo durante la [instalación](doc:install).

### Cambiar el certificado después

La interfaz todavía no tiene una página para esto. Se puede hacer desde la página de la API integrada, que usa tu sesión:

1. Inicia sesión como administrador y abre `https://<servidor>:8443/docs`.
2. Busca la entrada adecuada y pulsa *Try it out*.
3. Rellena los valores y pulsa *Execute*.

Let's Encrypt por el puerto 443, con `POST /api/system/acme/request`:

```text
{ "method": "tls-alpn", "domains": ["tv.example.org"], "email": "tu@example.org" }
```

Un certificado propio se sube con `POST /api/system/certificate/upload`. Con `"check_only": true` solo se comprueba.

Si no puedes abrir el puerto 443 o necesitas un certificado comodín, Let's Encrypt también funciona por DNS: guarda los datos de acceso con `PUT /api/system/acme/providers/{provider}` y solicita el certificado con el método `dns-api`. Se admiten Cloudflare, Hetzner, deSEC, DuckDNS y AutoDNS.

## Cambiar los puertos después

Los puertos de Telerising y easyEPG están en **Settings** → **Access**. **Apply port** los guarda.

Los puertos 443 y 8443 se cambian en la misma página de la API con `PUT /api/system/access`. Un puerto de administración nuevo se debe confirmar en la nueva dirección en 60 segundos; si no, vuelve el anterior. Si cambias el puerto de los dispositivos, los ya vinculados necesitan la nueva dirección.
