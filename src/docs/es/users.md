---
slug: usuarios
nav: Usuarios y paquetes
title: Usuarios, paquetes y límites en StreamCow
description: Da acceso propio a familiares y amigos, fija derechos y límites con paquetes, controla el registro y el acceso con Google y detén reproducciones.
---
# Usuarios, paquetes y límites

Da a las demás personas una cuenta propia. Así puedes fijar derechos y límites para cada una y retirar un acceso cuando quieras, sin cambiar tu contraseña.

> [!WARNING] Muchas suscripciones solo valen para un hogar. Consulta las condiciones de tus proveedores antes de compartir accesos.

## Roles

| Rol | Puede |
|---|---|
| **Admin** | todo |
| **Operator** | administrar, pero sin **Live**, **Users** ni **Packages** |
| **End user** | solo usar la [página para espectadores](doc:browser), según su paquete |

Los administradores y operadores no tienen paquete. Para ellos vale el **Stream limit** de su tarjeta en **Users**, que al principio es 1. Súbelo ahí si quieres ver la tele en varios dispositivos a la vez.

## Primero, un paquete

Un paquete define qué puede hacer un espectador. Las cuentas nuevas reciben el paquete predeterminado, que al principio solo permite iniciar sesión.

1. **Packages** → **Create package**.
2. En **Rights**, activa lo que quieras permitir: **Live TV** (directo), **Guide (EPG)**, **Catch-up** (rebobinado), **Recordings**, **24/7 channels**, etc.
3. En **Limits**, fija los dispositivos, los accesos y las transmisiones simultáneas. Con 0 transmisiones no se puede ver nada.
4. Desactiva **All channels** si solo quieres permitir ciertos proveedores o grupos.
5. Elige la duración en **Duration** y pulsa **Save**.

![Ventana para crear un paquete](d-package-edit "Derechos, límites, canales y duración")

Si los ajustes se contradicen, por ejemplo TV en directo sin transmisiones, StreamCow te avisa.

## Después, el usuario

1. **Users** → **Create user**.
2. Escribe el usuario y la contraseña, y elige el rol **End user** y el paquete.
3. Pulsa **Create**. La persona ya puede entrar en `https://<servidor>`.

![Ventana para crear un usuario](d-user-add "El paquete se aplica de inmediato")

![Lista de usuarios con paquete y consumo](d-users "Cada tarjeta muestra paquete, dispositivos, accesos y transmisiones")

- **Assign package** cambia o prolonga el paquete. Ahí también puedes poner límites distintos a una persona.
- **End now** termina el paquete.
- **Set password** ayuda cuando alguien ha olvidado la suya.
- Cuando un paquete caduca, vuelve a valer el predeterminado.

## Registro y Google

En **Settings** → **Sign-in & accounts**:

![Ajustes, pestaña Sign-in and accounts](d-set-accounts "Portal, cuentas pendientes y acceso con Google")

| Interruptor | Efecto |
|---|---|
| **Portal enabled** | sin él no puede entrar ningún espectador |
| **Allow registration** | los visitantes crean su propia cuenta |
| **Approve new accounts automatically** | desactivado, las cuentas esperan en **Pending accounts** |

> [!TIP] Si tu servidor es accesible desde internet y no necesitas el registro, desactívalo.

Para **Sign in with Google** necesitas un cliente OAuth de la Google Cloud Console. Escribe allí la **Redirect address** que se muestra, y aquí el **Client ID** y el **Client secret**.

## ¿Quién está viendo la tele?

**Live** muestra todas las reproducciones en marcha y **End** corta una al momento. **Statistics** muestra la duración y los datos por proveedor, proxy, usuario, dispositivo y canal, también en CSV.

![Estadísticas con los datos de cada día](d-stats "Estadísticas de los últimos 30 días")
