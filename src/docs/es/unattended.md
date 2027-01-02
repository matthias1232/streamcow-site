---
slug: desatendida
nav: Linux desatendido
title: Instalar Linux con StreamCow de forma desatendida
description: Instala Ubuntu, RHEL, AlmaLinux, Rocky Linux o una imagen cloud junto con StreamCow y sin preguntas, con autoinstall, Kickstart o cloud-init.
---
# Instalar Linux de forma desatendida

Una segunda ISO pequeña responde a todas las preguntas del instalador. Al final tienes un Linux normal a tu elección con StreamCow. Si no quieres ocuparte del sistema, usa la [máquina virtual ya preparada](doc:install#opcion-2-maquina-virtual-ya-preparada), que se actualiza sola.

## ¿Qué sistema?

| Sistema | Qué necesitas | Método |
|---|---|---|
| Ubuntu Server 22.04, 24.04, 26.04 | la ISO normal de servidor | autoinstall |
| RHEL, AlmaLinux, Rocky Linux 9 y 10 | la ISO «minimal» o «DVD» | Kickstart |
| Debian y otros | una imagen cloud o un servidor alquilado | cloud-init |

RHEL 10 y derivados necesitan un procesador de 2013 o posterior, más o menos (x86-64-v3). En los más antiguos funciona AlmaLinux 10 en su edición `x86_64_v2`; ahí StreamCow usa Podman.

## Generar el archivo

1. Elige en el [formulario](home#install) «Un Linux que se instala solo» y tu sistema.
2. Indica el nombre del equipo, la red y el usuario. Necesitas una contraseña o una clave SSH; si no, después no podrás entrar.
3. Pulsa «Guardar la ISO pequeña».

> [!WARNING] La contraseña se puede leer en el archivo. Cámbiala con `passwd` tras el primer acceso y borra la ISO pequeña.

## Instalar

> [!WARNING] Se borran todos los discos del equipo. Desconecta antes los demás.

1. Crea una máquina virtual con 2 núcleos, 4 GB de RAM y un disco de al menos 20 GB.
2. Pon la ISO de instalación en la primera unidad y la pequeña en una segunda. En Proxmox: elige la máquina, «Hardware», «Agregar» y la unidad de CD/DVD.
3. Arranca desde la ISO de instalación.

Ubuntu pregunta una vez «Continue with autoinstall?»: escribe `yes`. A veces otros mensajes tapan la pregunta; pulsa Enter para verla de nuevo. RHEL, AlmaLinux y Rocky Linux no preguntan nada.

Tras reiniciarse, el equipo descarga StreamCow. Después, la dirección y la contraseña de `admin` aparecen en la pantalla y aquí:

```bash
sudo cat /root/streamcow-install.log
```

Si no funciona a la primera, por ejemplo porque aún no hay internet, el equipo lo intenta de nuevo cada 30 segundos.

## Servidor alquilado e imagen cloud

Copia el texto del formulario en el campo «User data» o «Cloud-init» de tu proveedor antes de crear el servidor. La tarjeta de red la configura el proveedor: déjala en DHCP en el formulario.

Una imagen cloud en casa se inicia con la ISO pequeña en la unidad. Esa ISO incluye también la dirección IP fija, si has indicado una.

> [!WARNING] A un servidor alquilado se llega desde todo internet. La administración, Telerising y easyEPG solo responden desde fuera cuando permites tu dirección, como se explica en [Dirección, puertos y certificado](doc:access).

## Después

Actualizar, hacer copias y restaurar funciona igual que en la [instalación con un comando](doc:maintenance).
