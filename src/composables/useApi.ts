/**
 * Backend client for the LexForge API.
 */

import { authHeaders, invalidateKey } from './useAccessKey'

// const BASE = 'http://localhost:8000'
const BASE = 'https://api.ncorplabs.com'

export async function generateAccessKey(payload: { email: string; company: string }): Promise<void> {
  const res = await fetch(`${BASE}/auth/request-token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (res.ok) return
  if (res.status === 405) {
    const msg = await readServerMessage(res)
    throw new Error(msg || 'Request not allowed.')
  }
  throw new Error(`request-token failed: ${res.status}`)
}

async function readServerMessage(res: Response): Promise<string> {
  try {
    const data = await res.clone().json()
    return data?.message || data?.detail || data?.error || ''
  } catch {
    return (await res.text().catch(() => '')) || ''
  }
}

export type VerifyResult = 'ok' | 'invalid' | 'expired' | 'error'

export async function verifyToken(token: string): Promise<VerifyResult> {
  const res = await fetch(`${BASE}/auth/verify-token`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (res.ok) return 'ok'
  if (res.status === 401) return 'invalid'
  if (res.status === 410) return 'expired'
  return 'error'
}

export interface QuestionResult {
  chunk_id: string
  page: number | null
  text: string
  rerank_score: number
  vector_score: number | null
  bm25_rank: number | null
}

export interface BusinessQuestion {
  title: string
  question: string
  paths: string[]
  results: QuestionResult[]
  analysis: string
  summary: string
  /** Per-parameter risk score 0-10 (10 = highest risk). */
  score: number
}

export interface QGenResponse {
  document_id: string
  verdict: string
  /** Overall business-risk score 0-10 (10 = highest risk). */
  score: number
  questions: BusinessQuestion[]
}

export interface DocumentStats {
  document_id: string
  pages: number
  chunks: number
  citations: number
}

export async function fetchDocumentStats(documentId: string): Promise<DocumentStats> {
  const url = `${BASE}/document/${encodeURIComponent(documentId)}/stats`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`stats failed: ${res.status}`)
  return res.json()
}

export async function clearSession(opts: { sessionId?: string; documentId?: string }): Promise<void> {
  const url = `${BASE}/document/clear`
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: opts.sessionId ?? null, document_id: opts.documentId ?? null }),
  }).catch((e) => {
    // best-effort: clear failures shouldn't block the UI
    console.warn('clearSession failed', e)
  })
}

export async function fetchRiskAnalysis(
  documentId: string,
  expert: string = 'business_model',
): Promise<QGenResponse> {
  const url = `${BASE}/analysis/${encodeURIComponent(expert)}/analyze?document_id=${encodeURIComponent(documentId)}`
  const res = await fetch(url, { method: 'POST' })
  if (!res.ok) throw new Error(`${expert} analyze failed: ${res.status} ${await res.text().catch(() => '')}`)
  return res.json()
}

export interface RefItem {
  label: string         // breadcrumb to display, e.g. "Item 1A. > Business Risks > Supply chain"
  heading?: string      // leaf heading text — what to search for in the PDF text layer
  page?: number | null  // page number where the leaf heading lives (1-indexed PDF page)
}

export type StreamEvent =
  | { type: 'status'; text: string }
  | { type: 'token'; text: string }
  | { type: 'refs'; items: RefItem[] }

/**
 * Stream the answer for a query against a document.
 *
 * Backend sends NDJSON — one JSON object per line. We parse them and
 * yield typed events so the caller can route status (progress) vs token
 * (content) updates separately.
 */
export async function* streamQuery(
  documentId: string,
  query: string,
  sessionId?: string,
  signal?: AbortSignal,
): AsyncGenerator<StreamEvent, void, unknown> {
  const url = `${BASE}/document/query/stream`
  const body = JSON.stringify({ document_id: documentId, query, session_id: sessionId ?? null })
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/x-ndjson', ...authHeaders() },
    body,
    signal,
  })
  if (res.status === 410) {
    invalidateKey('expired')
    throw new Error('expired')
  }
  if (res.status === 401 || res.status === 403) {
    invalidateKey('invalid')
    throw new Error('unauthorized')
  }
  if (!res.ok || !res.body) {
    const detail = await res.text().catch(() => '')
    throw new Error(`stream failed: ${res.status} ${detail}`)
  }
  const reader = res.body.getReader()
  const decoder = new TextDecoder('utf-8')
  let buf = ''
  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    buf += decoder.decode(value, { stream: true })
    // Process complete lines; keep the trailing partial in buf.
    let nl = buf.indexOf('\n')
    while (nl !== -1) {
      const line = buf.slice(0, nl).trim()
      buf = buf.slice(nl + 1)
      if (line) {
        try {
          const ev = JSON.parse(line) as StreamEvent
          if (ev && (ev.type === 'status' || ev.type === 'token' || ev.type === 'refs')) yield ev
        } catch {
          // ignore malformed lines silently — bytes might span chunks even
          // with newline framing if utf-8 decoding boundaries shift.
        }
      }
      nl = buf.indexOf('\n')
    }
  }
  // Flush any remaining buffered line.
  const tail = buf.trim()
  if (tail) {
    try {
      const ev = JSON.parse(tail) as StreamEvent
      if (ev && (ev.type === 'status' || ev.type === 'token' || ev.type === 'refs')) yield ev
    } catch {
      /* ignore */
    }
  }
}
