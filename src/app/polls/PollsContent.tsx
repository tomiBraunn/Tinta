'use client'

import PollCard from '@/components/PollCard'
import { useI18n } from '@/components/LanguageProvider'
import type { Poll } from '@/types'

export default function PollsContent({ polls }: { polls: Poll[] }) {
  const { t } = useI18n()

  return (
    <div className="max-w-2xl mx-auto mt-8 px-6 pb-16">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-paper-text">{t('polls.title')}</h1>
        <span className="font-[family-name:var(--font-mono)] text-xs text-paper-muted">{t('polls.active', { count: polls.length })}</span>
      </div>
      {polls.length === 0 ? (
        <div className="text-center py-20 border border-paper-border bg-paper-surface">
          <p className="text-paper-muted font-medium">{t('polls.empty')}</p>
          <p className="text-xs text-paper-muted mt-1">{t('polls.emptyHint')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {polls.map((poll) => <PollCard key={poll.id} poll={poll} />)}
        </div>
      )}
    </div>
  )
}
