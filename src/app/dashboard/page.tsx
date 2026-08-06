import { createClient } from '@/lib/supabaseServer'
import { redirect } from 'next/navigation'
import DashboardContent from './DashboardContent'
import type { Poll } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()

  const { data: myPolls } = await supabase
    .from('polls')
    .select('*, options:poll_options(*)')
    .eq('created_by', user.id)
    .order('created_at', { ascending: false })

  const pollIds = myPolls?.map(p => p.id) || []
  const { count: totalVotes } = pollIds.length > 0
    ? await supabase.from('votes').select('*', { count: 'exact', head: true }).in('poll_id', pollIds)
    : { count: 0 }

  const totalOptions = myPolls?.reduce((acc, p) => acc + (p.options?.length || 0), 0) || 0

  const displayName = profile?.username || user.email?.split('@')[0] || ''

  return (
    <DashboardContent
      displayName={displayName}
      polls={(myPolls || []) as unknown as Poll[]}
      totalVotes={totalVotes || 0}
      totalOptions={totalOptions}
    />
  )
}
