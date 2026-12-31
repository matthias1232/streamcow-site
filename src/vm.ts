/** Fertige VM: prüft die Angaben und schreibt sie im Browser ins heruntergeladene ISO. Wird erst bei Bedarf geladen. */
import { checkVm, customize, payload, reservedArea, vmDefaults, type VmField, type VmOptions, type VmProblem } from "./coreos/iso";

const files = Object.fromEntries(
  Object.entries(import.meta.glob<string>("./coreos/files/*", { query: "?raw", import: "default", eager: true })).map(([path, text]) => [
    path.split("/").pop() ?? "",
    text,
  ]),
);

export { checkVm, vmDefaults, type VmField, type VmOptions, type VmProblem };

/** wrong: kein ISO von StreamCow, short: Download abgebrochen, failed: Datei nicht lesbar */
export type IsoProblem = "wrong" | "short" | "failed";

export async function checkIso(iso: Blob): Promise<IsoProblem | null> {
  try {
    await reservedArea(iso);
    return null;
  } catch (e) {
    const why = e instanceof Error ? e.message : "";
    return why === "iso" ? "wrong" : why === "short" ? "short" : "failed";
  }
}

/** Neues ISO aus der gewählten Datei. Sie bleibt auf der Platte und wird nur neu zusammengesetzt. */
export async function buildIso(iso: Blob, vm: VmOptions, args: string[]): Promise<Blob> {
  return customize(iso, await payload(vm, args, files));
}
