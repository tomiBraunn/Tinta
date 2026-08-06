import { describe, it, expect } from 'vitest'
import {
  parseOptions,
  validatePollInput,
  getUsername,
  parseClosesAt,
  isPollClosed,
  isPollExpired,
  validateVoterName,
  guestExpiryIso,
  formatDateTime,
} from '@/lib/pollUtils'

describe('parseOptions', () => {
  it('splits comma-separated options into trimmed strings', () => {
    const result = parseOptions('Option A, Option B, Option C')
    expect(result).toEqual(['Option A', 'Option B', 'Option C'])
  })

  it('trims whitespace from each option', () => {
    const result = parseOptions('  Option A , Option B  ,Option C')
    expect(result).toEqual(['Option A', 'Option B', 'Option C'])
  })

  it('filters out empty entries from trailing commas', () => {
    const result = parseOptions('A,B,')
    expect(result).toEqual(['A', 'B'])
  })

  it('filters out whitespace-only entries', () => {
    const result = parseOptions('A,   ,B')
    expect(result).toEqual(['A', 'B'])
  })

  it('returns empty array for empty string', () => {
    const result = parseOptions('')
    expect(result).toEqual([])
  })
})

describe('validatePollInput', () => {
  it('returns null for valid inputs with 2 options', () => {
    const error = validatePollInput('My Poll', 'A, B')
    expect(error).toBeNull()
  })

  it('returns null for valid inputs with many options', () => {
    const error = validatePollInput('Title', 'A, B, C, D')
    expect(error).toBeNull()
  })

  it('returns error when title is empty', () => {
    const error = validatePollInput('', 'A, B')
    expect(error).toBe('Title and options are required')
  })

  it('returns error when optionsRaw is empty', () => {
    const error = validatePollInput('My Poll', '')
    expect(error).toBe('Title and options are required')
  })

  it('returns error when only 1 option is provided', () => {
    const error = validatePollInput('My Poll', 'A')
    expect(error).toBe('At least 2 options are required')
  })

  it('returns error when title and options are both empty', () => {
    const error = validatePollInput('', '')
    expect(error).toBe('Title and options are required')
  })
})

describe('getUsername', () => {
  it('returns the part before @ from an email', () => {
    const username = getUsername('tomas@example.com')
    expect(username).toBe('tomas')
  })

  it('prefers metadataUsername when provided', () => {
    const username = getUsername('tomas@example.com', 'Tommy')
    expect(username).toBe('Tommy')
  })

  it('returns "user" when email is undefined and no metadata', () => {
    const username = getUsername(undefined)
    expect(username).toBe('user')
  })

  it('returns metadataUsername even without email', () => {
    const username = getUsername(undefined, 'TintaUser')
    expect(username).toBe('TintaUser')
  })
})

describe('parseClosesAt', () => {
  it('parses a valid future datetime-local value to ISO', () => {
    const iso = parseClosesAt('2099-01-01T12:30')
    expect(iso).toBe(new Date('2099-01-01T12:30').toISOString())
  })

  it('returns null for empty or whitespace input', () => {
    expect(parseClosesAt('')).toBeNull()
    expect(parseClosesAt('   ')).toBeNull()
    expect(parseClosesAt(null)).toBeNull()
    expect(parseClosesAt(undefined)).toBeNull()
  })

  it('returns null for invalid dates', () => {
    expect(parseClosesAt('not-a-date')).toBeNull()
  })

  it('returns null for past dates', () => {
    expect(parseClosesAt('2000-01-01T00:00')).toBeNull()
  })
})

describe('isPollClosed', () => {
  it('returns true when closes_at is in the past', () => {
    expect(isPollClosed({ closes_at: '2000-01-01T00:00:00.000Z' })).toBe(true)
  })

  it('returns false when closes_at is null or in the future', () => {
    expect(isPollClosed({ closes_at: null })).toBe(false)
    expect(isPollClosed({ closes_at: '2099-01-01T00:00:00.000Z' })).toBe(false)
  })
})

describe('isPollExpired', () => {
  it('returns true when expires_at is in the past', () => {
    expect(isPollExpired({ expires_at: '2000-01-01T00:00:00.000Z' })).toBe(true)
  })

  it('returns false when expires_at is null or in the future', () => {
    expect(isPollExpired({ expires_at: null })).toBe(false)
    expect(isPollExpired({ expires_at: '2099-01-01T00:00:00.000Z' })).toBe(false)
  })
})

describe('guestExpiryIso', () => {
  it('returns an ISO date roughly one week ahead', () => {
    const expiry = new Date(guestExpiryIso()).getTime()
    const now = Date.now()
    const weekMs = 7 * 24 * 60 * 60 * 1000
    expect(expiry).toBeGreaterThan(now + weekMs - 60_000)
    expect(expiry).toBeLessThan(now + weekMs + 60_000)
  })
})

describe('validateVoterName', () => {
  it('returns name-required when a name is required but empty', () => {
    expect(validateVoterName('', true)).toBe('name-required')
    expect(validateVoterName('   ', true)).toBe('name-required')
  })

  it('returns null when a name is provided', () => {
    expect(validateVoterName('Ana', true)).toBeNull()
  })

  it('returns null when a name is not required', () => {
    expect(validateVoterName('', false)).toBeNull()
  })
})

describe('formatDateTime', () => {
  it('formats an ISO date into a readable string', () => {
    const formatted = formatDateTime('2099-01-01T12:30:00.000Z', 'en')
    expect(formatted).toMatch(/2099/)
  })
})
