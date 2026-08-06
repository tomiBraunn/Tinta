'use client'

import PollForm from '@/components/PollForm'
import { useI18n } from '@/components/LanguageProvider'

export default function CreatePollContent({ isAuthenticated }: { isAuthenticated: boolean }) {
  const { t } = useI18n()

  return (
    <div className="max-w-lg mx-auto mt-8 px-6 pb-16">
      <div className="mb-6">
        <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold text-paper-text">{t('create.title')}</h1>
        <p className="text-sm text-paper-muted mt-1">{t('create.subtitle')}</p>
      </div>
      <div className="bg-paper-surface border border-paper-border p-8">
        <PollForm isAuthenticated={isAuthenticated} />
      </div>
    </div>
  )
}
