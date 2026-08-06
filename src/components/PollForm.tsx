'use client'

import { useActionState } from 'react'
import { createPoll } from '@/app/actions/polls'
import { useI18n } from '@/components/LanguageProvider'

const initialState = { error: '' }

export default function PollForm({ isAuthenticated }: { isAuthenticated: boolean }) {
  const { t } = useI18n()
  const [state, formAction, pending] = useActionState(createPoll, initialState)

  return (
    <form action={formAction} className="space-y-6">
      {!isAuthenticated && (
        <div className="border border-paper-primary/30 bg-paper-primary/5 text-sm text-paper-text px-4 py-3 leading-relaxed">
          {t('create.guestNotice')}
        </div>
      )}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-paper-text mb-1.5">{t('create.pollTitle')}</label>
        <input
          id="title" name="title" required placeholder={t('create.titlePlaceholder')}
          className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-paper-text mb-1.5">{t('create.description')}</label>
        <textarea
          id="description" name="description" rows={2} placeholder={t('create.descPlaceholder')}
          className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors resize-none"
        />
      </div>
      <div>
        <label htmlFor="options" className="block text-sm font-medium text-paper-text mb-1.5">{t('create.options')}</label>
        <input
          id="options" name="options" required placeholder={t('create.optionsPlaceholder')}
          className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
        />
        <p className="text-xs text-paper-muted mt-1.5 font-[family-name:var(--font-mono)]">{t('create.commaSeparated')}</p>
      </div>
      <label className="flex items-center gap-3 border border-paper-border p-3 cursor-pointer hover:bg-paper-subtle transition-colors">
        <input id="allowMultiple" name="allowMultiple" type="checkbox" className="w-4 h-4 accent-paper-primary" />
        <div>
          <span className="text-sm font-medium text-paper-text">{t('create.allowMultiple')}</span>
          <p className="text-xs text-paper-muted">{t('create.allowMultipleHint')}</p>
        </div>
      </label>
      <label className="flex items-center gap-3 border border-paper-border p-3 cursor-pointer hover:bg-paper-subtle transition-colors">
        <input id="requireName" name="requireName" type="checkbox" className="w-4 h-4 accent-paper-primary" />
        <div>
          <span className="text-sm font-medium text-paper-text">{t('create.requireName')}</span>
        </div>
      </label>
      <fieldset className="border border-paper-border p-4 space-y-2">
        <legend className="text-sm font-medium text-paper-text px-1">{t('create.nameVisibility')}</legend>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="namesVisibility" value="public" className="accent-paper-primary" />
          <span className="text-sm text-paper-text">{t('create.namesPublic')}</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="namesVisibility" value="admin" defaultChecked className="accent-paper-primary" />
          <span className="text-sm text-paper-text">{t('create.namesAdmin')}</span>
        </label>
      </fieldset>
      <div>
        <label htmlFor="closesAt" className="block text-sm font-medium text-paper-text mb-1.5">{t('create.closesAt')}</label>
        <input
          id="closesAt" name="closesAt" type="datetime-local"
          className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text focus:outline-none focus:border-paper-primary transition-colors"
        />
      </div>
      {state?.error && (
        <div className="border border-paper-danger/30 bg-paper-danger/5 text-paper-danger text-sm px-4 py-3">{state.error}</div>
      )}
      <button
        type="submit" disabled={pending}
        className="w-full bg-paper-primary text-paper-surface py-2.5 text-sm font-medium hover:opacity-80 transition-opacity disabled:opacity-50"
      >
        {pending ? t('create.creating') : t('create.submit')}
      </button>
    </form>
  )
}
