export function parseOptions(raw: string): string[] {
  return raw.split(',').map(o => o.trim()).filter(Boolean)
}

export function validatePollInput(title: string, optionsRaw: string): string | null {
  if (!title || !optionsRaw) return 'Title and options are required'
  const options = parseOptions(optionsRaw)
  if (options.length < 2) return 'At least 2 options are required'
  return null
}

export function getUsername(email: string | undefined, metadataUsername?: string): string {
  return metadataUsername || email?.split('@')[0] || 'user'
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

export function guestExpiryIso(): string {
  return new Date(Date.now() + WEEK_MS).toISOString()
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

export function isPollExpired(poll: { expires_at: string | null | undefined }): boolean {
  return !!poll.expires_at && new Date(poll.expires_at).getTime() <= Date.now()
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
