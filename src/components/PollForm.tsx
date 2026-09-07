'use client'

import { useActionState, useState } from 'react'
import { createPoll } from '@/app/actions/polls'
import { useI18n } from '@/components/LanguageProvider'

const initialState = { error: '' }

export default function PollForm() {
  const { t } = useI18n()
  const [state, formAction, pending] = useActionState(createPoll, initialState)
  const [options, setOptions] = useState<string[]>(['', ''])
  const [draft, setDraft] = useState('')
  const [fixedCount, setFixedCount] = useState(false)

  const addOption = () => {
    const value = draft.trim()
    if (!value) return
    setOptions((prev) => [...prev, value])
    setDraft('')
  }

  const updateOption = (index: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === index ? value : opt)))
  }

  const removeOption = (index: number) => {
    setOptions((prev) => prev.filter((_, i) => i !== index))
  }

  const moveOption = (index: number, direction: -1 | 1) => {
    const target = index + direction
    if (target < 0 || target >= options.length) return
    setOptions((prev) => {
      const next = [...prev]
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  const cleanedOptions = options.map((o) => o.trim()).filter(Boolean)
  const allOptions = draft.trim() ? [...cleanedOptions, draft.trim()] : cleanedOptions

  return (
    <form action={formAction} className="space-y-6">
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
        <span className="block text-sm font-medium text-paper-text mb-1.5">{t('create.options')}</span>
        <div className="space-y-2 mb-2">
          {options.map((option, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="w-6 text-xs text-paper-muted text-center font-[family-name:var(--font-mono)]">{index + 1}</span>
              <input
                value={option}
                onChange={(e) => updateOption(index, e.target.value)}
                placeholder={t('create.optionPlaceholder')}
                aria-label={`${t('create.option')} ${index + 1}`}
                className="flex-1 border border-paper-border bg-paper-surface px-3 py-2 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
              />
              <div className="flex items-center gap-1">
                <button
                  type="button" onClick={() => moveOption(index, -1)} disabled={index === 0}
                  aria-label={t('create.moveUp')} title={t('create.moveUp')}
                  className="w-7 h-7 border border-paper-border text-paper-muted hover:text-paper-primary hover:border-paper-primary disabled:opacity-30 disabled:hover:text-paper-muted disabled:hover:border-paper-border transition-colors text-sm leading-none"
                >↑</button>
                <button
                  type="button" onClick={() => moveOption(index, 1)} disabled={index === options.length - 1}
                  aria-label={t('create.moveDown')} title={t('create.moveDown')}
                  className="w-7 h-7 border border-paper-border text-paper-muted hover:text-paper-primary hover:border-paper-primary disabled:opacity-30 disabled:hover:text-paper-muted disabled:hover:border-paper-border transition-colors text-sm leading-none"
                >↓</button>
                <button
                  type="button" onClick={() => removeOption(index)}
                  aria-label={t('create.removeOption')} title={t('create.removeOption')}
                  className="w-7 h-7 border border-paper-border text-paper-muted hover:text-paper-danger hover:border-paper-danger transition-colors text-sm leading-none"
                >✕</button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addOption()
              }
            }}
            placeholder={t('create.optionPlaceholder')}
            className="flex-1 border border-paper-border bg-paper-surface px-3 py-2 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
          />
          <button
            type="button" onClick={addOption} disabled={!draft.trim()}
            className="px-4 border border-paper-primary text-paper-primary text-sm hover:bg-paper-primary/5 transition-colors disabled:opacity-40"
          >{t('create.addOption')}</button>
        </div>
        <input type="hidden" name="options" value={JSON.stringify(allOptions)} />
      </div>
      <fieldset className="border border-paper-border p-4 space-y-2">
        <legend className="text-sm font-medium text-paper-text px-1">{t('create.visibility')}</legend>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="isPublic" value="true" defaultChecked className="accent-paper-primary" />
          <span className="text-sm text-paper-text">{t('create.public')}</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" name="isPublic" value="false" className="accent-paper-primary" />
          <span className="text-sm text-paper-text">{t('create.private')}</span>
        </label>
      </fieldset>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-paper-text mb-1.5">{t('create.password')}</label>
        <input
          id="password" name="password" type="password" autoComplete="new-password"
          placeholder={t('create.passwordHint')}
          className="w-full border border-paper-border bg-paper-surface px-4 py-2.5 text-sm text-paper-text placeholder:text-paper-muted/50 focus:outline-none focus:border-paper-primary transition-colors"
        />
      </div>
      <label className="flex items-center gap-3 border border-paper-border p-3 cursor-pointer hover:bg-paper-subtle transition-colors">
        <input id="allowMultiple" name="allowMultiple" type="checkbox" className="w-4 h-4 accent-paper-primary" />
        <div>
          <span className="text-sm font-medium text-paper-text">{t('create.allowMultiple')}</span>
          <p className="text-xs text-paper-muted">{t('create.allowMultipleHint')}</p>
        </div>
      </label>
      <div className="border border-paper-border p-3 space-y-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox" checked={fixedCount}
            onChange={(e) => setFixedCount(e.target.checked)}
            className="w-4 h-4 accent-paper-primary"
          />
          <div>
            <span className="text-sm font-medium text-paper-text">{t('create.fixedCount')}</span>
            <p className="text-xs text-paper-muted">{t('create.fixedCountHint')}</p>
          </div>
        </label>
        {fixedCount && (
          <div className="pl-7">
            <label htmlFor="maxChoices" className="block text-xs text-paper-muted mb-1.5">{t('create.fixedCountLabel')}</label>
            <input
              id="maxChoices" name="maxChoices" type="number" min={1} max={50} defaultValue={3} required
              className="w-24 border border-paper-border bg-paper-surface px-3 py-2 text-sm text-paper-text focus:outline-none focus:border-paper-primary transition-colors"
            />
          </div>
        )}
      </div>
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
