import { NextRequest, NextResponse } from "next/server";
import { getSalesRecords } from "@/data/sales";
import { isYear } from "@/types/sales";

/**
 * GET /api/sales?year=2024
 *
 * Today this serves the mock dataset. To use real data, replace
 * `getSalesRecords(year)` with a database query or a call to an
 * external API. The response shape stays the same, so the UI does not change.
 */
export function GET(request: NextRequest) {
  const year = Number(request.nextUrl.searchParams.get("year"));

  if (!isYear(year)) {
    return NextResponse.json(
      { error: "year must be 2022, 2023 or 2024" },
      { status: 400 },
    );
  }

  return NextResponse.json({ year, records: getSalesRecords(year) });
}
