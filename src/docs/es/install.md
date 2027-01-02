---
slug: instalacion
nav: Instalación
title: Instalar StreamCow: Linux, Docker, Podman, VM o Proxmox
description: Instala StreamCow en Linux con un solo comando, como máquina virtual, contenedor de Proxmox o con Docker Compose. Con requisitos y opciones.
---
# Instalar StreamCow

Hay cinco formas:

| Opción | Para quién |
|---|---|
| [Un comando](#opcion-1-un-comando) | ya tienes un equipo con Linux |
| [Máquina virtual ya preparada](#opcion-2-maquina-virtual-ya-preparada) | tienes Proxmox, VMware, Hyper-V o VirtualBox y no quieres ocuparte del sistema |
| [Contenedor de Proxmox](#opcion-3-contenedor-de-proxmox-ya-preparado) | tienes Proxmox, gasta menos que una máquina virtual. [Guía con imágenes](doc:proxmox) |
| [Linux desatendido](doc:unattended) | quieres instalar desde cero Ubuntu, Debian, RHEL o un derivado |
| [Archivo Compose](doc:compose) | gestionas tus contenedores por tu cuenta, por ejemplo con Portainer |

## Requisitos

| | |
|---|---|
| Sistema | Linux de 64 bits, Intel/AMD o ARM. En Windows y macOS necesitas una máquina virtual. |
| Software | Docker con Docker Compose, o Podman con podman-compose. Si faltan los dos, el comando instala uno. |
| Recursos | La máquina virtual ya preparada pide como mínimo 2 núcleos, 4 GB de RAM y 20 GB de disco. Es una buena referencia en general. Las grabaciones necesitan espacio aparte. |
| Puertos libres | 443, 8443, 5000 y 4000 (todos se pueden cambiar) y, de uso interno, 5433, 8248, 8249, 5001, 4001 y 2019 |
| Red | El servidor necesita internet; la máquina virtual y el contenedor de Proxmox se pueden instalar sin él. Es muy recomendable que tenga una IP fija en tu red. |

### ¿En qué Linux?

| Distribución | Versiones |
|---|---|
| Ubuntu | 22.04, 24.04, 26.04 |
| Debian | 12, 13 |
| Rocky Linux | 9, 10 |
| AlmaLinux | 9, 10 |
| RHEL | 9, 10 |
| Fedora | versión actual |

En estas, el comando instala Docker por sí mismo. Está probado en Ubuntu, Debian, Rocky Linux 9 y 10 y AlmaLinux 10; RHEL usa los mismos paquetes. En otras distribuciones, instala antes Docker o Podman: las instrucciones están en la web de [Docker](https://docs.docker.com/engine/install/).

## Opción 1: un comando

```installer
```

El comando descarga StreamCow, lo inicia junto con la base de datos, HTTPS, Telerising y easyEPG, y crea el usuario `admin`. Si faltan Docker y Podman, primero instala Docker. Si hay un cortafuegos en marcha (firewalld o ufw), abre los cuatro puertos. Tarda unos minutos. Si ya eres root, quita `sudo`.

Al final, el terminal muestra un resumen:

```text
------------------------------------------------------------
  StreamCow is running.

  Admin:      https://192.168.1.10:8443
  Kodi:       https://192.168.1.10/repo/
  Telerising: https://192.168.1.10:5000
  easyEPG:    https://192.168.1.10:4000

  User:       admin
  Password:   …
------------------------------------------------------------
```

> [!WARNING] La contraseña solo se muestra esta vez. Apúntala enseguida.

### Con dominio propio y certificado válido

Si no indicas nada más, el servidor usa un certificado autofirmado. Para casa es suficiente, aunque el navegador avisa en la primera visita. Si tienes un dominio, StreamCow obtiene un certificado de Let's Encrypt:

```installer
--host tv.example.org --tls letsencrypt --email tu@example.org
```

Antes de ejecutar el comando se deben cumplir dos cosas:

- El dominio apunta a tu conexión a internet.
- Tu router redirige el puerto 443 de internet al servidor.

Procura decidir ahora la dirección, los puertos y el certificado. Se pueden cambiar después, pero cuesta más, como verás en [Dirección, puertos y certificado](doc:access).

### Podman en lugar de Docker

```installer
--engine podman
```

Si solo está instalado Podman, el comando lo usa por sí mismo. En RHEL y derivados, podman-compose viene del repositorio EPEL, que el comando configura.

### Añadir enseguida proveedores sin cuenta

ORF ON, Teleboy y Yallo también funcionan sin cuenta. Con `--providers`, StreamCow los añade en el primer arranque, carga sus canales y después rellena la guía:

```installer
--providers orfon,teleboych,yalloch
```

Algunos contenidos solo se ven en el país del proveedor. Tus propias cuentas las añades después en [Proveedores](doc:providers).

### Todas las opciones

| Opción | Por defecto | Significado |
|---|---|---|
| `--host` | primera IP | nombre o IP del servidor, sin `https://` ni puerto |
| `--tls` | `selfsigned` | `selfsigned` o `letsencrypt` |
| `--email` | vacío | contacto para Let's Encrypt, opcional |
| `--port` | 443 | dispositivos, transmisiones y página para espectadores |
| `--admin-port` | 8443 | administración |
| `--telerising-port` | 5000 | interfaz de Telerising |
| `--easyepg-port` | 4000 | interfaz de easyEPG |
| `--dir` | `/opt/streamcow` | carpeta del archivo Compose y de las claves |
| `--engine` | Docker o, si no, Podman | `docker` o `podman`; si falta, se instala |
| `--providers` | vacío | proveedores sin cuenta: `orfon`, `teleboych`, `yalloch`, separados por comas |
| `--backup` | | guarda una [copia de seguridad](doc:maintenance#copia-de-seguridad) en este archivo |
| `--with-recordings` | | junto con `--backup`: también las grabaciones |
| `--restore` | | restaura la copia de este archivo |
| `--overwrite` | | junto con `--restore`: sustituye los datos existentes |
| `--reset-password` | | nueva contraseña para `admin` en una instalación existente |
| `--lang` | idioma del sistema | `de` o `en` para los mensajes |

El formulario de la [página de inicio](home#install) te prepara el comando.

## Opción 2: máquina virtual ya preparada

Si no tienes un Linux, StreamCow configura su propia máquina virtual, por ejemplo en Proxmox, VMware, Hyper-V o VirtualBox. Para Proxmox hay una [guía con imágenes](doc:proxmox#maquina-virtual-con-la-iso). Se basa en un Fedora CoreOS original.

Dirección de la ISO para Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

Para ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm-arm.iso
```

Las direcciones no cambian y siempre llevan a la última versión.

> [!NOTE] La descarga se activará en el [formulario](home#install) en cuanto esté disponible.

1. Elige la máquina virtual en el [formulario](home#install) y descarga la ISO. También funciona tal cual, con DHCP. Si quieres tus propios datos, indica el nombre del equipo, la red y, a ser posible, una clave SSH pública, y elige después la ISO descargada. Tu navegador escribe los datos y guarda una ISO nueva, no se envía nada a ningún sitio.
2. Crea una máquina virtual con 2 núcleos, 4 GB de RAM y un único disco de al menos 20 GB. ARM necesita UEFI.
3. Inserta la ISO y enciende la máquina. Se instala sola e inicia StreamCow. Para eso no hace falta internet: StreamCow ya está en la ISO.
4. Al terminar, la pantalla de la máquina muestra la dirección y la contraseña de `admin`.

Conviene saber:

- Si el disco ya contiene datos, el instalador pregunta en pantalla antes de borrar nada. Si hay varios discos, se detiene sin cambiar nada.
- La ISO puede quedarse insertada: una instalación terminada no se sobrescribe.
- Por SSH solo se entra con tu clave: `ssh core@<dirección>`.
- StreamCow y CoreOS se actualizan solos: la primera vez en cuanto la máquina tiene internet y después cada noche. Nunca durante una grabación.
- Si la máquina ha estado apagada o sin conexión por la noche más de tres días, se pone al día en cuanto puede.

## Opción 3: contenedor de Proxmox ya preparado

Si tienes Proxmox VE, un contenedor es lo más rápido. Necesita menos memoria que una máquina virtual y también usa Fedora CoreOS.

Se crea con un comando en la shell de tu servidor Proxmox:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash
```

El comando descarga la plantilla (cerca de 1 GB), crea el contenedor y lo inicia. A los pocos minutos, la shell muestra la dirección y la contraseña de `admin`. Sin opciones, recibe su dirección por DHCP.

> [!NOTE] El comando funcionará cuando se publique StreamCow.

### Con tus propios datos

Puedes indicar desde el principio el nombre, la red, el certificado y los puertos:

```bash
curl -fsSL https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.sh | bash -s -- \
  --hostname tv --ip 192.168.1.50/24 --gateway 192.168.1.1 --dns 192.168.1.1 \
  --host tv.example.org --tls letsencrypt --port 443 --admin-port 8443
```

El [formulario](home#install) te prepara el comando: elige allí «Como contenedor de Proxmox». [StreamCow en Proxmox](doc:proxmox) muestra cada paso con una imagen.

| Opción | Valor por defecto | Significado |
|---|---|---|
| `--hostname` | `streamcow` | nombre del contenedor |
| `--ip`, `--gateway` | DHCP | dirección fija con prefijo, por ejemplo `192.168.1.50/24`, y su puerta de enlace |
| `--dns` | del router; con dirección fija, de Proxmox | hasta tres servidores, separados por comas |
| `--bridge`, `--vlan` | `vmbr0`, sin VLAN | red en Proxmox |
| `--ssh-key` | | clave pública para `root`, se puede repetir |
| `--timezone` | como Proxmox | por ejemplo `Europe/Madrid` |
| `--update-hour` | `3` | inicio de las dos horas para las actualizaciones nocturnas |
| `--disk`, `--cores`, `--memory` | `32`, `2`, `4096` | disco en GB, núcleos, memoria en MB |
| `--storage`, `--id` | `local-lvm` o similar, el siguiente libre | almacenamiento del disco, número del contenedor |
| `--host`, `--tls`, `--email`, `--providers` y los puertos | | como en la [opción 1](#opcion-1-un-comando) |

### En la interfaz de Proxmox

También funciona, con los valores por defecto del certificado y los puertos. La [guía con imágenes](doc:proxmox#contenedor-desde-la-interfaz) muestra cada clic. Dirección de la plantilla para Intel/AMD:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

Para ARM:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox-arm.tar.zst
```

Las direcciones no cambian y siempre llevan a la última versión.

> [!NOTE] La descarga funcionará cuando se publique StreamCow.

Conviene saber:

- Nesting no es virtualización anidada. Solo permite contenedores dentro del contenedor, y StreamCow se compone de varios contenedores Docker. Sin esa opción no arranca. La virtualización anidada no hace falta.
- ¿Poca memoria o un disco demasiado pequeño? La consola te dice qué cambiar. Después sigue sola.
- La red, el nombre y la contraseña también se cambian después en Proxmox y valen desde el siguiente inicio.
- Para entrar, usa `pct enter <número>` en el servidor Proxmox, o SSH como `root`, que requiere una clave. La consola pide una contraseña: ponla en la interfaz al crear el contenedor o dentro de él con `passwd`.
- StreamCow y CoreOS se actualizan solos, como en la máquina virtual. Para eso hacen falta 3,5 GB libres durante un momento.
- Si una versión nueva de CoreOS no funciona, el contenedor vuelve a la anterior a los 20 minutos.

## Opción 4: Linux desatendido

El [formulario](home#install) crea un archivo con el que Ubuntu, RHEL, AlmaLinux, Rocky Linux o una imagen cloud se instala junto con StreamCow y sin preguntas. Pasos y requisitos: [Instalar Linux de forma desatendida](doc:unattended).

## Opción 5: Docker Compose

El [formulario](home#install) también rellena un archivo Compose, con claves, puertos y carpetas. Cómo iniciarlo, hacer copias y restaurarlas: [StreamCow con Docker Compose](doc:compose).

## Qué queda en marcha

| Contenedor | Función |
|---|---|
| `app` | servidor, interfaz y streaming |
| `db` | PostgreSQL, accesible solo internamente |
| `front` | Caddy, recibe por HTTPS todas las conexiones de fuera |
| `addons` | Telerising y easyEPG |

Sigue con los [primeros pasos](doc:start).
