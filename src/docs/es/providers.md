---
slug: proveedores
nav: Proveedores
title: Añadir Zattoo, Joyn, waipu.tv y otros a StreamCow
description: Cómo añadir Zattoo, Joyn, waipu.tv, ORF ON y otras suscripciones de TV a StreamCow, usar varias cuentas y ajustar las transmisiones simultáneas.
---
# Proveedores: tus suscripciones de TV

Un proveedor es un servicio de streaming en el que StreamCow inicia sesión con tu cuenta. Una vez configurado, StreamCow se ocupa de la sesión, la lista de canales y la guía.

![Página de proveedores con tarjetas de varias fuentes](providers "Cada fuente tiene una tarjeta con su estado, sus canales y sus acciones")

## Proveedores integrados

| País | Proveedor | Inicio de sesión |
|---|---|---|
| Alemania | Joyn, PŸUR, waipu.tv | cuenta |
| Alemania | Zattoo | cuenta o anónimo |
| Austria | Joyn, simpliTV, xploreTV | cuenta |
| Austria | Zattoo | cuenta o anónimo |
| Austria | ORF ON | ninguno |
| Suiza | Teleboy, Zattoo | cuenta o anónimo |
| Suiza | Yallo | ninguno |

Otros proveedores, como o2 TV, blue TV Air o Salt TV, llegan a través de [Telerising](doc:telerising). En la [página de inicio](home#providers) se indica cuánto se puede rebobinar con cada uno.

La mayoría solo emite en su propio país. Si tu servidor está en otro sitio, necesitas un [proxy o SmartDNS](doc:network).

## Añadir un proveedor

1. **Providers** → **Add provider** y elige el servicio.
2. En **Sign-in method**, elige **With my account** o, si se puede, **Without account**. De forma anónima hay menos canales y una sola transmisión.
3. **Account name** ayuda si tienes varias cuentas del mismo proveedor. Se puede dejar vacío.
4. Pulsa **Sign in**. Si el proveedor pide un código por correo o SMS, StreamCow te lo pregunta.
5. StreamCow obtiene los canales, los asocia con los existentes y crea los que falten.

## Transmisiones simultáneas e identidades

Tu suscripción permite un número determinado de transmisiones simultáneas. StreamCow debe conocerlo para cambiar a tiempo a otra fuente. Escríbelo en **Login & streams** si no se ha detectado.

Algunos proveedores cuentan dispositivos en lugar de transmisiones. Para eso existe **+ Identity**: la misma cuenta, pero con un dispositivo más ante el proveedor. Los accesos anónimos también ganan así una transmisión. De fábrica solo se permite una identidad anónima por proveedor, con [`STREAMCOW_ANON_IDENTITIES`](doc:env#streamcow-anon-identities) puedes permitir más.

> [!NOTE] No indiques nunca más transmisiones de las que permite tu tarifa. El proveedor cortaría la reproducción y StreamCow daría la fuente por averiada.

## Qué indica la tarjeta

| Indicación | Significado | Qué hacer |
|---|---|---|
| **signed in** | todo correcto | nada |
| **code needed** | el proveedor espera una confirmación | **Enter code** |
| **sign-in needed** | la sesión ha caducado o la contraseña ha cambiado | **Sign in again** |
| **error** | el proveedor no responde como se espera | **Check** y después [solución de problemas](doc:trouble) |
| **paused** | la has detenido tú | **Resume** |

**Pause** retira una fuente durante un tiempo sin borrar nada. **Remove** elimina el acceso y la contraseña guardada. Si más adelante vuelves a añadir el proveedor, sus canales recuperan su sitio.

## Actualización automática

StreamCow mantiene al día las listas y las sesiones. Los intervalos están en **Settings** → **Automation**: por defecto, **Channel lists (minutes)** vale 360 y **Check sessions (minutes)**, 60. Con 0 se desactiva la tarea.

![Ajustes, pestaña Automation](d-set-auto "Ajustes, pestaña «Automation»")
