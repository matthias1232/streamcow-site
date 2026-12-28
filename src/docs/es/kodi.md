---
slug: kodi
nav: Kodi
title: Configurar StreamCow en Kodi: add-on y vinculación
description: Instala el add-on de StreamCow en Kodi 21 o 22, vincula el televisor con un código y usa la barra de rebobinado, la calidad, los subtítulos y el teletexto.
---
# Configurar y usar Kodi

Tu servidor entrega el add-on de Kodi. Necesitas Kodi 21 o 22 en Android TV, Fire TV, Windows, Linux, macOS o una Raspberry Pi. No funciona en Xbox, iPhone, iPad ni Apple TV.

## 1. Instalar el add-on

La dirección exacta de tu servidor está en **Set up Kodi**.

![Página Set up Kodi con la dirección y cuatro pasos](d-kodi "Dirección y pasos en tu propio servidor")

1. En Kodi, activa *Orígenes desconocidos* en *Ajustes → Sistema → Add-ons*.
2. Ve a *Ajustes → Gestor de archivos → Añadir fuente* y escribe la dirección: `https://<servidor>/repo/`. Un buen nombre es «StreamCow».
3. Abre *Add-ons → Instalar desde un archivo .zip*, elige la fuente «StreamCow» y allí `repository.streamcow-….zip`.
4. Abre *Instalar desde repositorio → StreamCow Repository → Clientes PVR → StreamCow* e instala el add-on.

> [!NOTE] Con un certificado autofirmado, la dirección es `https://<servidor>/repo/|verifypeer=false`. Sin ese final, Kodi no puede abrir la fuente.

En CoreELEC, LibreELEC con Raspberry Pi 2 y otros sistemas ARM de 32 bits, instala en su lugar el **Repository for 32-bit ARM**. El enlace está en la misma página.

## 2. Vincular

1. Abre los ajustes del add-on: *Add-ons → Mis Addons → Clientes PVR → StreamCow → Configurar*.
2. Escribe la dirección en **Dirección del servidor**, por ejemplo `https://tv.example.org`. Sin puerto se usa el 443.
3. Solo con certificado autofirmado: activa **Confiar en cualquier certificado**.
4. Elige **Vincular dispositivo**. En el televisor aparecen un código y un código QR.
5. Escanea el QR con el móvil, o abre **My devices** → **Pair a device** en el navegador y escribe el código. Confirma.

![Código de vinculación con QR en Kodi](pair "En el televisor")

![Ventana Pair a device en el navegador](d-pair "En el navegador")

A los pocos segundos aparecen los canales y la guía. Después, cada dispositivo figura en **My devices**, donde puedes cambiarle el nombre o cortarle el acceso con **Block**.

## Ver la tele

![Lista de canales en Kodi](channels "Lista de canales con el programa actual")

En la guía, dos puntos indican qué se puede hacer todavía con un programa: verde es ver y azul es [grabar](doc:recordings) a posteriori. Para ver algo que te has perdido, retrocede en la guía, abre el programa y elige *Reproducir programa*.

![Guía en Kodi con puntos verdes y azules](guide "Guía con puntos")

## La barra de rebobinado

Pulsa izquierda durante la reproducción y el programa aparece como línea de tiempo.

![Barra de rebobinado con la posición y el destino](r-open "Blanco es la reproducción, amarillo el destino, rojo el directo y morado la publicidad")

| Botón | Efecto |
|---|---|
| Izquierda, derecha | mueve el destino 10 segundos; si lo mantienes pulsado, va más rápido |
| Arriba | inicio del programa y, si lo pulsas otra vez, el anterior |
| Abajo | programa siguiente |
| OK | saltar |
| Stop | volver al directo |
| Atrás | cancelar |

Arriba a la derecha se indica cuánto se puede rebobinar ese canal y qué fuente está dando la imagen.

### Bloques de publicidad

Los bloques morados muestran cuándo hubo publicidad en el canal. Si el destino está dentro de uno, el texto de encima indica cuándo termina. Si mantienes pulsada la derecha, el destino se detiene al final de la publicidad.

![Barra de rebobinado con el destino dentro de un bloque de publicidad](r-ads "Destino en plena publicidad, con la hora en que termina")

Las horas salen de las marcas del propio canal. Solo aparecen si uno de tus proveedores las transmite para ese canal, por ahora Joyn o xploreTV. En la [página de inicio](home#providers) ves qué ofrece cada proveedor. StreamCow no salta la publicidad por su cuenta ni la recorta de las grabaciones.

## Si la imagen va a saltos

En la barra del reproductor hay un botón para la calidad y la conexión. La prueba mide la conexión con el servidor y propone valores de calidad y búfer, que aceptas con un clic.

![Ventana de calidad y conexión con las mediciones](r-result "Medición con recomendación")

## Subtítulos, audio y teletexto

- Los subtítulos y las pistas de audio se eligen en el reproductor, como siempre.
- **Pista de audio preferida**, en los ajustes, decide si un canal empieza en Dolby o en estéreo.
- El teletexto se [activa en el servidor](doc:epg). Después, el reproductor tiene un botón para él.

## Canales cifrados

Android incluye el módulo Widevine necesario. En Linux y Windows hay que configurarlo en Kodi. Un dispositivo sin Widevine oculta los canales que no puede reproducir.

## Ajustes del add-on

![Ajustes del add-on en Kodi](settings "Ajustes en Kodi")

| Ajuste | Para qué |
|---|---|
| **Formato de transmisión** | DASH es lo predeterminado. Usa HLS solo si DASH da problemas. |
| **Cargar pistas de subtítulos** | desactívalo si nunca usas subtítulos |
| **Pista de audio preferida** | automático, Dolby o estéreo |
| **Desvincular dispositivo** | desconecta Kodi del servidor |

## Actualizaciones

Kodi obtiene las versiones nuevas de tu servidor, al iniciarse y cada 24 horas. Para ello, *Ajustes → Sistema → Add-ons → Actualizaciones* debe estar en *Instalar actualizaciones automáticamente*. Las versiones nuevas llegan al servidor con las [actualizaciones de StreamCow](doc:maintenance).
