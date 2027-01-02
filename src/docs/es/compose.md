---
slug: compose
nav: Docker Compose
title: StreamCow con Docker Compose: archivo listo, inicio y copias
description: Genera el archivo Compose de StreamCow ya relleno, inícialo con Docker, Podman, Portainer o Dockge, actualízalo, haz copias de seguridad y restáuralas.
---
# StreamCow con Docker Compose

Si gestionas tus contenedores por tu cuenta, usa un archivo Compose propio. Para los demás es más fácil el [comando](doc:install): hace lo mismo y además crea el primer usuario.

## Generar el archivo

Lo rellena el [formulario](home#install): elige allí «Como archivo Compose». Los puertos, la zona horaria y las carpetas ya están puestos, y Telerising y easyEPG van incluidos. Solo falta la dirección de tu servidor.

| Dato | Significado |
|---|---|
| Carpeta del archivo Compose | ahí se ejecutan después todos los comandos |
| Datos | en volúmenes que gestiona Docker o Podman, o en una carpeta propia |
| Carpeta aparte para grabaciones | opcional, por ejemplo en un disco grande |
| Claves | en un archivo aparte o directamente en el archivo Compose |

Tu navegador crea las claves al azar. No se envían ni se guardan en ningún sitio.

> [!WARNING] Guarda bien el archivo de las claves. `STREAMCOW_SECRET_KEY` cifra tus datos de acceso. Sin ella se pierden.

## Iniciar

Tiene que estar instalado Docker con Docker Compose o Podman con podman-compose. El formulario muestra los comandos con tus carpetas. Con los valores por defecto son estos:

```bash
sudo mkdir -p /opt/streamcow
sudo nano /opt/streamcow/compose.yaml
sudo nano /opt/streamcow/streamcow.env
sudo chmod 600 /opt/streamcow/compose.yaml /opt/streamcow/streamcow.env
cd /opt/streamcow && sudo docker compose up -d
```

`nano` abre un archivo vacío. Pega el texto copiado, guarda con Ctrl+O y Enter y cierra con Ctrl+X.

Al cabo de uno o dos minutos, abre `https://<servidor>:8443` y crea el primer usuario. Hazlo enseguida, porque hasta entonces puede hacerlo cualquiera de la red.

### Portainer y Dockge

1. En el formulario, elige en «Claves» la opción «Directamente en el archivo Compose».
2. Crea un stack nuevo y pega el archivo Compose.
3. Si los datos van en una carpeta propia, créala antes con los comandos del formulario. El servidor escribe como usuario 1000.

### Fedora, RHEL y derivados

Con carpetas propias, cada entrada termina en `:z` para que SELinux permita el acceso. Si las grabaciones están en una unidad de red, quita ahí el `:z`. Abre también los puertos en el cortafuegos:

```bash
sudo firewall-cmd --permanent --add-port={443,8443,5000,4000}/tcp
sudo firewall-cmd --reload
```

## Actualizar

```bash
cd /opt/streamcow
sudo docker compose pull
sudo docker compose up -d
```

Elige un momento en que nadie esté viendo la tele y no haya grabaciones.

## Copia de seguridad

El formulario muestra los comandos con tus carpetas. Después está todo en la carpeta `backup`, junto al archivo Compose:

| Archivo | Contenido |
|---|---|
| `compose.yaml`, `streamcow.env` | tus datos y claves |
| `database.sql` | proveedores, canales, usuarios, ajustes y grabaciones programadas |
| `data.tar.gz` | certificado, Telerising, easyEPG y logotipos |
| `caddy.tar.gz` | certificados de Let's Encrypt |

Las grabaciones no se incluyen, porque pueden ser muy grandes. Copia la carpeta a otro equipo.

## Restaurar

1. En el equipo de destino, pon la carpeta `backup` en la carpeta del archivo Compose.
2. Ejecuta los comandos del formulario. Inician los contenedores, cargan la base de datos y los archivos y lo reinician todo.
3. Inicia sesión con tu contraseña anterior.

Si el equipo tiene otra dirección, indícala en **Settings** > **Access**. Ahí están también los puertos, como se explica en [Dirección, puertos y certificado](doc:access).
