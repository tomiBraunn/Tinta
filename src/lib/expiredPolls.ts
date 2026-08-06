import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function deleteExpiredPolls(): Promise<number> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) return 0

  const admin = createAdminClient(url, serviceRoleKey)
  const { count } = await admin
    .from('polls')
    .delete({ count: 'exact' })
    .lt('expires_at', new Date().toISOString())

  return count || 0
}
