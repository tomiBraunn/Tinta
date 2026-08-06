import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !anonKey) {
    throw new Error(
      `Supabase client is missing env vars: ${!url ? 'NEXT_PUBLIC_SUPABASE_URL ' : ''}${!anonKey ? 'NEXT_PUBLIC_SUPABASE_ANON_KEY' : ''}`
    )
  }

  return createBrowserClient(url, anonKey)
}
