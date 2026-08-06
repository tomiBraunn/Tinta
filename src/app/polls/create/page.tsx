import { createClient } from '@/lib/supabaseServer'
import CreatePollContent from './CreatePollContent'

export default async function CreatePollPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return <CreatePollContent isAuthenticated={!!user} />
}
