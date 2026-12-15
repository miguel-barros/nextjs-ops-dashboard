import { NextResponse } from "next/server";
import { getMetrics } from "@/lib/metrics";

// GET /api/metrics returns mock data for now. Later this will hit the real source
export async function GET() {
  return NextResponse.json({ data: getMetrics(), generatedAt: new Date().toISOString() });
}
