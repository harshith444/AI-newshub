import { NextResponse } from "next/server";
import { ingestOnce } from "@/lib/ingestion/ingest";

export async function POST() {
  try {
    await ingestOnce();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok: false, error: "Ingestion failed" },
      { status: 500 },
    );
  }
}

