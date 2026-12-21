/**
 * All page wording for ncorplabs.com lives here.
 * Company facts and figures are in ./site.ts, products and case studies in ./products.ts.
 * Edit text here; no page needs to change.
 */
import { company } from './site'

export interface Link { label: string; to: string }

// ───────── global ─────────
export const nav = {
  homeLabel: `${company.name} home`,
  menuLabel: 'Menu',
  links: [
    { label: 'Products', to: '/products' },
    { label: 'Results', to: '/achievements' },
    { label: 'Company', to: '/company' },
    { label: 'Careers', to: '/careers' },
  ] as Link[],
  cta: { label: 'Contact', to: '/contact' } as Link,
}

export const footer = {
  columns: [
    {
      heading: 'Company',
      links: [
        { label: 'About', to: '/company' },
        { label: 'Results', to: '/achievements' },
        { label: 'Careers', to: '/careers' },
        { label: 'Contact', to: '/contact' },
      ] as Link[],
    },
  ],
}

export const cta = {
  title: 'Build with NorthCorp.',
  sub: 'Tell us the workload. We reply within two business days.',
  primary: { label: 'Start a conversation', to: '/contact' } as Link,
}

export const crumbsRoot = company.name

/** Browser tab titles, keyed by route. */
export const titles = {
  home: `${company.name}: ${company.tagline}`,
  products: 'Products',
  workspace: 'LexForge workspace',
  results: 'Results',
  company: 'Company',
  careers: 'Careers',
  contact: 'Contact',
  notFound: 'Not found',
}

// ───────── home ─────────
export const home = {
  hero: {
    eyebrow: `${company.name} · Islamabad`,
    title: ['Precision software.', 'Efficient compute.'],
    primary: { label: 'View products', to: '/products' } as Link,
    secondary: { label: 'Contact', to: '/contact' } as Link,
  },
  statement: {
    eyebrow: 'Approach',
    text: 'We write software that does more with every GPU cycle, token and millisecond. Then we measure it.',
    accent: ['GPU', 'token', 'millisecond', 'measure'],
  },
  products: { eyebrow: 'Products', title: 'Built and run by NorthCorp.', allLabel: 'All', moreCount: 6 },
  pipeline: {
    eyebrow: 'Pipeline',
    title: 'Every stage, measured.',
    sub: 'Five stages of a production AI system. Each with a result from our own work.',
  },
  results: { eyebrow: 'Results', title: 'Measured on real workloads.', link: 'All results', count: 4 },
  operations: {
    eyebrow: 'Operations',
    title: 'Engineered in Islamabad.',
    sub: 'Serving customers worldwide.',
  },
}

// ───────── products ─────────
export const productsPage = {
  crumb: 'Products',
  title: 'Products and systems.',
  lede: 'Our own products, research, and systems built for clients. Each page lists stage, current work and results.',
  filters: [
    { key: 'All', label: 'All' },
    { key: 'Product', label: 'Products' },
    { key: 'Research', label: 'Research' },
    { key: 'Client solution', label: 'Client solutions' },
  ] as const,
  ctaTitle: 'Have a workload like these?',
}

export const caseStudy = {
  crumb: 'Products',
  workspace: 'Open workspace',
  requestAccess: 'Request access',
  facts: { domain: 'Domain', platform: 'Platform', stage: 'Stage', customers: 'Customers', customersSuffix: 'real customers', since: 'In use since' },
  sections: { overview: 'Overview', status: 'Status', problem: 'Problem', build: 'Build', outcome: 'Outcome', stack: 'Stack' },
  status: { stage: 'Stage', work: 'Current work', usage: 'In use' },
  prev: '← Previous',
  next: 'Next →',
  moreLabel: 'More',
}

// ───────── results ─────────
export const resultsPage = {
  crumb: 'Results',
  title: 'Results.',
  lede: 'Each figure comes from a benchmark or a production system and links to its case study.',
  noSource: 'Delivery record',
  timeline: 'Timeline',
}

// ───────── company ─────────
export const companyPage = {
  crumb: 'Company',
  lede: `${company.name} is a software company in Islamabad. We build AI products and inference systems, and engineer them for clients worldwide.`,
  facts: { founded: 'Founded', hq: 'Headquarters', shipped: 'Systems shipped', customers: 'Customers', email: 'Email' },
  about: {
    eyebrow: 'About',
    title: `About ${company.name}`,
    intro: [
      `${company.name} is a software company that builds AI systems designed to do more work per GPU-hour.`,
      'Our work sits where models meet hardware. We decide how inference is routed across GPUs, how memory and caches are used, and how the kernels underneath are written. Every layer is measured on real workloads before and after we touch it.',
    ],
    whatWeDo: {
      heading: 'What we do',
      items: [
        { t: 'Products', b: 'We build and run our own AI software on the web, from the inference layer to the interface.' },
        { t: 'Research', b: 'We study distributed LLM serving, cache-aware routing and GPU kernel design, and the findings go straight into what we ship.' },
        { t: 'Client systems', b: 'We engineer production AI for customers worldwide, deployed to their cloud or ours.' },
      ],
    },
    results: {
      heading: 'Results',
      items: [
        { v: '−42%', b: 'time to first token through KV-cache-aware routing' },
        { v: '6.3×', b: 'less GPU time by fusing six kernels into one' },
        { v: '−33%', b: 'inference latency through model graph rewrites, with outputs unchanged' },
        { v: '0.996', b: 'faithfulness on multi-hop reasoning benchmarks' },
      ],
    },
    closing: `Founded in ${company.founded} and headquartered in Islamabad, ${company.name} serves customers worldwide.`,
  },
  capabilities: { eyebrow: 'Capabilities', title: 'What we build.' },
  principles: {
    eyebrow: 'Principles',
    title: 'How we work.',
    lead: 'We measure before we optimise, and we make no claim without a benchmark behind it. Models suggest and deterministic code decides, so every system can be traced and audited. Efficiency is the default: fewer kernels, fewer tokens, fewer round trips.',
    items: [
      { t: 'Measure first', b: 'Every claim has a benchmark behind it.' },
      { t: 'Code decides', b: 'Models suggest. Deterministic code validates and acts.' },
      { t: 'Efficient by default', b: 'Fewer kernels, fewer tokens, fewer round trips.' },
      { t: 'Private by design', b: 'Self-hosted and on-device inference for sensitive data.' },
    ],
  },
  engagement: { eyebrow: 'Engagement', title: 'Three steps.' },
  locations: { eyebrow: 'Locations', title: 'Where we operate.' },
  leadership: {
    eyebrow: 'Leadership',
    title: 'Leadership.',
    people: [{ role: 'Founder & CEO', name: 'Ahsen Nazir' }],
  },
}

// ───────── contact ─────────
export const contactPage = {
  crumb: 'Contact',
  title: 'Contact.',
  lede: 'Describe the workload and the constraint: latency, cost, accuracy or scale. We reply within two business days.',
  topics: ['A new AI system', 'Inference performance', 'Engineering team', 'Something else'],
  fallbackTopic: 'Something else',
  regarding: (t: string) => `Regarding ${t}: `,
  fields: { name: 'Name', org: 'Company', email: 'Work email', topic: 'Topic', details: 'Details' },
  placeholder: 'Workload, timeline, current setup',
  submit: 'Send',
  sending: 'Sending…',
  sent: { title: 'Message received.', body: 'We reply within two business days.', again: 'Send another' },
  error: (email: string) => `Something went wrong. Please try again or email ${email}.`,
  side: [
    { label: 'Email', value: 'email' },
    { label: 'Headquarters', value: 'hq' },
    { label: 'Delivery', text: 'Worldwide' },
    { label: 'Response', text: 'Two business days' },
  ] as { label: string; value?: 'email' | 'hq'; text?: string }[],
}

// ───────── careers ─────────
export const careersPage = {
  crumb: 'Careers',
  title: 'Careers.',
  lede: 'We hire people who measure before they optimise. GPU computing sits at the centre of our work.',
  /** Applications go to this address. */
  email: company.email,
  departments: [
    {
      name: 'Engineering',
      areas: ['Inference Optimization', 'GPU Computing (CUDA / Triton)', 'Algorithms', 'Systems & Hardware', 'Front-end'],
    },
    { name: 'Marketing', areas: ['Technical Content', 'Developer Relations', 'Growth'] },
    { name: 'IT', areas: ['GPU Infrastructure', 'Cloud & DevOps', 'Security'] },
    { name: 'Other', areas: [] as string[] },
  ],
  /** Openings and their application fields are read from this file at runtime (public/jobs.json). */
  source: '/jobs.json',
  fields: { department: 'Department', area: 'Focus' },
  openingsHeading: 'Openings',
  loading: 'Loading openings…',
  loadError: 'Openings could not be loaded. Email us instead.',
  noOpenings: 'Sorry, there are no openings at the moment.',
  noOpeningsHint: (email: string) => `You can still send your work to ${email}.`,
  applyFor: (title: string) => `Apply: ${title}`,
  cv: { label: 'CV', hint: 'PDF, up to 8 MB' },
  maxCvMb: 8,
  submit: 'Apply',
  sending: 'Sending…',
  sent: { title: 'Application received.', body: 'We review every application and reply if there is a fit.' },
  error: (email: string) => `Something went wrong. Please try again or email ${email}.`,
  side: [
    { label: 'Location', text: 'Islamabad · Remote' },
    { label: 'Process', text: 'Application, technical call, work sample, offer' },
    { label: 'Hardware', text: 'Real GPUs from day one' },
  ],
}

// ───────── 404 ─────────
export const notFoundPage = {
  crumb: '404',
  title: 'Page not found.',
  lede: 'The link may be out of date.',
  primary: { label: 'Home', to: '/' } as Link,
  secondary: { label: 'Products', to: '/products' } as Link,
}
