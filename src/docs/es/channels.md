---
slug: canales
nav: Lista de canales
title: Ordenar canales y fuentes de reserva en StreamCow
description: Ordena, numera y une canales en StreamCow, da prioridad a varias fuentes por canal y decide cuál entra automáticamente cuando otra deja de funcionar.
---
# Lista de canales y prioridades

En **Channels** decides qué aparece en Kodi, en el navegador y en las apps. Esta única lista vale para todos los dispositivos.

![Lista de canales con un canal desplegado y tres fuentes](pool "Un canal con tres fuentes, la primera es la preferida")

## Cómo se organiza la lista

| Sección | Contenido |
|---|---|
| **Favourites** | canales con número propio, en tu orden |
| **24/7** | canales de Plex, por orden alfabético |
| **More channels** | todos los demás, por orden alfabético, incluidos los creados automáticamente |
| **Switched off** | no se ven en los dispositivos |

- **Ordenar:** Arrastra un favorito a otro lugar.
- **Añadir a favoritos:** Arrastra un canal hacia arriba o elige **Add to favourites** en sus detalles.
- **Ocultar:** Desactiva el canal. Se conserva y puedes volver a activarlo cuando quieras.
- **Crear:** **New channel** crea un canal vacío al que arrastras fuentes.

## Varias fuentes para un canal

Despliega un canal para ver sus fuentes. Primero se prueba la número 1. Si no responde o no le quedan transmisiones libres, StreamCow usa la siguiente, incluso en mitad de un programa.

- **Añadir una fuente:** Arrastra una entrada de **Free services**, en el panel lateral, hasta el canal.
- **Cambiar el orden:** Arrastra la fuente. El canal tendrá entonces su propio orden, que se anula con **Back to default**.
- **Unir dos canales:** En los detalles, elige el otro canal en **Merge** y pulsa **Take over here**.
- **Quitar una fuente equivocada:** **Detach** la convierte otra vez en un canal independiente.

**Assign automatically …** une de una vez todos los canales con el mismo nombre.

## Orden de los proveedores

La pestaña **Priorities** decide qué proveedor va primero en general. Vale para todos los canales sin orden propio.

![Pestaña Priorities con el orden de los proveedores](prio "El de arriba es el preferido")

Un buen orden pone arriba los proveedores con mejor calidad y muchas transmisiones, y abajo los lentos o con pocas.

## Las demás pestañas

- **Visibility:** oculta canales para un usuario o un dispositivo, por ejemplo para un reproductor poco potente.
- **Unavailable:** canales que ninguna fuente ofrece en este momento.
- **Quality:** resolución, fotogramas por segundo y sonido medidos por proveedor.
- **Usage:** cuántas transmisiones se están usando en cada proveedor.

![Pestaña Quality con la resolución y los fotogramas de cada servicio](d-quality "Los valores se miden, no se deducen del nombre del canal")

## ¿RTL se queda en negro?

Algunos proveedores exigen al menos HDCP 2.0 en el cable HDMI para los canales del grupo RTL. Si tu televisor o receptor AV no lo admite, la pantalla se queda en negro. Si otro de tus proveedores ofrece el canal sin esa exigencia, StreamCow cambia a él en ese dispositivo. Por eso, un segundo proveedor como reserva suele resolver el problema.
