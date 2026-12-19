import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();

  return NextResponse.json(
    {
      status: "ok",
      region: process.env.VERCEL_REGION ?? "local",
      node: process.version,
      time: Date.now(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}