import type { Lang } from "./types";

/**
 * Werkzeuge des MCP-Servers nach Bereich, in der Reihenfolge des Repos streamcow
 * (backend/src/streamcow/mcp/tools.py). `npm run check:docs` prüft, ob die Liste vollständig ist.
 */
export const mcpTools: { label: Record<Lang, string>; tools: string[] }[] = [
  {
    label: { de: "Anbieter und Playlists", en: "Providers and playlists", es: "Proveedores y listas" },
    tools: ["list_provider_catalog", "list_provider_accounts", "add_provider_account", "submit_provider_code", "update_provider_account", "load_provider_channels", "delete_provider_account", "add_playlist"],
  },
  {
    label: { de: "Proxys und DNS", en: "Proxies and DNS", es: "Proxies y DNS" },
    tools: ["get_network_routes", "save_proxies", "test_proxy", "save_dns_sets", "test_dns_server", "assign_network_routes"],
  },
  {
    label: { de: "Senderliste", en: "Channel list", es: "Lista de canales" },
    tools: ["get_lineup_overview", "find_channels", "edit_channels", "group_channels", "order_channels", "set_numbering", "find_duplicates", "merge_channels", "create_channel", "find_services", "assign_services", "add_channel_sources", "set_provider_order", "order_sources"],
  },
  {
    label: { de: "Programm und easyEPG", en: "TV guide and easyEPG", es: "Guía y easyEPG" },
    tools: ["find_guide_gaps", "fill_guide_gaps", "find_guide_channels", "assign_guide", "list_epg_sources", "add_epg_source", "set_guide_order", "search_easyepg", "list_easyepg_channels", "add_easyepg_channels", "search_guide"],
  },
  {
    label: { de: "Videotext", en: "Teletext", es: "Teletexto" },
    tools: ["get_teletext", "search_teletext", "assign_teletext"],
  },
  {
    label: { de: "Plex", en: "Plex", es: "Plex" },
    tools: ["get_plex_library", "search_plex", "get_plex_show", "list_plex_episodes", "list_plex_playlists", "get_plex_playlist", "create_plex_playlist", "edit_plex_playlist"],
  },
  {
    label: { de: "Zuschauer, Pakete, Geräte", en: "Viewers, packages, devices", es: "Espectadores, paquetes, dispositivos" },
    tools: ["list_users", "create_user", "update_user", "set_user_password", "delete_user", "list_packages", "save_packages", "assign_packages", "list_devices", "approve_device_pairing", "create_stream_access"],
  },
  {
    label: { de: "Aufnahmen", en: "Recordings", es: "Grabaciones" },
    tools: ["list_recordings", "list_timers", "schedule_recording", "stop_recording"],
  },
  {
    label: { de: "Zustand und Protokoll", en: "Status and log", es: "Estado y registro" },
    tools: ["get_status", "get_live_status", "read_logs"],
  },
  {
    label: { de: "Alle übrigen Funktionen", en: "All other functions", es: "Las demás funciones" },
    tools: ["find_operations", "describe_operations", "read_operation", "change_operation", "delete_operation", "operation_result"],
  },
];
