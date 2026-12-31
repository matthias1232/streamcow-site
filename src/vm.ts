/** Fertige VM: prüft die Angaben und baut das ISO im Browser. Wird erst bei Bedarf geladen. */
import { checkVm, customize, payload, vmDefaults, type VmField, type VmOptions, type VmProblem } from "./coreos/iso";

const files = Object.fromEntries(
  Object.entries(import.meta.glob<string>("./coreos/files/*", { query: "?raw", import: "default", eager: true })).map(([path, text]) => [
    path.split("/").pop() ?? "",
    text,
  ]),
);

export { checkVm, vmDefaults, type VmField, type VmOptions, type VmProblem };
export type Arch = "x86_64" | "aarch64";

interface List {
  version: string;
  isos: Record<Arch, { file: string; size: number }>;
}

/** Lädt das Original und schreibt die Angaben in dessen reservierten Bereich; melde(0..1). */
export async function buildIso(base: string, counter: string | undefined, arch: Arch, vm: VmOptions, args: string[], lang: string, report: (part: number) => void): Promise<Blob> {
  const data = await payload(vm, args, lang, files);
  const direct = () => ok(fetch(`${base}/isos.json`, { cache: "no-cache" }));
  // Über den Zähler zählt der Download; fehlt er, geht es ohne ihn.
  const answer = counter ? await ok(fetch(`${counter}/${arch}/isos.json`, { signal: AbortSignal.timeout(8000) })).catch(direct) : await direct();
  const list = (await answer.json()) as List;
  const { file, size } = list.isos[arch];
  const response = await ok(fetch(`${base}/${file}`));
  const reader = response.body?.getReader();
  if (!reader) throw new Error("body");
  // In Stücken zu Blobs: Der Browser legt sie auf die Platte, statt fast 2 GB im Speicher zu halten.
  const parts: Blob[] = [];
  let chunks: BlobPart[] = [];
  let pending = 0;
  let done = 0;
  for (;;) {
    const next = await reader.read();
    if (next.value) {
      chunks.push(next.value as BlobPart);
      pending += next.value.length;
      done += next.value.length;
      report(done / size);
    }
    if (pending > 32e6 || next.done) {
      parts.push(new Blob(chunks));
      chunks = [];
      pending = 0;
    }
    if (next.done) break;
  }
  if (done !== size) throw new Error("size");
  return customize(new Blob(parts), data);
}

async function ok(request: Promise<Response>): Promise<Response> {
  const response = await request;
  if (!response.ok) throw new Error(String(response.status));
  return response;
}
