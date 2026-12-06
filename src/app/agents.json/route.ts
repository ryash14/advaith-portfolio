import { buildDossier } from "@/lib/dossier";

export const dynamic = "force-static";

export function GET() {
  return Response.json(buildDossier());
}
