export function normalizeOption(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ')
}

export function validatePollOptions(options: string[]): string | null {
  const cleaned = options.map(normalizeOption).filter(Boolean)
  if (cleaned.length < 2) return 'At least 2 options are required'
  return null
}

export function validatePollInput(title: string, options: string[]): string | null {
  if (!title?.trim() || !Array.isArray(options) || options.length === 0) {
    return 'Title and options are required'
  }
  return validatePollOptions(options)
}

export function getUsername(email: string | undefined, metadataUsername?: string): string {
  return metadataUsername || email?.split('@')[0] || 'user'
}

export function parseClosesAt(raw: string | null | undefined): string | null {
  if (!raw || !raw.trim()) return null
  const date = new Date(raw.trim())
  if (isNaN(date.getTime()) || date.getTime() <= Date.now()) return null
  return date.toISOString()
}

export function isPollClosed(poll: { closes_at: string | null | undefined }): boolean {
  return !!poll.closes_at && new Date(poll.closes_at).getTime() <= Date.now()
}

export function validateVoterName(name: string, requireName: boolean): string | null {
  if (requireName && !name.trim()) return 'name-required'
  return null
}

export function formatDateTime(iso: string, lang: 'en' | 'es'): string {
  return new Date(iso).toLocaleString(lang === 'es' ? 'es-AR' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}
