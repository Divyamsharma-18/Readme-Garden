import { NextResponse } from "next/server"
import { supabaseServer } from "@/lib/supabase-server"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const { data, error } = await supabaseServer
      .from("site_stats")
      .select("readmes_generated")
      .eq("id", "global")
      .single()

    if (error) throw error

    return NextResponse.json(
      { readmesGenerated: Number(data.readmes_generated) },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch (error) {
    console.error("Failed to load README generation count:", error)
    return NextResponse.json({ error: "Generation count is temporarily unavailable" }, { status: 503 })
  }
}

export async function POST() {
  try {
    const { data, error } = await supabaseServer.rpc("increment_readmes_generated")
    if (error) throw error

    return NextResponse.json(
      { readmesGenerated: Number(data) },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch (error) {
    console.error("Failed to increment site visit count:", error)
    return NextResponse.json({ error: "Visit count is temporarily unavailable" }, { status: 503 })
  }
}
