---
slug: proxmox
nav: Proxmox
title: Instalar StreamCow en Proxmox: máquina virtual o contenedor
description: Paso a paso y con imágenes: sube la ISO a Proxmox y crea una máquina virtual, o crea un contenedor con un comando. Con copia de seguridad y restauración.
---
# StreamCow en Proxmox

En Proxmox VE, StreamCow funciona como contenedor o como máquina virtual. Los dos se configuran y se actualizan solos y no necesitan un Linux previo.

| | Contenedor | Máquina virtual |
|---|---|---|
| Memoria | usa solo lo que necesita | ocupa siempre sus 4 GB |
| Creación | un comando o la interfaz web | subir una ISO y seguir el asistente |
| Conviene si | quieres algo sencillo | quieres separar StreamCow del todo del servidor |

Para la mayoría, lo mejor es el contenedor. Las imágenes muestran Proxmox VE 9 en español.

> [!NOTE] El comando y las descargas funcionarán cuando se publique StreamCow.

## Contenedor con un comando

1. Rellena tus datos en el [formulario](home#install), en «Como contenedor de Proxmox», y copia el comando.
2. En Proxmox, haz clic en tu servidor a la izquierda, abre «Consola» y pega el comando.

![Shell del servidor Proxmox con el comando pegado](p-ct-shell "Pega el comando en la shell del servidor y pulsa Enter")

3. El comando descarga la plantilla, crea el contenedor y lo inicia. A los pocos minutos aparecen la dirección y la contraseña de `admin`.

![Shell con la dirección y la contraseña al terminar](p-ct-done "Listo: la dirección y la contraseña están en la shell")

Todas las opciones del comando están en [Instalación](doc:install#opcion-3-contenedor-de-proxmox-ya-preparado).

## Contenedor desde la interfaz

También se puede sin la shell, con los puertos y el certificado por defecto.

### Descargar la plantilla

Haz clic a la izquierda en un almacenamiento, por ejemplo `local`, y después en «Plantillas de CT» y «Descargar desde URL». Pega la dirección, pulsa el botón que consulta la URL y después «Descargar»:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-proxmox.tar.zst
```

![Lista de plantillas de contenedor en el almacenamiento local](p-ct-list "Almacenamiento local, Plantillas de CT")
![Ventana para descargar desde una URL](p-ct-url "Pega la dirección y consúltala")

### Crear el contenedor

Haz clic arriba a la derecha en «Crear CT» y sigue las páginas.

1. General: escribe un nombre y una contraseña. Deja marcados el modo sin privilegios y «Anidando» (nesting). Sin esa opción StreamCow no arranca.
2. Plantilla: elige la que acabas de descargar.

![Asistente de contenedores, página General](p-ct-general "General: nombre y contraseña, «Anidando» sigue activado")
![Asistente de contenedores, página Plantilla](p-ct-template "Elige la plantilla")

3. Discos: 32 GB, más si vas a grabar.
4. CPU y Memoria: 2 núcleos y 4096 MB.

![Asistente de contenedores, página Discos](p-ct-disk "Un disco de 32 GB")
![Asistente de contenedores, página Memoria](p-ct-memory "4096 MB de memoria")

5. Red: pon IPv4 en «DHCP», o en «Estático» con una dirección fija como `192.168.1.50/24` y la puerta de enlace.
6. Confirmar: marca «Iniciar después de la creación» y finaliza.

![Asistente de contenedores, página Red](p-ct-network "IPv4 por DHCP o con dirección fija")
![Resumen del contenedor nuevo](p-ct-confirm "Marca «Iniciar después de la creación»")

Abre después la consola del contenedor. A los pocos minutos muestra la dirección y la contraseña de `admin`.

![Consola del contenedor con dirección, certificado y puertos](p-ct-console "La consola muestra la dirección, el certificado y los puertos")

## Máquina virtual con la ISO

### Subir la ISO

1. Descarga la ISO en el [formulario](home#install), en «Como máquina virtual lista». Si quieres una dirección fija o una clave SSH, escribe ahí mismo tus datos en la ISO.
2. En Proxmox, haz clic a la izquierda en un almacenamiento, por ejemplo `local`, y después en «Imágenes ISO» y «Cargar».
3. Elige el archivo y pulsa «Cargar». Según tu red, tarda unos minutos.

![Lista de imágenes ISO en el almacenamiento local](p-iso-list "Almacenamiento local, Imágenes ISO")
![Ventana para subir la ISO elegida](p-iso-upload "Elige la ISO y súbela")

Si no necesitas datos propios, usa «Descargar desde URL» con esta dirección:

```text
https://github.com/matthias1232/streamcow/releases/download/images/streamcow-vm.iso
```

### Crear la máquina virtual

Haz clic arriba a la derecha en «Crear VM» y sigue las páginas. Lo que no se menciona aquí se queda como está.

1. General: escribe un nombre, por ejemplo `streamcow`.
2. SO: elige la ISO que has subido. El tipo «Linux» ya es correcto.

![Asistente de máquinas virtuales, página General](p-vm-general "General: solo el nombre")
![Asistente de máquinas virtuales, página SO con la ISO elegida](p-vm-os "SO: la ISO de StreamCow")

3. Sistema: marca «Qemu Agent». Así Proxmox muestra la dirección IP y apaga la máquina correctamente.
4. Discos: 32 GB, más si vas a grabar. Crea un solo disco.

![Asistente de máquinas virtuales, página Sistema](p-vm-system "Sistema: marca Qemu Agent")
![Asistente de máquinas virtuales, página Discos](p-vm-disk "Discos: uno solo de 32 GB")

5. CPU: 2 núcleos.
6. Memoria: 4096 MB.

![Asistente de máquinas virtuales, página CPU](p-vm-cpu "CPU: 2 núcleos")
![Asistente de máquinas virtuales, página Memoria](p-vm-memory "Memoria: 4096 MB")

7. Red: casi siempre vale `vmbr0`.
8. Confirmar: marca «Iniciar después de la creación» y finaliza.

![Asistente de máquinas virtuales, página Red](p-vm-network "Red: vmbr0")
![Resumen de la máquina virtual nueva](p-vm-confirm "Marca «Iniciar después de la creación»")

### Esperar e iniciar sesión

Abre la consola de la máquina. Se instala sola, se reinicia y configura StreamCow. Tarda entre cinco y diez minutos.

![Consola durante la instalación](p-vm-install "La instalación no hace preguntas")
![Consola con la dirección y la contraseña](p-vm-console "Listo: dirección, usuario y contraseña")

Abre la dirección en el navegador e inicia sesión como `admin`. La ISO puede quedarse insertada: no sobrescribe una instalación terminada.

## Copia de seguridad y restauración

Proxmox guarda la máquina virtual o el contenedor con todos los datos y las grabaciones.

1. Elige a la izquierda la máquina o el contenedor, después «Respaldo» y «Respaldar ahora».
2. Deja el modo en «Snapshot»: así StreamCow sigue funcionando.

![Ventana para una copia nueva](p-backup "Modo Snapshot: StreamCow sigue funcionando")
![Ventana para restaurar una copia](p-restore "Restaurar sustituye el estado actual")

Para restaurar, apaga la máquina o el contenedor, elige la copia en el mismo sitio y pulsa «Restaurar». Eso sustituye el estado actual. Si sigue en marcha, Proxmox no lo permite.

Si la máquina o el contenedor ya no existe, o quieres una segunda copia, abre el almacenamiento que la contiene, entra en «Respaldos» y restáurala con otro número.

Para copias periódicas ve a «Centro de datos», «Respaldo», «Agregar». Un segundo equipo como destino te protege también si falla el servidor.

> [!WARNING] No tengas nunca en marcha el original y la copia a la vez. Los dos tendrían la misma dirección y las mismas grabaciones programadas.

Una copia pequeña sin grabaciones, que también funciona en un Linux normal, se explica en [Actualizaciones y copias](doc:maintenance#copia-de-seguridad).
