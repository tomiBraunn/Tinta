'use client'

import Link from 'next/link'
import PollCard from '@/components/PollCard'
import { useI18n } from '@/components/LanguageProvider'
import type { Poll } from '@/types'

export default function DashboardContent({
  displayName,
  polls,
  totalVotes,
  totalOptions,
}: {
  displayName: string
  polls: Poll[]
  totalVotes: number
  totalOptions: number
}) {
  const { t } = useI18n()

  return (
    <div className="max-w-3xl mx-auto mt-8 px-6 pb-16">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-paper-text">
          {displayName}
        </h1>
        <p className="text-sm text-paper-muted mt-1">{t('dash.title')}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: t('dash.polls'), value: polls?.length || 0 },
          { label: t('dash.options'), value: totalOptions },
          { label: t('dash.votes'), value: totalVotes || 0 },
        ].map((s) => (
          <div key={s.label} className="border border-paper-border bg-paper-surface p-5 text-center">
            <p className="font-[family-name:var(--font-mono)] text-3xl text-paper-text">{s.value}</p>
            <p className="text-xs text-paper-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mb-8">
        <Link href="/polls/create" className="bg-paper-primary text-paper-surface px-5 py-2.5 text-sm font-medium hover:opacity-80 transition-opacity">
          {t('dash.newPoll')}
        </Link>
        <Link href="/polls" className="border border-paper-border text-paper-text px-5 py-2.5 text-sm font-medium hover:bg-paper-surface transition-colors">
          {t('dash.explore')}
        </Link>
      </div>

      {polls && polls.length > 0 ? (
        <div>
          <h2 className="font-[family-name:var(--font-display)] font-semibold text-paper-text mb-4">{t('dash.yourPolls')}</h2>
          <div className="space-y-3">
            {polls.map((poll) => <PollCard key={poll.id} poll={poll} />)}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 border border-paper-border bg-paper-surface">
          <p className="text-paper-muted font-medium">{t('dash.empty')}</p>
          <Link href="/polls/create" className="text-paper-primary text-sm underline underline-offset-2 hover:opacity-70 transition-opacity mt-2 inline-block">
            {t('dash.createFirst')}
          </Link>
        </div>
      )}
    </div>
  )
}
