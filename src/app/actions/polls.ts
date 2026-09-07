'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabaseServer'
import {
  validatePollInput,
  validatePollOptions,
  validateVoterName,
  validateMaxChoices,
  getUsername,
  parseClosesAt,
} from '@/lib/pollUtils'
import { hashPollPassword, isPollPasswordCorrect } from '@/lib/pollPassword'

export async function createPoll(prevState: { error: string }, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const isAuthenticated = !!user

  if (isAuthenticated) {
    // Ensure user profile exists before creating poll
    const { data: profile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', user.id)
      .single()

    if (!profile) {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          username: getUsername(user.email, user.user_metadata?.username)
        })

      if (profileError) {
        return { error: `Failed to create profile: ${profileError.message}` }
      }
    }
  }

  const title = formData.get('title') as string
  const description = (formData.get('description') as string) || ''
  const optionsRaw = (formData.get('options') as string) || '[]'
  const isPublic = formData.get('isPublic') === 'true'
  const password = (formData.get('password') as string) || ''
  const allowMultiple = formData.get('allowMultiple') === 'on'
  const { value: maxChoices, error: maxChoicesError } = validateMaxChoices(
    formData.get('maxChoices') as string
  )
  const requireName = formData.get('requireName') === 'on'
  const namesVisibility = formData.get('namesVisibility') === 'public' ? 'public' : 'admin'
  const closesRaw = (formData.get('closesAt') as string) || ''

  let options: string[] = []
  try {
    options = JSON.parse(optionsRaw)
  } catch {
    options = []
  }

  const validationError = validatePollInput(title, options)
  if (validationError) return { error: validationError }

  const optionsValidationError = validatePollOptions(options)
  if (optionsValidationError) return { error: optionsValidationError }

  if (maxChoicesError) return { error: 'Items per voter must be a whole number between 1 and 50' }

  if (password && password.length < 4) {
    return { error: 'Password must be at least 4 characters' }
  }

  const closesAt = parseClosesAt(closesRaw)
  if (closesRaw.trim() && !closesAt) {
    return { error: 'Invalid closing date' }
  }

  const { data: poll, error: pollError } = await supabase
    .from('polls')
    .insert({
      title: title.trim(),
      description,
      created_by: isAuthenticated ? user.id : null,
      allow_multiple: allowMultiple || maxChoices !== null,
      max_choices: maxChoices,
      is_public: isPublic,
      closes_at: closesAt,
      require_name: requireName,
      names_visibility: namesVisibility,
      admin_token: isAuthenticated ? null : crypto.randomUUID(),
      password_hash: password ? hashPollPassword(password) : null,
    })
    .select()
    .single()

  if (pollError) {
    return { error: pollError.message }
  }

  const pollOptions = options
    .map((option_text) => ({ poll_id: poll.id, option_text: option_text.trim() }))
    .filter((opt) => opt.option_text)
    .map((opt, index) => ({ ...opt, position: index }))

  const { error: optionsError } = await supabase
    .from('poll_options')
    .insert(pollOptions)

  if (optionsError) {
    return { error: optionsError.message }
  }

  revalidatePath('/polls')
  redirect(isAuthenticated ? `/polls/${poll.id}` : `/polls/${poll.id}?admin=${poll.admin_token}`)
}

export async function vote(
  pollId: string,
  optionId: string,
  voterSession: string,
  voterName?: string,
  voterPassword?: string,
  adminToken?: string
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: poll } = await supabase
    .from('polls')
    .select('allow_multiple, closes_at, require_name, created_by, admin_token, password_hash')
    .eq('id', pollId)
    .single()

  if (!poll) {
    return { error: 'Poll not found' }
  }

  if (poll.closes_at && new Date(poll.closes_at).getTime() <= Date.now()) {
    return { error: 'poll-closed' }
  }

  const nameError = validateVoterName(voterName || '', poll.require_name)
  if (nameError) return { error: nameError }

  if (poll.password_hash) {
    const isAdminCaller =
      (!!user && poll.created_by === user.id) ||
      (!!poll.admin_token && adminToken === poll.admin_token)
    if (!isAdminCaller && !isPollPasswordCorrect(voterPassword || '', poll.password_hash)) {
      return { error: 'wrong-password' }
    }
  }

  if (!poll.allow_multiple) {
    const orFilter = user
      ? `voter_session.eq.${voterSession},voter_id.eq.${user.id}`
      : `voter_session.eq.${voterSession}`

    const { data: existing } = await supabase
      .from('votes')
      .select('id')
      .eq('poll_id', pollId)
      .or(orFilter)
      .maybeSingle()

    if (existing) {
      return { error: 'already-voted' }
    }
  }

  const { error } = await supabase
    .from('votes')
    .insert({
      poll_id: pollId,
      option_id: optionId,
      voter_id: user?.id || null,
      voter_session: voterSession,
      voter_name: (voterName || '').trim(),
    })

  if (error) {
    return { error: error.message }
  }

  revalidatePath(`/polls/${pollId}`)
}

export async function deletePoll(pollId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return

  await supabase.from('polls').delete().eq('id', pollId).eq('created_by', user.id)

  revalidatePath('/polls')
  redirect('/polls')
}
