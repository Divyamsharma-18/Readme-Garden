"use client"

import { createClient, type SupabaseClient, type Session, type AuthChangeEvent } from "@supabase/supabase-js"

type MockSubscription = { unsubscribe: () => void }
type MockOnAuthChangeReturn = { data: { subscription: MockSubscription } }

function createMockSupabase(): any {
  const subscription: MockSubscription = { unsubscribe: () => {} }

  return {
    auth: {
      // Mimic supabase-js signatures we use in the app
      async getSession(): Promise<{ data: { session: Session | null }; error: null }> {
        return { data: { session: null }, error: null }
      },
      onAuthStateChange(_callback: (event: AuthChangeEvent, session: Session | null) => void): MockOnAuthChangeReturn {
        return { data: { subscription } }
      },
      async signOut(): Promise<{ error: null }> {
        return { error: null }
      },
    },
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()

function isValidSupabaseUrl(url: string | undefined): url is string {
  if (!url) return false

  try {
    const parsedUrl = new URL(url)
    return (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") && Boolean(parsedUrl.hostname)
  } catch {
    return false
  }
}

const hasValidSupabaseUrl = isValidSupabaseUrl(supabaseUrl)

if (supabaseUrl && !hasValidSupabaseUrl) {
  console.warn("NEXT_PUBLIC_SUPABASE_URL must be an absolute HTTP(S) URL; using the mock Supabase client.")
}

// Fall back to a safe mock when the URL or anon key is not configured.
export const supabase: SupabaseClient | any =
  hasValidSupabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabase()
