/**
 * Company-wide copy for NorthCorp Labs. Edit here and every page updates.
 */
import { products } from './products'

export const company = {
  name: 'NorthCorp Labs',
  legal: 'NorthCorp Labs',
  domain: 'ncorplabs.com',
  email: 'hello@ncorplabs.com',
  founded: '2026',
  hq: 'Islamabad, Pakistan',
  /** Headline used across the site and in meta tags. */
  tagline: 'Precision software. Efficient compute.',
  positioning: 'We build AI software and inference systems that do more work per GPU-hour.',
  /**
   * Number of real, paying customers worldwide.
   * Leave null to show the countries served instead of a count.
   */
  realCustomers: null as number | null,
  /** Optional hero footage. Drop a file in public/media and set the path, e.g. '/media/hero.mp4'. */
  heroVideo: null as string | null,
  /** Google Analytics 4 measurement ID for the NorthCorp Labs property. Set to null to disable. */
  analyticsId: 'G-6MZDHLPJKJ' as string | null,
  /** Analytics only loads on these hosts, so local development stays out of the reports. */
  analyticsHosts: ['ncorplabs.com', 'www.ncorplabs.com'],
}

export interface Region {
  name: string
  role: string
  detail: string
}

/** Where we operate and deliver from. */
export const regions: Region[] = [
  { name: 'Pakistan', role: 'Headquarters', detail: 'Islamabad. Engineering and research.' },
  { name: 'United States', role: 'Delivery', detail: 'Products and inference infrastructure.' },
  { name: 'Japan', role: 'Delivery', detail: 'Computer vision and documents.' },
  { name: 'Malaysia', role: 'Delivery', detail: 'Automation and applied ML.' },
]

export const customerLine = () =>
  company.realCustomers
    ? `${company.realCustomers}+ real customers globally`
    : 'Real customers worldwide'

/** Headline figures. Every number is traceable to a case study or the delivery record. */
export const headlineStats = [
  { value: String(products.length), label: 'Systems shipped' },
  { value: String(regions.length), label: 'Countries served' },
  { value: '1,000+', label: 'Concurrent requests served' },
  { value: '5+', sup: 'yrs', label: 'In production AI' },
]

export interface Achievement {
  value: string
  title: string
  body: string
  source?: string // product slug
}

export const achievements: Achievement[] = [
  {
    value: '0.996',
    title: 'RAGAS faithfulness',
    body: 'LexForge, multi-hop questions over a Fortune-50 10-K. Beats a tuned RAG baseline on every metric.',
    source: 'lexforge',
  },
  {
    value: '−42%',
    title: 'Time to first token',
    body: 'Dynamo Bench. KV-cache-aware routing on reuse-heavy LLM traffic. +46 pp prefix-cache hits, p < 0.01.',
    source: 'dynamo-bench',
  },
  {
    value: '−33%',
    title: 'Inference latency',
    body: 'AI Autopsy. A production vision model from 7.5 ms to 5.0 ms by graph rewrites. Outputs unchanged.',
    source: 'ai-autopsy',
  },
  {
    value: '6.3×',
    title: 'Less GPU time',
    body: 'Triton Inference Lab. Six PyTorch kernels fused into one Triton RMSNorm. 1.96× lower latency.',
    source: 'triton-inference-lab',
  },
  {
    value: '1,000+',
    title: 'Concurrent requests',
    body: 'Deep-learning services in production behind authenticated, rate-limited APIs.',
  },
  {
    value: '−50%',
    title: 'GPU memory',
    body: 'Character Animation Engine. Model offloading and two-GPU parallelism.',
    source: 'character-animation',
  },
  {
    value: 'Live',
    title: 'In production',
    body: 'LexForge API on AWS ECS with Bedrock-hosted models and continuous deployment.',
    source: 'lexforge',
  },
]

export interface Milestone {
  date: string
  title: string
  body: string
}

export const milestones: Milestone[] = [
  { date: '2020', title: 'First offshore engagements', body: 'Production AI for clients in the United States, Japan and Malaysia.' },
  { date: '2020 – 2025', title: 'Seven client systems delivered', body: 'Documents, vision, generative media and automation.' },
  { date: '2026', title: 'NorthCorp Labs incorporated', body: 'Incorporated in Islamabad.' },
  { date: 'May 2026', title: 'LexForge goes live', body: 'Risk intelligence for filings and contracts.' },
  { date: 'Sep 2026', title: 'AI Autopsy released', body: 'In-browser ONNX profiling and graph optimisation.' },
  { date: 'Nov 2026', title: 'Dynamo Bench published', body: 'KV-cache-aware routing for distributed LLM inference.' },
  { date: 'Nov 2026', title: 'Triton Inference Lab launched', body: 'Runtime GPU kernel selection for LLM decoding.' },
]

export interface Capability {
  title: string
  body: string
  icon: string
}

export const capabilities: Capability[] = [
  {
    title: 'AI products',
    body: 'Our own products, from inference layer to interface.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="7" width="30" height="22"/><path d="M3 13h30M8 10h1M11 10h1"/></svg>`,
  },
  {
    title: 'Inference infrastructure',
    body: 'LLM and vision serving. Routing, batching, caching, quantisation.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="6" width="24" height="24"/><rect x="12" y="12" width="12" height="12"/><path d="M6 18h24M18 6v24"/></svg>`,
  },
  {
    title: 'Agentic systems',
    body: 'Retrieval and tool use with deterministic, traceable orchestration.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M18 3 33 12v12L18 33 3 24V12Z"/><path d="M18 3v30M3 12l30 12M3 24l30-12"/></svg>`,
  },
  {
    title: 'Document & vision intelligence',
    body: 'Filings, invoices, drawings and images to structured data.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 3h14l6 6v24H8Z"/><path d="M22 3v6h6M12 16h12M12 21h12M12 26h8"/></svg>`,
  },
  {
    title: 'Performance engineering',
    body: 'Profiling, kernel fusion, graph rewrites. CUDA, Apple Silicon, WebGPU.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 28A14 14 0 0 1 32 28"/><path d="M18 28 25 15"/><circle cx="18" cy="28" r="2"/></svg>`,
  },
  {
    title: 'Engineering teams',
    body: 'Dedicated teams from Islamabad, in your time zone.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="18" cy="18" r="14"/><path d="M4 18h28M18 4c-5 4-5 24 0 28M18 4c5 4 5 24 0 28"/></svg>`,
  },
]

export const operatingModel = [
  { step: '01', title: 'Brief', body: 'Written scope, risks and a fixed first milestone.' },
  { step: '02', title: 'Build', body: 'Weekly demos. Evaluation, tracing and cost controls from day one.' },
  { step: '03', title: 'Run', body: 'Your cloud or ours. Monitored and supported.' },
]

export const tickerTerms = [
  'LLM inference', 'Agentic retrieval', 'Document intelligence', 'Computer vision',
  'Model optimisation', 'GPU orchestration', 'Evaluation & tracing', 'Web-native AI',
]

/** The pipeline shown on the home page. Every figure comes from one of our case studies. */
export const pipeline = [
  {
    k: 'Ingest', title: 'Documents become structure.',
    body: 'Filings are parsed into metadata, contents and a heading tree. Retrieval merges dense vectors and BM25, then re-ranks with a cross-encoder.',
    stat: '0.87', unit: 'context precision', note: 'LexForge · Fortune-50 10-K · n = 50',
    tags: ['Heading-aware chunks', 'Hybrid retrieval', 'Cross-encoder'], ref: 'lexforge',
  },
  {
    k: 'Reason', title: 'Models suggest. Code decides.',
    body: 'A state machine plans the path through the document. Every model step is validated in code, and every answer cites its section and page.',
    stat: '0.996', unit: 'faithfulness', note: 'LexForge · hard multi-hop set · n = 19',
    tags: ['LangGraph', 'Cited answers', 'RAGAS'], ref: 'lexforge',
  },
  {
    k: 'Serve', title: 'Route to the warm cache.',
    body: 'Requests that share a prefix go to the GPU worker already holding its KV cache, so the prompt is not computed twice.',
    stat: '−42%', unit: 'time to first token', note: 'Dynamo Bench · +46 pp cache hits · p < 0.01',
    tags: ['NVIDIA Dynamo', 'vLLM', 'KV-aware routing'], ref: 'dynamo-bench',
  },
  {
    k: 'Profile', title: 'Find the slow layer.',
    body: 'Models are profiled op by op on the target hardware, then the graph is rewritten. Outputs stay identical.',
    stat: '−33%', unit: 'inference latency', note: 'AI Autopsy · 7.5 → 5.0 ms · +50% throughput',
    tags: ['ONNX Runtime', 'WebGPU', 'Graph rewrites'], ref: 'ai-autopsy',
  },
  {
    k: 'Fuse', title: 'Fewer kernels. Less memory traffic.',
    body: 'Chains of small GPU kernels are fused into one Triton kernel and verified against strong baselines before any speed claim.',
    stat: '6.3×', unit: 'less GPU time', note: 'Triton Inference Lab · 6 kernels → 1 · 11.10 → 1.76 µs',
    tags: ['Triton', 'CUDA', 'Nsight Compute'], ref: 'triton-inference-lab',
  },
]
