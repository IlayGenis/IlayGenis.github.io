import { llmsText } from "@/lib/llms";

// Served as /llms.txt; built once at `next build` (static export).
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsText(), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
