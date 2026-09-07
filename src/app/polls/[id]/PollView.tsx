'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabaseClient'
import { useI18n } from '@/components/LanguageProvider'
import { isPollClosed, validateVoterName, formatDateTime } from '@/lib/pollUtils'
import PieChart from '@/components/PieChart'
import type { Poll, PollOption } from '@/types'

const SESSION_KEY = 'poll_session_id'

function getSessionId(): string {
  if (typeof window === 'undefined') return ''
  let id = localStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(SESSION_KEY, id)
  }
  return id
}

export default function PollView({
  poll,
  options: initialOptions,
  totalVotes: initialTotal,
  votes,
  isAdmin,
  hasPassword,
  adminToken,
}: {
  poll: Poll
  options: PollOption[]
  totalVotes: number
  votes: { option_id: string; voter_name: string }[]
  isAdmin: boolean
  hasPassword: boolean
  adminToken: string
}) {
  const router = useRouter()
  const { lang, t } = useI18n()
  const supabase = createClient()
  const sessionId = getSessionId()

  const [options, setOptions] = useState<PollOption[]>(initialOptions)
  const [totalVotes, setTotalVotes] = useState(initialTotal)
  const [hasVoted, setHasVoted] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [voterName, setVoterName] = useState('')
  const [password, setPassword] = useState('')
  const [voting, setVoting] = useState(false)
  const [error, setError] = useState('')
  const [userId, setUserId] = useState<string | null>(null)

  const closed = isPollClosed(poll)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id || null))
  }, [])

  useEffect(() => {
    const channel = supabase
      .channel(`poll-${poll.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'votes',
        filter: `poll_id=eq.${poll.id}`,
      }, async () => {
        const { data: newVotes } = await supabase.from('votes').select('*').eq('poll_id', poll.id)
        if (newVotes) {
          const counts: Record<string, number> = {}
          newVotes.forEach((v) => { counts[v.option_id] = (counts[v.option_id] || 0) + 1 })
          setOptions((prev) => prev.map((o) => ({ ...o, vote_count: counts[o.id] || 0 })))
          setTotalVotes(newVotes.length)
        }
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [poll.id])

  useEffect(() => {
    const orFilter = userId
      ? `voter_session.eq.${sessionId},voter_id.eq.${userId}`
      : `voter_session.eq.${sessionId}`

    supabase
      .from('votes')
      .select('option_id')
      .eq('poll_id', poll.id)
      .or(orFilter)
      .then(({ data }) => {
        if (data && data.length > 0) setHasVoted(true)
      })
  }, [poll.id, sessionId, userId])

  const maxChoices = poll.max_choices ?? 0
  const totalPicked = Object.values(quantities).reduce((sum, n) => sum + n, 0)

  const changeQty = (optionId: string, delta: 1 | -1) => {
    setQuantities((prev) => {
      const current = prev[optionId] || 0
      if (delta === 1 && totalPicked >= maxChoices) return prev
      const next = Math.max(0, current + delta)
      return { ...prev, [optionId]: next }
    })
  }

  const toggleOption = (optionId: string) => {
    setSelectedOptions((prev) =>
      poll.allow_multiple
        ? prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
        : [optionId]
    )
  }

  const handleVote = async () => {
    const picks: { optionId: string; quantity: number }[] = maxChoices
      ? Object.entries(quantities)
          .filter(([, n]) => n > 0)
          .map(([optionId, n]) => ({ optionId, quantity: n }))
      : selectedOptions.map((optionId) => ({ optionId, quantity: 1 }))

    if (picks.length === 0 || voting || closed) return
    if (maxChoices && totalPicked !== maxChoices) return
    const nameError = validateVoterName(voterName, poll.require_name)
    if (nameError) {
      setError(t('poll.nameRequired'))
      return
    }
    setVoting(true)
    setError('')

    for (const pick of picks) {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          poll_id: poll.id,
          option_id: pick.optionId,
          quantity: pick.quantity,
          voter_session: sessionId,
          voter_name: voterName.trim(),
          voter_password: password,
          admin_token: adminToken,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(
          data.error === 'already-voted'
            ? t('poll.alreadyVoted')
            : data.error === 'poll-closed'
              ? t('poll.closed')
              : data.error === 'wrong-password'
                ? t('poll.wrongPassword')
                : data.error === 'max-choices'
                  ? t('poll.maxChoicesError')
                  : t('poll.voteError')
        )
        setVoting(false)
        return
      }
    }

    setHasVoted(true)
    setVoting(false)
    router.refresh()
  }

  const showResults = hasVoted || closed
  const showVoters =
    votes.length > 0 &&
    (isAdmin || poll.names_visibility === 'public') &&
    showResults

  const optionTextById = new Map(options.map((o) => [o.id, o.option_text]))

  return (
    <div className="max-w-xl mx-auto mt-8 px-6 pb-16">
      <div className="bg-paper-surface border border-paper-border p-8">
        <div className="mb-1">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-paper-text">{poll.title}</h1>
        </div>
        {poll.description && <p className="text-sm text-paper-muted mt-1">{poll.description}</p>}

        <div className="flex flex-wrap items-center gap-3 mt-4 mb-6 text-xs text-paper-muted">
          <span className="font-[family-name:var(--font-mono)]">{poll.profiles?.username || t('poll.anonymous')}</span>
          <span className="w-px h-3 bg-paper-border" />
          <span>{poll.allow_multiple ? t('poll.multiple') : t('poll.single')}</span>
          <span className="w-px h-3 bg-paper-border" />
          <span className="font-[family-name:var(--font-mono)]">{totalVotes === 1 ? t('poll.voteOne', { count: totalVotes }) : t('poll.votes', { count: totalVotes })}</span>
          {poll.closes_at && (
            <>
              <span className="w-px h-3 bg-paper-border" />
              <span>{t('poll.closesOn', { date: formatDateTime(poll.closes_at, lang) })}</span>
            </>
          )}
        </div>

        {closed && (
          <div className="border border-paper-danger/30 bg-paper-danger/5 text-paper-danger text-sm px-4 py-3 mb-6">
            {t('poll.closed')}
          </div>
        )}

        {showResults ? (
          <div>
            {!closed && (
              <p className="font-[family-name:var(--font-mono)] text-xs text-paper-success mb-6">{t('poll.voted')}</p>
            )}
            <PieChart options={options} totalVotes={totalVotes} />

            {showVoters && (
              <div className="mt-8">
                <h2 className="font-[family-name:var(--font-display)] font-semibold text-paper-text mb-3">{t('poll.voters')}</h2>
                <div className="border border-paper-border divide-y divide-paper-border">
                  {votes.map((v, i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-2.5 text-sm gap-3 min-w-0">
                      <span className="text-paper-text truncate min-w-0">{v.voter_name}</span>
                      <span className="text-paper-muted truncate min-w-0">{optionTextById.get(v.option_id)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {poll.require_name && !isAdmin && poll.names_visibility === 'admin' && votes.length > 0 && (
              <p className="text-xs text-paper-muted mt-6">{t('poll.namesAdminOnly')}</p>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm text-paper-text mb-3">
              {maxChoices
                ? t('poll.selectExactly', { count: maxChoices })
                : poll.allow_multiple ? t('poll.selectMany') : t('poll.selectOne')}
            </p>
            {maxChoices ? (
              <div className="mb-5">
                <p className="font-[family-name:var(--font-mono)] text-xs text-paper-muted mb-2 text-right">
                  {t('poll.progress', { current: totalPicked, total: maxChoices })}
                </p>
                <div className="space-y-2">
                  {options.map((opt) => {
                    const qty = quantities[opt.id] || 0
                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center justify-between border px-4 py-3 text-sm ${
                          qty > 0 ? 'border-paper-primary bg-paper-primary/5' : 'border-paper-border'
                        }`}
                      >
                        <span className={qty > 0 ? 'text-paper-primary' : 'text-paper-text'}>{opt.option_text}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button" onClick={() => changeQty(opt.id, -1)} disabled={qty === 0}
                            aria-label="−"
                            className="w-7 h-7 border border-paper-border text-paper-muted hover:text-paper-primary hover:border-paper-primary disabled:opacity-30 transition-colors leading-none"
                          >−</button>
                          <span className="w-6 text-center font-[family-name:var(--font-mono)] text-paper-text">{qty}</span>
                          <button
                            type="button" onClick={() => changeQty(opt.id, 1)} disabled={totalPicked >= maxChoices}
                            aria-label="+"
                            className="w-7 h-7 border border-paper-border text-paper-muted hover:text-paper-primary hover:border-paper-primary disabled:opacity-30 transition-colors leading-none"
                          >+</button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-2 mb-5">
                {options.map((opt) => {
                  const selected = selectedOptions.includes(opt.id)
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleOption(opt.id)}
                      className={`w-full text-left border px-4 py-3 text-sm transition-colors ${
                        selected
                          ? 'border-paper-primary bg-paper-primary/5 text-paper-primary'
                          : 'border-paper-border text-paper-text hover:border-paper-text/30'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                          selected ? 'border-paper-primary bg-paper-primary' : 'border-paper-muted'
                        }`}>
                          {selected && <span className="text-paper-surface text-xs leading-none">✔</span>}
                        </div>
                        {opt.option_text}
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
            {poll.require_name && (
              <div className="mb-5">
                <label htmlFor="voterName" className="block text-sm font-medium text-paper-text mb-1.5">{t('poll.yourName')}</label>
                <input
                  id="voterName" type="text" value={voterName}
                  onChange={(e) => setVoterName(e.target.value)}
                  placeholder={t('poll.namePlaceholder')}
                  className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
                />
              </div>
            )}
            {hasPassword && !isAdmin && (
              <div className="mb-5">
                <p className="text-xs text-paper-muted mb-1.5 font-[family-name:var(--font-mono)]">{t('poll.protected')}</p>
                <input
                  id="pollPassword" type="password" value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('poll.passwordPlaceholder')}
                  className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
                />
              </div>
            )}
            {error && (
              <div className="border border-paper-danger/30 bg-paper-danger/5 text-paper-danger text-sm px-4 py-3 mb-4">{error}</div>
            )}
            <button
              onClick={handleVote}
              disabled={voting || (maxChoices ? totalPicked !== maxChoices : selectedOptions.length === 0)}
              className="w-full bg-paper-primary text-paper-surface py-3 text-sm font-medium hover:opacity-80 transition-opacity disabled:opacity-50"
            >
              {voting ? t('poll.voting') : t('poll.vote')}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
