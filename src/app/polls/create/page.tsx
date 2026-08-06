import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import CreatePollContent from './CreatePollContent'

export default async function CreatePollPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return <CreatePollContent />
}
