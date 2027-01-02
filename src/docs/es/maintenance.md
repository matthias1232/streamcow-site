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

Si usas Podman, cambia `docker compose` por `podman-compose` y `docker` por `podman`. Si iniciaste los contenedores con un [archivo Compose](doc:compose) propio, valen los comandos de ese capítulo.

## Actualizar

Ejecuta otra vez el comando de instalación. Reconoce la instalación existente y solo la actualiza. Los datos, las cuentas y los ajustes se conservan.

```installer
```

También se actualizan Telerising, easyEPG y el add-on de Kodi. Elige un momento en que nadie esté viendo la tele y no haya grabaciones, porque los contenedores se reinician.

Si elegiste otra carpeta, indícala de nuevo con `--dir`. La [máquina virtual ya preparada y el contenedor de Proxmox](doc:install) se actualizan solos por la noche.

## Copia de seguridad

Un comando guarda todo lo importante en un archivo:

```installer
--backup /root/streamcow.tar.gz
```

Contiene la base de datos, los ajustes, las claves, los certificados, Telerising y easyEPG. Mientras tanto, StreamCow sigue funcionando. Las grabaciones pueden ser muy grandes y por eso no se incluyen; con `--with-recordings` se añaden. Si en lugar de un archivo indicas una carpeta que ya existe, el archivo lleva la fecha como nombre.

> [!WARNING] El archivo contiene claves y datos de acceso. Guárdalo protegido, mejor en otro equipo.

### En la máquina virtual y el contenedor de Proxmox

En Proxmox, lo más fácil es guardar la [máquina o el contenedor entero](doc:proxmox#copia-de-seguridad-y-restauracion). Si no, el script ya está ahí:

```bash
sudo sh /var/lib/streamcow-install.sh --backup /root/streamcow.tar.gz
```

### Cada noche, sin hacer nada

```bash
mkdir -p /root/copias
echo '15 4 * * * root sh /root/streamcow-install.sh --backup /root/copias && find /root/copias -name "streamcow-*.tar.gz" -mtime +14 -delete' > /etc/cron.d/streamcow
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/install/install.sh -o /root/streamcow-install.sh
```

Hace una copia a las 4:15 y borra las de más de 14 días. Copia la carpeta con regularidad a otro equipo. Los sistemas mínimos no tienen cron: instala el paquete `cron` o `cronie`.

## Restaurar o trasladar

Copia el archivo al equipo. En uno nuevo sin StreamCow, este comando lo instala todo y carga la copia:

```installer
--restore /root/streamcow.tar.gz
```

Si StreamCow ya funciona ahí, la copia solo sustituye sus datos con `--overwrite`:

```installer
--restore /root/streamcow.tar.gz --overwrite
```

Después vuelven a valer los usuarios, las contraseñas y los puertos de la copia, y los dispositivos siguen vinculados. Si el servidor antiguo usaba una dirección IP, StreamCow toma la del equipo nuevo. En ese caso, cámbiala también en los dispositivos. Un nombre como `tv.example.org` se mantiene; con `--host` indicas otro.

También puedes pasar de Docker a Podman y de la máquina virtual a un Linux normal.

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
