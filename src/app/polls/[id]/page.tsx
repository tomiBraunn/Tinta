import { createClient } from '@/lib/supabaseServer'
import { notFound } from 'next/navigation'
import PollView from './PollView'
import type { Poll, PollOption } from '@/types'

export default async function PollPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const { id } = await params
  const query = await searchParams
  const adminParam = typeof query.admin === 'string' ? query.admin : ''

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: poll } = await supabase
    .from('polls')
    .select('*, profiles(username), options:poll_options(*)')
    .eq('id', id)
    .single()

  if (!poll) {
    notFound()
  }

  const { data: votes } = await supabase
    .from('votes')
    .select('option_id, voter_name')
    .eq('poll_id', id)

  const counts: Record<string, number> = {}
  votes?.forEach((v) => { counts[v.option_id] = (counts[v.option_id] || 0) + 1 })

  const sortedOptions = [...((poll.options as PollOption[]) || [])].sort(
    (a, b) => (a.position ?? 0) - (b.position ?? 0)
  )

  const optionsWithCounts = sortedOptions.map((opt) => ({
    ...opt,
    vote_count: counts[opt.id] || 0,
  }))

  const isAdmin =
    (!!user && poll.created_by === user.id) ||
    (!!poll.admin_token && adminParam === poll.admin_token)

  const hasPassword = !!poll.password_hash
  const safePoll = { ...(poll as Poll) }
  delete safePoll.admin_token
  delete safePoll.password_hash

  return (
    <PollView
      poll={safePoll as Poll}
      options={optionsWithCounts}
      totalVotes={votes?.length || 0}
      votes={(votes || []).map((v) => ({ option_id: v.option_id, voter_name: v.voter_name || '' }))}
      isAdmin={isAdmin}
      hasPassword={hasPassword}
      adminToken={isAdmin && poll.admin_token ? poll.admin_token : ''}
    />
  )
}
