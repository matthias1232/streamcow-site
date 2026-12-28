---
slug: guia-teletexto
nav: Guía y teletexto
title: Guía de TV (EPG) y teletexto en StreamCow
description: De dónde obtiene StreamCow la guía de TV, cómo añadir fuentes XMLTV, corregir asociaciones equivocadas y activar el teletexto para Kodi y navegador.
---
# Guía (EPG) y teletexto

La mayoría de los proveedores incluye su guía. Solo necesitas otra fuente para los canales que no la tienen.

![Parrilla de la guía en el navegador](webguide "La página «Programme» muestra todos los canales en una línea de tiempo")

## De dónde sale la guía

- del propio proveedor
- del enlace de la guía de una [fuente propia](doc:sources)
- de [easyEPG](doc:telerising), que ya viene integrado
- de cualquier dirección XMLTV que añadas

## Añadir una fuente XMLTV

1. **EPG sources** → **Create source**.
2. Escribe el nombre y la dirección.
3. **Interval (minutes)** indica cada cuánto se recarga. Dos veces al día (720) basta casi siempre.
4. **Priority:** primero se consulta el número más bajo.
5. Pulsa **Create** y después **Refresh now**.

![Ventana para crear una fuente de la guía](d-epg-add "Los archivos grandes tardan unos minutos la primera vez")

**Determine mappings automatically** asocia los canales de la fuente con los tuyos.

## Guía equivocada o ausente

1. Abre **Channels** y activa el filtro **Only without source or EPG**. Así ves todo lo que falta.
2. Despliega el canal. En **EPG sources** aparecen todas las fuentes que lo conocen.
3. Arrastra la correcta hacia arriba o elige la entrada adecuada con **Change match**.
4. **Reset** vuelve a la asociación automática.

Si todas las horas están desplazadas una o dos horas, la zona horaria del servidor no es correcta. Está en el archivo `.env` como `TZ`, consulta [Mantenimiento](doc:maintenance).

## Activar el teletexto

El teletexto está desactivado por defecto. Se activa una sola vez en el servidor. Como root, crea junto al archivo Compose un segundo archivo, `/opt/streamcow/docker-compose.override.yml`:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    environment:
      STREAMCOW_TELETEXT: "1"
EOF
docker compose up -d
```

Si el archivo ya existe, añade solo las líneas que falten. Se conserva al actualizar. Hay más opciones del teletexto en [Variables de entorno](doc:env#teletexto). Después, **Teletext** muestra las fuentes y cuántos canales cubren.

![Página 100 del teletexto sobre la imagen en Kodi](teletext "Así se ve el teletexto en Kodi")

En la lista de canales, **Teletext sources** decide qué fuente usa cada canal.
