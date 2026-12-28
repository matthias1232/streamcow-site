---
slug: primeros-pasos
nav: Primeros pasos
title: Primeros pasos con StreamCow tras la instalación
description: Inicia sesión por primera vez, añade una fuente, mira un canal y vincula tu primer dispositivo. Con un recorrido breve por la interfaz de StreamCow.
---
# Primeros pasos

El servidor ya funciona. Ahora toca iniciar sesión, añadir la primera fuente y ver el primer canal.

## Iniciar sesión

Abre la dirección de administración, por ejemplo `https://192.168.1.10:8443`. Con un certificado autofirmado, el navegador avisa la primera vez. Es normal y puedes aceptar el aviso.

![Página de inicio de sesión con usuario y contraseña](d-login "Entra como admin con la contraseña de la instalación")

¿Has olvidado la contraseña? El comando de instalación crea una nueva:

```installer
--reset-password
```

## La primera fuente

1. Abre **Providers** y pulsa **Add provider**.
2. Elige tu proveedor. Debajo del nombre se indica si necesitas una cuenta.
3. Inicia sesión con los datos de tu suscripción.
4. StreamCow carga la lista de canales y la ordena. **View channel list** te lleva directamente a ella.

![Selección de proveedores en un panel lateral](add "Añadir un proveedor: primero los de TV, después Telerising y las fuentes propias")

¿Prefieres probar antes sin cuenta? ORF ON y Yallo no piden iniciar sesión, y Zattoo y Teleboy también funcionan de forma anónima. Eso sí, los proveedores comprueban desde qué país te conectas.

## El primer canal

Abre **Now**. Cada recuadro es un canal con su programa actual, y el símbolo de reproducción lo abre en el propio navegador. Así compruebas que la fuente y el servidor funcionan antes de configurar el televisor.

Después puedes configurar [Kodi](doc:kodi) o vincular otro dispositivo.

## Recorrido por la interfaz

| Zona | Páginas |
|---|---|
| Inicio | **Now** muestra los canales en marcha, quién los ve y el estado de las fuentes |
| Televisión | **Programme** (guía), **Channels** (canales), **Recordings** (grabaciones), **24/7 channels** |
| Fuentes | **Providers** (proveedores), **Proxies**, **DNS**, **EPG sources** (fuentes de la guía), **Teletext** |
| Espectadores | **My devices** (dispositivos), **Stream access** (accesos), **Channel lists** (listas), **Statistics**, **Live** (en directo), **Users** (usuarios), **Packages** (paquetes), **Set up Kodi** |
| Sistema | **Status** (estado), **Settings** (ajustes), **About StreamCow** |

- Ctrl+K abre el buscador de la parte superior. Encuentra canales, programas, grabaciones y ajustes.
- El idioma (inglés o alemán) y el tema claro u oscuro se cambian arriba a la derecha.
- En **Settings**, cada tarjeta se guarda por separado. Con **Search settings** encuentras un campo sin saber en qué pestaña está.

## Conviene hacerlo ya

- Sube tu propio **Stream limit** en **Users** si quieres ver la tele en varios dispositivos a la vez. Al principio es 1.
- Revisa la [carpeta y la conservación de las grabaciones](doc:recordings). Por defecto se borran a los 30 días.
- Prepara una [copia de seguridad](doc:maintenance).
- Crea [usuarios](doc:users) para las demás personas en lugar de compartir la contraseña de `admin`.
