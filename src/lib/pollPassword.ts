import { createHash } from 'node:crypto'

const HASH_PREFIX = 'tinta:'

export function hashPollPassword(password: string): string {
  return createHash('sha256').update(HASH_PREFIX + password).digest('hex')
}

export function isPollPasswordCorrect(entered: string, storedHash: string | null): boolean {
  if (!storedHash) return true
  return hashPollPassword(entered) === storedHash
}
