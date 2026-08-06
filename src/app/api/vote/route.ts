import { createClient } from '@/lib/supabaseServer'
import { validateVoterName } from '@/lib/pollUtils'
import { isPollPasswordCorrect } from '@/lib/pollPassword'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { poll_id, option_id, voter_session, voter_name, voter_password, admin_token } = await request.json()

  const { data: poll } = await supabase
    .from('polls')
    .select('allow_multiple, closes_at, require_name, created_by, admin_token, password_hash')
    .eq('id', poll_id)
    .single()

  if (!poll) {
    return NextResponse.json({ error: 'Poll not found' }, { status: 404 })
  }

  if (poll.closes_at && new Date(poll.closes_at).getTime() <= Date.now()) {
    return NextResponse.json({ error: 'poll-closed' }, { status: 400 })
  }

  const nameError = validateVoterName(voter_name || '', poll.require_name)
  if (nameError) {
    return NextResponse.json({ error: nameError }, { status: 400 })
  }

  if (poll.password_hash) {
    const isAdminCaller =
      (!!user && poll.created_by === user.id) ||
      (!!poll.admin_token && admin_token === poll.admin_token)
    if (!isAdminCaller && !isPollPasswordCorrect(voter_password || '', poll.password_hash)) {
      return NextResponse.json({ error: 'wrong-password' }, { status: 403 })
    }
  }

  if (!poll.allow_multiple) {
    const orFilter = user
      ? `voter_session.eq.${voter_session},voter_id.eq.${user.id}`
      : `voter_session.eq.${voter_session}`

    const { data: existing } = await supabase
      .from('votes')
      .select('id')
      .eq('poll_id', poll_id)
      .or(orFilter)
      .maybeSingle()

    if (existing) {
      return NextResponse.json({ error: 'already-voted' }, { status: 400 })
    }
  }

  const { error } = await supabase
    .from('votes')
    .insert({
      poll_id,
      option_id,
      voter_id: user?.id || null,
      voter_session,
      voter_name: (voter_name || '').trim(),
    })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json({ success: true })
}
