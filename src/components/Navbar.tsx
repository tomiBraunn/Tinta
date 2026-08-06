'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabaseClient'
import { useI18n } from '@/components/LanguageProvider'
import { useTheme } from '@/components/ThemeProvider'
import type { User } from '@supabase/supabase-js'

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const { t } = useI18n()
  const { theme, toggle } = useTheme()
  const [user, setUser] = useState<User | null>(null)

  const isLanding = pathname === '/'

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    setUser(null)
    router.push('/login')
    router.refresh()
  }

  return (
    <nav className="bg-paper-surface border-b border-paper-border sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-[family-name:var(--font-display)] font-bold text-lg text-paper-primary tracking-tight">
          Tinta<span className="text-paper-secondary">.</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            className="text-sm text-paper-muted hover:text-paper-primary transition-colors px-3 py-1.5"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
          <Link href="/polls" className="text-sm text-paper-muted hover:text-paper-primary transition-colors px-3 py-1.5">
            {t('nav.explore')}
          </Link>
          {user ? (
            <>
              <Link href="/dashboard" className="text-sm text-paper-muted hover:text-paper-primary transition-colors px-3 py-1.5">
                {t('nav.dashboard')}
              </Link>
              <Link
                href="/polls/create"
                className="text-sm bg-paper-primary text-paper-surface px-4 py-1.5 hover:opacity-80 transition-opacity"
              >
                {t('nav.new')}
              </Link>
              <button onClick={handleLogout} className="text-sm text-paper-muted hover:text-paper-danger transition-colors px-3 py-1.5">
                {t('nav.signOut')}
              </button>
            </>
          ) : (
            <>
              {!isLanding && (
                <>
                  <Link href="/login" className="text-sm text-paper-muted hover:text-paper-primary transition-colors px-3 py-1.5">
                    {t('nav.signIn')}
                  </Link>
                  <Link
                    href="/register"
                    className="text-sm bg-paper-primary text-paper-surface px-4 py-1.5 hover:opacity-80 transition-opacity"
                  >
                    {t('nav.signUp')}
                  </Link>
                </>
              )}
              {isLanding && (
                <Link
                  href="/polls/create"
                  className="text-sm bg-paper-primary text-paper-surface px-4 py-1.5 hover:opacity-80 transition-opacity"
                >
                  {t('nav.new')}
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
