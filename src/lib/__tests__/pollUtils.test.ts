import { describe, it, expect } from 'vitest'
import {
  normalizeOption,
  validatePollOptions,
  validatePollInput,
  getUsername,
  parseClosesAt,
  isPollClosed,
  validateVoterName,
  validateMaxChoices,
  formatDateTime,
} from '@/lib/pollUtils'

describe('normalizeOption', () => {
  it('trims whitespace and collapses inner spaces', () => {
    expect(normalizeOption('  Option   A  ')).toBe('Option A')
  })
})

describe('validatePollOptions', () => {
  it('returns null for 2 or more options', () => {
    expect(validatePollOptions(['A', 'B'])).toBeNull()
    expect(validatePollOptions(['A', 'B', 'C'])).toBeNull()
  })

  it('filters out blank entries before counting', () => {
    expect(validatePollOptions(['A', '', '  '])).toBe('At least 2 options are required')
  })

  it('returns error when fewer than 2 options', () => {
    expect(validatePollOptions(['A'])).toBe('At least 2 options are required')
    expect(validatePollOptions([])).toBe('At least 2 options are required')
  })
})

describe('validatePollInput', () => {
  it('returns null for valid inputs with 2 options', () => {
    const error = validatePollInput('My Poll', ['A', 'B'])
    expect(error).toBeNull()
  })

  it('returns null for valid inputs with many options', () => {
    const error = validatePollInput('Title', ['A', 'B', 'C', 'D'])
    expect(error).toBeNull()
  })

  it('returns error when title is empty', () => {
    const error = validatePollInput('', ['A', 'B'])
    expect(error).toBe('Title and options are required')
  })

  it('returns error when no options are provided', () => {
    const error = validatePollInput('My Poll', [])
    expect(error).toBe('Title and options are required')
  })

  it('returns error when only 1 option is provided', () => {
    const error = validatePollInput('My Poll', ['A'])
    expect(error).toBe('At least 2 options are required')
  })

  it('returns error when title and options are both empty', () => {
    const error = validatePollInput('', [])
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

describe('validateMaxChoices', () => {
  it('treats empty input as feature off', () => {
    expect(validateMaxChoices('')).toEqual({ value: null, error: null })
    expect(validateMaxChoices(null)).toEqual({ value: null, error: null })
    expect(validateMaxChoices(undefined)).toEqual({ value: null, error: null })
  })

  it('accepts a whole number between 1 and 50', () => {
    expect(validateMaxChoices('3')).toEqual({ value: 3, error: null })
    expect(validateMaxChoices('50')).toEqual({ value: 50, error: null })
  })

  it('rejects zero, negatives, decimals and out-of-range values', () => {
    expect(validateMaxChoices('0').error).toBe('max-choices-invalid')
    expect(validateMaxChoices('-2').error).toBe('max-choices-invalid')
    expect(validateMaxChoices('2.5').error).toBe('max-choices-invalid')
    expect(validateMaxChoices('51').error).toBe('max-choices-invalid')
    expect(validateMaxChoices('abc').error).toBe('max-choices-invalid')
  })
})

describe('formatDateTime', () => {
  it('formats an ISO date into a readable string', () => {
    const formatted = formatDateTime('2099-01-01T12:30:00.000Z', 'en')
    expect(formatted).toMatch(/2099/)
  })
})
