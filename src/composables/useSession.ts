/**
 * Per-tab session id. Used to key conversational memory on the backend.
 *
 * - Lives in sessionStorage so it survives in-tab navigation but resets
 *   on tab close (matching the user's expectation of "fresh state").
 * - newSession() generates a fresh id, returns the *previous* one so the
 *   caller can flush it via /document/clear.
 */

const KEY = 'lexforge.sessionId'

function genId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  // Fallback: random hex (no crypto in older browsers — unlikely here).
  const a = Math.random().toString(16).slice(2, 10)
  const b = Math.random().toString(16).slice(2, 10)
  return `s-${a}-${b}`
}

export function getSessionId(): string {
  let id = sessionStorage.getItem(KEY)
  if (!id) {
    id = genId()
    sessionStorage.setItem(KEY, id)
  }
  return id
}

/** Mint a fresh session id, return the previous one (or null). */
export function rotateSession(): { previous: string | null; current: string } {
  const previous = sessionStorage.getItem(KEY)
  const current = genId()
  sessionStorage.setItem(KEY, current)
  return { previous, current }
}
