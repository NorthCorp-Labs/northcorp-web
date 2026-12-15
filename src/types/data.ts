export interface RagasMetric {
  /** Display value (string so we can keep formats like "0.94" or "−42") */
  value: string
  /** Small superscript text (e.g. "RAGAS", "%") */
  sup?: string
  /** Bottom label */
  label: string
  /** Optional delta chip (e.g. "+0.21") */
  delta?: string
}

export interface RiskCitation {
  src: string
  text: string
}

export interface RiskItem {
  num: string
  title: string
  /** Full risk-probing question (live data only; static items omit this). */
  question?: string
  /** Synthesized one-line risk summary (live data only). */
  summary?: string
  level: 'lo' | 'me' | 'hi'
  meterFilled: number   // 0..5
  description: string
  citations: RiskCitation[]
}

export interface RiskSummary {
  composite: string         // e.g. "6.4"
  outOf: string             // e.g. "/10"
  scale: string             // e.g. "Moderate-elevated"
  delta: string             // e.g. "+0.6"
  body: string
  bar: { lo: number; me: number; hi: number }
}

export interface SuggestedQuestion {
  label: string
  q: string
}

export interface LexForgeData {
  documentId: string
  header: {
    project: string
    status: string
    domain: string
    stack: string
    evalFramework: string
  }
  hero: {
    docTitle: string
    docMeta: string
    pages: number
    chunks: number
    citations: number
  }
  metrics: RagasMetric[]
  risk: {
    summary: RiskSummary
    items: RiskItem[]
  }
  suggested: SuggestedQuestion[]
}

export interface DataFile {
  lexforge: LexForgeData
}
