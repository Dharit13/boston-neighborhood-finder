import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const bundle = await readFile(
    join(process.cwd(), "node_modules/chart.js/dist/chart.umd.js"),
    "utf8",
  );

  // The reports only need the browser bundle, without the package's adjacent source map.
  return new Response(bundle.replace(/^\/\/# sourceMappingURL=.*$/m, ""), {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
