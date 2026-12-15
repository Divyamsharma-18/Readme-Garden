import { supabaseServer } from "@/lib/supabase-server"

export async function trackReadmeGeneration() {
  const { error } = await supabaseServer.rpc("increment_readmes_generated")
  if (error) {
    // A stats outage must not turn a successfully generated README into a failed request.
    console.error("Failed to increment README generation count:", error)
  }
}
