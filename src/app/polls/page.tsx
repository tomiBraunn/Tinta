import { createClient } from '@/lib/supabaseServer'
import { deleteExpiredPolls } from '@/lib/expiredPolls'
import PollsContent from './PollsContent'
import type { Poll, PollOption } from '@/types'

export default async function PollsPage() {
  await deleteExpiredPolls()

  const supabase = await createClient()

  const { data: polls } = await supabase
    .from('polls')
    .select('*, profiles(username), options:poll_options(*)')
    .eq('is_active', true)
    .eq('is_public', true)
    .order('created_at', { ascending: false })

  const pollsWithCounts: Poll[] = (polls || []).map((poll) => ({
    ...poll,
    options: ((poll.options as PollOption[]) || []).map((opt) => ({ ...opt, vote_count: 0 })),
  })) as unknown as Poll[]

  return <PollsContent polls={pollsWithCounts} />
}
