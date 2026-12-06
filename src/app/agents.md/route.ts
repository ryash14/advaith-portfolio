import { dossierMarkdown } from "@/lib/dossier";

export const dynamic = "force-static";

export function GET() {
  return new Response(dossierMarkdown(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
