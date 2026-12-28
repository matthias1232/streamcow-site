---
slug: variables-entorno
nav: Variables de entorno
title: StreamCow: todas las variables del .env y su valor
description: Todas las variables de entorno de StreamCow con su valor por defecto y los posibles: puertos, identidades anónimas, teletexto y canales 24/7.
---
# Todas las variables de entorno

Casi todo se configura en la interfaz. Para lo demás hay variables en el archivo `/opt/streamcow/.env`. Aquí están todas, con su valor por defecto y los valores posibles. Solo necesitas las que quieras cambiar.

## Definir variables

Las variables de [Ajustes básicos](#ajustes-basicos) funcionan directamente desde el `.env`. Las demás solo llegan al servidor si le pasas el archivo, algo que se hace una sola vez. Si `docker-compose.override.yml` ya existe, añade solo la línea `env_file: .env` debajo de `app`. Si no, créalo como root:

```bash
cd /opt/streamcow
cat > docker-compose.override.yml <<'EOF'
services:
  app:
    env_file: .env
EOF
```

El archivo se conserva al actualizar.

Después basta una línea por variable al final del `.env`, por ejemplo:

```text
STREAMCOW_ANON_IDENTITIES=3
STREAMCOW_TELETEXT=1
```

```bash
docker compose up -d
```

El último comando aplica el cambio y reinicia el servidor. Las reproducciones en marcha se cortan un momento. `docker compose restart` no es suficiente.

> [!TIP] Para volver al valor por defecto, borra la línea. Un valor vacío no siempre equivale al valor por defecto. Escribe los decimales con punto. Si el servidor deja de arrancar tras un cambio, `docker compose logs app` muestra el motivo.

## Códigos de los proveedores

Algunas variables esperan una lista de proveedores. Se usan estos códigos:

| Proveedor | Código |
|---|---|
| xploreTV | `xploretv` |
| Joyn Alemania, Austria | `joyn`, `joynat` |
| ORF ON | `orfon` |
| PŸUR | `pyurde` |
| simpliTV | `simplitv` |
| Teleboy | `teleboych` |
| waipu.tv | `waipu` |
| Yallo | `yalloch` |
| Zattoo Alemania, Austria, Suiza | `zattoode`, `zattooat`, `zattooch` |
| Listas propias | `custom` |

## Ajustes básicos

El instalador escribe estos valores. La dirección, los puertos y el certificado solo cuentan en el primer arranque. Después vale lo configurado en StreamCow, consulta [Dirección, puertos y certificado](doc:access).

```env setup
```

## Solo para el instalador

No van en el `.env`, sino delante de `sh` al ejecutar el instalador, por ejemplo `sudo STREAMCOW_ENGINE=podman sh`.

```env installer
```

## Proveedores e identidades

En [Proveedores](doc:providers#transmisiones-simultaneas-e-identidades) se explica qué es una identidad.

```env accounts
```

## Reproducción y cambio de fuente

```env sessions
```

## Transmisiones y rebobinado

```env streams
```

## Comprobación de las fuentes

```env scan
```

## Guía de programas

```env epg
```

## Teletexto

```env teletext
```

## Plex

```env plex
```

## Canales 24/7 de Plex

Los valores por defecto mantienen bajo el tráfico. Para la mayoría de servidores solo interesan los cinco primeros.

```env p247
```

## Complemento de Kodi

```env kodi
```

## Inicio de sesión y seguridad

```env security
```

## Rendimiento y memoria

Cambia algo aquí solo si quieres resolver un problema concreto.

```env performance
```

## Registro y diagnóstico

```env debug
```

## Valores internos

La imagen o el archivo Compose ya los ponen bien, o están pensados para desarrolladores. Déjalos como están.

```env internal
```
