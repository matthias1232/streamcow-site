---
slug: grabaciones
nav: Grabaciones
title: Grabar la TV con StreamCow: programas y series
description: Graba programas sueltos, series enteras e incluso programas ya emitidos con StreamCow. Con carpeta, conservación, márgenes de tiempo y límites.
---
# Grabaciones

StreamCow graba en el servidor. No hace falta que Kodi ni el navegador estén abiertos.

## Qué se puede grabar

| | Fuente sin cifrar | Solo con Widevine |
|---|---|---|
| Programa futuro | sí | no |
| Programa en emisión | sí, el principio perdido se recupera del archivo | no |
| Ya emitido | sí, hasta 3 días atrás, según lo que permita la fuente | no |

Si un canal tiene varias fuentes, basta con una sin cifrar. La ley y las condiciones de tu proveedor determinan si puedes grabar un programa.

## Grabar

**En Kodi:** Elige el programa en la guía y pulsa *Grabar*. Un punto azul indica que todavía se puede hacer aunque ya se haya emitido.

**En el navegador:** Abre el programa en **Programme** y grábalo, o fija una hora en **Recordings**, pestaña **Timers**, con **Create timer**.

![Lista de grabaciones terminadas en Kodi](recordings "Grabaciones en Kodi")

## Reglas para series

1. **Recordings** → **Series rules** → **Create series rule**.
2. Indica el título y los días. **Full-text search** busca también en el subtítulo y la descripción.
3. **Max. recordings** limita la cantidad; 0 significa sin límite.
4. **Apply** programa de inmediato lo que ya aparece en la guía.

![Reglas para series en el navegador](autorec "Una regla para una serie policíaca")

Una regla vale para todos los canales. Cuanto más preciso sea el título, menos resultados no deseados habrá.

## Carpeta y conservación

En **Settings** → **Recordings**:

![Ajustes, pestaña Recordings](d-set-rec "Ajustes, pestaña «Recordings»")

| Campo | Por defecto | Significado |
|---|---|---|
| **Recording directory** | `/data/dvr` | ruta dentro del contenedor, no en el servidor |
| **Retention (days)** | 30 | las más antiguas se borran; 0 lo conserva todo |
| **Start padding (minutes)** | 10 | empieza antes |
| **End padding (minutes)** | 10 | termina después |

> [!WARNING] Si quieres guardar las grabaciones para siempre, pon la conservación en 0.

### Grabar en otro disco

Deja la carpeta en `/data/dvr` y monta ahí la tuya, en este ejemplo `/mnt/tv`. Como root:

```bash
mkdir -p /mnt/tv
chown 1000:1000 /mnt/tv
cd /opt/streamcow
nano docker-compose.override.yml
```

Contenido del archivo. Si ya existe, añade solo las dos últimas líneas dentro de `app`:

```text
services:
  app:
    volumes:
      - /mnt/tv:/data/dvr
```

Después ejecuta `docker compose up -d`. Lo mejor es copiar antes las grabaciones existentes a la carpeta nueva.

## Ver y descargar

Las grabaciones aparecen en Kodi, en *TV* → *Grabaciones*, y en el navegador, en **Recordings**. Los espectadores solo ven en su página sus propias grabaciones, y allí también pueden descargarlas.
