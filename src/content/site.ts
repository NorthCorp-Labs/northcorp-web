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
  positioning: 'An internet company building AI products for the web.',
  /**
   * Number of real, paying customers worldwide.
   * Leave null to show the countries served instead of a count.
   */
  realCustomers: null as number | null,
}

export interface Region {
  name: string
  role: string
  detail: string
}

/** Where we operate and deliver from. */
export const regions: Region[] = [
  { name: 'Pakistan', role: 'Headquarters & engineering', detail: 'Islamabad. Product, research and delivery teams.' },
  { name: 'United States', role: 'Offshore delivery', detail: 'Product builds and AI infrastructure for US clients.' },
  { name: 'Japan', role: 'Offshore delivery', detail: 'Computer vision and document intelligence engagements.' },
  { name: 'Malaysia', role: 'Offshore delivery', detail: 'Automation and applied ML engagements.' },
]

export const customerLine = () =>
  company.realCustomers
    ? `${company.realCustomers}+ real customers globally`
    : `Real customers across ${regions.length} countries`

/** Headline figures. Every number is traceable to a case study or the delivery record. */
export const headlineStats = [
  { value: String(products.length), label: 'Products & systems shipped' },
  { value: String(regions.length), label: 'Countries with real customers' },
  { value: '1,000+', label: 'Concurrent inference requests served' },
  { value: '5+', sup: 'yrs', label: 'Production AI delivery' },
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
    title: 'Faithfulness on hard legal-financial questions',
    body: 'LexForge scored 0.996 RAGAS faithfulness on multi-hop questions over a Fortune-50 10-K, beating a tuned naive-RAG baseline on every metric.',
    source: 'lexforge',
  },
  {
    value: '−42%',
    title: 'Time to first token through cache-aware routing',
    body: 'Our Dynamo Bench study measured a 42% TTFT reduction and +46 pp prefix-cache hit rate, significant at p < 0.01, on reuse-heavy LLM traffic.',
    source: 'dynamo-bench',
  },
  {
    value: '−33%',
    title: 'Inference latency removed by graph rewrites',
    body: 'AI Autopsy took a production vision model from 7.5 ms to 5.0 ms per inference with outputs unchanged. Throughput rose by 50%.',
    source: 'ai-autopsy',
  },
  {
    value: '6.3×',
    title: 'Faster GPU kernels with Triton fusion',
    body: 'Our fused Triton RMSNorm replaced six PyTorch kernels with one: 6.3× less GPU time and 1.96× lower end-to-end latency.',
    source: 'triton-inference-lab',
  },
  {
    value: '1,000+',
    title: 'Concurrent inference requests in production',
    body: 'Deep-learning services we deployed handle more than a thousand concurrent requests behind secure, rate-limited APIs.',
  },
  {
    value: '−50%',
    title: 'GPU memory in generative video',
    body: 'Model offloading and multi-GPU parallelism halved memory use for the Character Animation Engine in production rendering.',
    source: 'character-animation',
  },
  {
    value: 'Live',
    title: 'Production on AWS',
    body: 'LexForge runs on AWS ECS with continuous deployment, health-checked load balancing and Bedrock-hosted models.',
    source: 'lexforge',
  },
]

export const credentials = [
  { title: 'AWS Cloud Practitioner (Cloud Quest)', issuer: 'Amazon Web Services' },
  { title: 'Enterprise Design Thinking Practitioner', issuer: 'IBM' },
]

export interface Milestone {
  date: string
  title: string
  body: string
}

export const milestones: Milestone[] = [
  { date: '2020', title: 'First offshore engagements', body: 'The founding team starts delivering production AI for clients in the United States, Japan and Malaysia.' },
  { date: '2020 – 2025', title: 'Seven client systems delivered', body: 'Document intelligence, computer vision, generative media and agentic automation, all deployed and in use.' },
  { date: '2026', title: 'NorthCorp Labs incorporated', body: 'Incorporated in Islamabad as an internet company, with products and offshore delivery under one roof.' },
  { date: 'May 2026', title: 'LexForge goes live', body: 'Our legal and financial risk intelligence product launches on AWS with gated access for teams.' },
  { date: 'Sep 2026', title: 'AI Autopsy released', body: 'In-browser ONNX profiling and graph optimisation, now part of every model engagement.' },
  { date: 'Nov 2026', title: 'Dynamo Bench published', body: 'Controlled study of KV-cache-aware routing for distributed LLM inference.' },
  { date: 'Nov 2026', title: 'Triton Inference Lab launched', body: 'Research programme on runtime-context-aware GPU kernel selection for LLM decoding.' },
]

export interface Capability {
  title: string
  body: string
  icon: string
}

export const capabilities: Capability[] = [
  {
    title: 'AI products for the web',
    body: 'We design, build and run our own web-native AI products, from the inference layer to the interface people use.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="7" width="30" height="22"/><path d="M3 13h30M8 10h1M11 10h1"/></svg>`,
  },
  {
    title: 'Inference infrastructure',
    body: 'High-throughput, low-latency LLM and vision serving: routing, batching, caching and quantisation on GPUs and in the cloud.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="6" y="6" width="24" height="24"/><rect x="12" y="12" width="12" height="12"/><path d="M6 18h24M18 6v24"/></svg>`,
  },
  {
    title: 'Agentic systems',
    body: 'Retrieval, planning and tool use with deterministic orchestration, so agents can be audited, traced and trusted in production.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M18 3 33 12v12L18 33 3 24V12Z"/><path d="M18 3v30M3 12l30 12M3 24l30-12"/></svg>`,
  },
  {
    title: 'Document & vision intelligence',
    body: 'Extraction from filings, invoices, drawings and images, delivered as structured data your systems can use.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M8 3h14l6 6v24H8Z"/><path d="M22 3v6h6M12 16h12M12 21h12M12 26h8"/></svg>`,
  },
  {
    title: 'Model performance engineering',
    body: 'Profiling, graph rewrites, quantisation and export for CUDA, Apple Silicon and WebGPU. Measured, not guessed.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 28A14 14 0 0 1 32 28"/><path d="M18 28 25 15"/><circle cx="18" cy="28" r="2"/></svg>`,
  },
  {
    title: 'Offshore product teams',
    body: 'Dedicated engineering pods from Islamabad, working in your time zone with weekly demos and written briefs.',
    icon: `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="18" cy="18" r="14"/><path d="M4 18h28M18 4c-5 4-5 24 0 28M18 4c5 4 5 24 0 28"/></svg>`,
  },
]

export const operatingModel = [
  { step: '01', title: 'Brief', body: 'A 30-minute call, then a written technical brief with scope, risks and a fixed first milestone.' },
  { step: '02', title: 'Build', body: 'Weekly demos on staging. Every system ships with evaluation, tracing and cost controls from day one.' },
  { step: '03', title: 'Run', body: 'We deploy to your cloud or ours and stay on for support, monitoring and iteration.' },
]

export const tickerTerms = [
  'LLM inference', 'Agentic retrieval', 'Document intelligence', 'Computer vision',
  'Model optimisation', 'GPU orchestration', 'Evaluation & tracing', 'Web-native AI',
]
