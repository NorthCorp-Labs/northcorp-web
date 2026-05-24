export interface Project {
  id: string
  num: string
  title: string
  desc: string
  thumb: string
  meta: string
  /** Internal route. If absent, the row renders without a link. */
  href?: string
}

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

export interface BrandConfig {
  name: string         // first word, bold (e.g. "NorthCorp")
  suffix: string       // second word, lighter (e.g. " Labs")
  logo: string         // path to mark image (e.g. "/assets/northcorp-mark.png")
  shortName: string    // for things like the foot-mark watermark ("NORTHCORP")
}

/** A piece of the headline. `style` controls how it renders. */
export interface HeadlinePart {
  text: string
  style?: 'em' | 'accent'
}
export interface HeadlineLine {
  parts: HeadlinePart[]
}

export interface MetaRow {
  label: string
  value: string
  /** If set, value is replaced at runtime with this many <items>. */
  fromCount?: 'projects'
}

export interface StatBlock {
  value: string
  sup?: string
  label: string
}

export interface LandingData {
  eyebrow: string
  headline: HeadlineLine[]
  heroSub: string
  heroMeta: MetaRow[]
  ctaPrimary: { label: string; href: string }
  ctaGhost: { label: string; href: string }
  tickerTerms: string[]
  stats: StatBlock[]
  workSectionTag: string
  workSectionTitle: string  // can include {n} which is replaced by projects.length
}

export interface DataFile {
  brand: BrandConfig
  landing: LandingData
  projects: Project[]
  lexforge: LexForgeData
}
