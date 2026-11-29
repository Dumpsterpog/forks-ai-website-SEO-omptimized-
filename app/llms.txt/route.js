import { buildLlmsTxt } from "@/lib/llmsContent";

// Serves the AEO document from the shared module rather than a static file.
// The home page rewrites here for agents that ask for markdown (next.config.mjs).
export const dynamic = "force-static";

export async function GET() {
  return new Response(await buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
