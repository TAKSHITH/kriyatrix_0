import { connection } from "next/server";

import { getCurrentSnapshot } from "@/lib/simulator";

/** Demo endpoint: simulated tank readings, computed fresh for every request. */
export async function GET() {
  await connection();
  return Response.json(
    { demo: true, ...getCurrentSnapshot() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
