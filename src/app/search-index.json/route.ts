import { getSearchIndex } from "@/lib/posts";

export const dynamic = "force-static";

// Built once at build time; the search page downloads it only when someone searches.
export function GET() {
  return Response.json(getSearchIndex());
}
