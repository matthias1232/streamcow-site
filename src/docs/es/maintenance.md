---
slug: mantenimiento
nav: Actualizar y copias
title: Actualizar StreamCow, copias de seguridad y traslado
description: Actualiza StreamCow, guarda la base de datos y las claves, trasládalo a otro servidor y consulta los comandos para registros, reinicio y contraseña.
---
# Actualizaciones, copias de seguridad y comandos

Todos los comandos de esta página se ejecutan como root en el servidor, en la carpeta de la instalación:

```bash
sudo -i
cd /opt/streamcow
```

Si usas Podman, cambia `docker compose` por `podman-compose` y `docker` por `podman`.

## Actualizar

Ejecuta otra vez el comando de instalación. Reconoce la instalación existente y solo la actualiza. Los datos, las cuentas y los ajustes se conservan.

```installer
```

También se actualizan Telerising, easyEPG y el add-on de Kodi. Elige un momento en que nadie esté viendo la tele y no haya grabaciones, porque los contenedores se reinician.

Si elegiste otra carpeta, indícala de nuevo con `--dir`. La [máquina virtual ya preparada y el contenedor de Proxmox](doc:install) se actualizan solos por la noche.

## Copia de seguridad

Una copia debe incluir tres cosas:

| Qué | Por qué |
|---|---|
| `.env` | contiene la clave sin la que no se pueden leer los datos de acceso guardados |
| Base de datos | proveedores, canales, usuarios, ajustes y grabaciones programadas |
| Volúmenes | certificados, Telerising, easyEPG, logotipos y grabaciones |

```bash
mkdir -p /root/streamcow-backup
cp -p .env docker-compose*.yml /root/streamcow-backup/
docker compose exec -T db pg_dump -U streamcow -h 127.0.0.1 -p 5433 streamcow > /root/streamcow-backup/streamcow.sql
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v:ro -v /root/streamcow-backup:/b alpine tar czf /b/$v.tgz -C /v .
done
```

El volumen `streamcow_data` contiene además las grabaciones y puede ser muy grande. Si lo necesitas, guárdalo de la misma forma.

> [!WARNING] La copia contiene claves y datos de acceso. Guárdala protegida, mejor en otro equipo.

## Restaurar o trasladar

1. Instala StreamCow en el servidor nuevo de la forma habitual.
2. Copia la línea `STREAMCOW_SECRET_KEY` del `.env` antiguo al nuevo. No cambies `STREAMCOW_DB_PASSWORD`.
3. Restaura la base de datos:

```bash
docker compose stop app front addons
docker compose exec -T db dropdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db createdb -U streamcow -h 127.0.0.1 -p 5433 streamcow
docker compose exec -T db psql -q -U streamcow -h 127.0.0.1 -p 5433 streamcow < /root/streamcow-backup/streamcow.sql
```

4. Restaura los volúmenes e inicia todo:

```bash
for v in front caddy telerising easyepg; do
  docker run --rm -v streamcow_$v:/v -v /root/streamcow-backup:/b alpine tar xzf /b/$v.tgz -C /v
done
docker compose up -d
```

Si el servidor mantiene su dirección, todos los dispositivos siguen vinculados. Con el volumen `front` se recuperan también el nombre, los puertos y el certificado del servidor antiguo. Después vuelven a valer tus contraseñas anteriores.

## Comandos útiles

| Tarea | Comando |
|---|---|
| ¿Funcionan todos los contenedores? | `docker compose ps` |
| Seguir el registro | `docker compose logs -f app` |
| Reiniciar el servidor | `docker compose restart app` |
| Parar e iniciar todo | `docker compose down` y después `docker compose up -d` |
| Sin acceso: vaciar la lista de permitidos | `docker compose exec app python -m streamcow.cli access-reset` |
| ¿Hay una grabación en marcha o a punto de empezar? | `docker compose exec app python -m streamcow.cli busy` |

El comando de instalación crea una contraseña nueva para `admin`:

```installer
--reset-password
```

## Ajustes en el .env

La dirección, los puertos y el certificado del `.env` son solo valores iniciales. Después de instalar, vale lo que esté configurado en StreamCow. La zona horaria sí se cambia ahí, por ejemplo `TZ=Europe/Madrid`, y después se ejecuta `docker compose up -d`.

Las demás variables, con su valor por defecto y los posibles, están en [Variables de entorno](doc:env).

Tus propios añadidos van en `docker-compose.override.yml`. Cada actualización sustituye el `docker-compose.yml`.

## Desinstalar

> [!WARNING] `down -v` lo borra todo: base de datos, grabaciones y ajustes. No se puede deshacer.

```bash
docker compose down -v
rm -r /opt/streamcow
```
