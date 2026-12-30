---
slug: asistente-ia
nav: Asistente de IA (MCP)
title: Conectar un asistente de IA con StreamCow por MCP
description: Conecta Claude Code, OpenCode, Codex, Cursor o VS Code con StreamCow mediante su servidor MCP y administra canales, guía, Plex, proxies y usuarios.
---
# Conectar un asistente de IA por MCP

StreamCow incluye un servidor MCP. Con él, un asistente de IA maneja la administración por ti: tú escribes lo que quieres y él busca, ordena y configura. Es opcional. StreamCow funciona por completo sin IA y no se guarda ninguna clave de API.

## Conectar

1. Abre **MCP** en la administración y escribe un nombre, por ejemplo el de tu ordenador.
2. Elige **Valid for**. Si el asistente solo debe consultar, activa **Read only**.
3. Haz clic en **Create token**. El token se muestra solo esta vez, junto con la entrada lista.
4. Elige tu programa en **Assistant** y copia allí la entrada.

![Página MCP con el formulario para un token y la configuración](mcp "La entrada lista existe para Claude Code, OpenCode, Codex, Cursor y VS Code")

Para Claude Code es un comando en la terminal:

```bash
claude mcp add --transport http streamcow \
  https://SERVER:8443/api/mcp \
  --header "Authorization: Bearer scmcp_…"
```

La dirección es la de la administración, es decir, el puerto 8443 y no el puerto de dispositivos 443. Los asistentes que solo admiten OAuth no se pueden conectar.

### Con un certificado autofirmado

Muchos asistentes rechazan un certificado autofirmado. Puedes configurar [un certificado propio](doc:access) o conectarte por SSH. Para eso no hace falta ningún token:

```json
{
  "mcpServers": {
    "streamcow": {
      "command": "ssh",
      "args": ["root@SERVER", "docker exec -i streamcow-app-1 python -m streamcow.cli mcp"]
    }
  }
}
```

El asistente trabaja entonces como el primer administrador. Añade `--read-only` al comando si no debe cambiar nada, o `--username NOMBRE` para otra cuenta.

## Qué puedes decir

| Encargo | Qué ocurre |
|---|---|
| «Ordena mi lista de canales.» | Asigna servicios libres, une duplicados, crea grupos, numera y pone primero la mejor fuente |
| «Completa la guía que falta.» | Busca los canales sin guía en las fuentes y en easyEPG, los añade y los asigna |
| «Crea con Plex un canal de series policíacas de los 90.» | Busca en la biblioteca, mezcla los episodios y crea el canal 24/7 |
| «Lleva el inicio de sesión de Joyn por el proxy DE 1 y el vídeo directo.» | Asigna el proxy por separado según el tipo de petición |
| «¿Qué canales no tienen teletexto? Asigna los que encajen.» | Busca nombres parecidos en las fuentes y fija coincidencia y orden |
| «Crea un paquete Familia con TV en directo y 3 dispositivos y dáselo a Ana hasta fin de año.» | Guarda el paquete y lo asigna con fecha de fin |
| «Vincula el aparato de Ana, el código es ABCD-EFGH.» | Autoriza el dispositivo para la cuenta |
| «¿Por qué no funciona este canal?» | Revisa fuentes, cuentas y registro |

Un encargo abarca todos los canales que quieras. Antes de cambios grandes, pide una vista previa: las herramientas tienen un modo de prueba.

Algunos asistentes ofrecen además como comando cinco encargos listos del servidor: ordenar la lista de canales, completar la guía, crear un canal 24/7, configurar un proveedor y revisar el servidor.

### Conviene saber

- Los canales con número fijo lo conservan cuando se vuelve a numerar la lista. Dilo si esos números también pueden cambiar.
- Ordenar por calidad de imagen requiere medir antes las fuentes. Se hace en la página [Canales](doc:channels), en **Quality**.
- El teletexto tiene que estar [activado](doc:epg) en el servidor. Las fuentes vienen incluidas; se eligen el orden y la coincidencia.
- easyEPG obtiene los canales nuevos en segundo plano. La guía tarda unos minutos en aparecer.
- Plex solo usa proxies marcados como VPN. Más en [Proxies y DNS](doc:network).

## Permisos y privacidad

- Un token pertenece a tu cuenta y nunca puede más que ella. Con **Revoke** deja de valer al instante.
- Cada cambio queda en el registro con el nombre del token.
- Lo que el asistente consulta y lo que tú le escribes llega a su proveedor. Es mejor que escribas tú mismo las contraseñas en la interfaz.

> [!WARNING] Un token sin **Read only** es tan poderoso como tu cuenta. Guárdalo como una contraseña y pide ver los borrados antes.
