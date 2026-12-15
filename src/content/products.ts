/**
 * Every product and engagement shown on the site lives here.
 *
 * To update a case study, edit its entry. Two fields are deliberately left
 * empty until real numbers are confirmed:
 *   - status.customers: number of real customers using it (null = hidden)
 *   - status.since:     month/year it went into use (null = hidden)
 * Nothing on the site invents a number when these are null.
 */

export type Stage = 'Live' | 'In production' | 'Delivered' | 'Research' | 'Prototype'
export type Kind = 'Product' | 'Research' | 'Client solution'

export interface Metric {
  value: string
  label: string
  note?: string
}

export interface Shot {
  src: string
  caption: string
  /** Render on a light frame (charts with a white background). */
  light?: boolean
}

export interface ProductStatus {
  stage: Stage
  /** What is being worked on right now. */
  development: string
  /** Who uses it today and how. */
  usage: string
  customers: number | null
  since: string | null
}

export interface Product {
  slug: string
  code: string
  name: string
  kind: Kind
  domain: string
  tagline: string
  summary: string
  cover: { src: string; alt: string }
  platform: string
  status: ProductStatus
  challenge: string
  approach: string[]
  outcome: string
  highlights: string[]
  metrics: Metric[]
  stack: string[]
  gallery: Shot[]
  featured?: boolean
  /** Internal route to a hands-on workspace, if one exists. */
  workspace?: string
}

const img = (f: string) => `/images/work/${f}`

export const products: Product[] = [
  {
    slug: 'lexforge',
    code: 'NC-01',
    name: 'LexForge',
    kind: 'Product',
    domain: 'Legal & financial intelligence',
    tagline: 'Risk intelligence for SEC filings, 10-Ks and contracts.',
    summary:
      'An AI analyst that reads long regulatory filings, answers questions with page-level citations, and scores business, revenue and legal risk.',
    cover: { src: img('lexforge-workspace.webp'), alt: 'LexForge workspace with filing, conversation and risk analysis panes' },
    platform: 'Web app · REST & streaming API',
    status: {
      stage: 'Live',
      development:
        'v1.0 runs on AWS. Current work: multi-document comparison across filings, more risk experts (financial and operational), and persistent memory across sessions.',
      usage:
        'Available on the web to approved teams. Access is granted per organisation with a time-limited key.',
      customers: null,
      since: null,
    },
    challenge:
      'Analysts spend hours reading 10-Ks, annual reports and contracts to find a few material risks. General chatbots skim, lose the structure of the document, and cite nothing, which a compliance or investment team cannot rely on.',
    approach: [
      'Structural ingest: each filing is parsed into metadata, a table of contents and a heading tree, so retrieval works section by section instead of by blind top-K.',
      'Hybrid retrieval: dense vectors and BM25 are merged and re-ranked by a cross-encoder. Chunks are heading-aware and cut on sentence boundaries.',
      'Deterministic orchestration: a LangGraph state machine plans the path through the outline. Python validates every LLM suggestion, and the walk stops as soon as the evidence is sufficient.',
      'Multi-expert risk analysis: business-model, revenue-quality and legal & regulatory experts each probe the filing, score risk from 0 to 10, and write a cited verdict.',
      'Layered prompt-injection defence at ingest and query time, with end-to-end tracing in Langfuse.',
    ],
    outcome:
      'On a 50-question benchmark over a Fortune-50 10-K, LexForge beats a tuned naive-RAG baseline on every RAGAS metric. On the hardest multi-hop questions it reaches 0.996 faithfulness. Answers stream token by token with clickable citations into the source.',
    highlights: [
      'Answers cite the exact section and page of the filing',
      'Composite risk score with per-parameter evidence',
      'Streaming answers with live progress',
      'Model-agnostic: AWS Bedrock, Anthropic, Gemini or OpenRouter',
    ],
    metrics: [
      { value: '0.94', label: 'Faithfulness', note: 'RAGAS, n = 50' },
      { value: '0.996', label: 'Faithfulness on hard set', note: 'Multi-hop questions, n = 19' },
      { value: '0.93', label: 'Answer relevancy', note: 'RAGAS, n = 50' },
      { value: '0.87', label: 'Context precision', note: '+0.02 vs naive RAG' },
    ],
    stack: ['AWS Bedrock', 'AWS ECS', 'FastAPI', 'LangGraph', 'LangChain', 'Qdrant', 'BM25 + cross-encoder', 'Langfuse', 'Supabase', 'Vue 3'],
    gallery: [{ src: img('lexforge-workspace.webp'), caption: 'Workspace: source filing, cited conversation and multi-expert risk analysis side by side.' }],
    featured: true,
    workspace: '/products/lexforge/workspace',
  },
  {
    slug: 'ai-autopsy',
    code: 'NC-02',
    name: 'AI Autopsy',
    kind: 'Product',
    domain: 'Model performance engineering',
    tagline: 'Find the slow layer and fix it in the browser.',
    summary:
      'A browser workbench for ONNX models. It profiles execution on WebGPU, shows the graph and operator timings, and checks graph rewrites before export.',
    cover: { src: img('ai-autopsy-flow.webp'), alt: 'AI Autopsy flow: model input, graph editor, WebGPU benchmark, compare and export' },
    platform: 'Web app · runs fully in the browser',
    status: {
      stage: 'Live',
      development:
        'Latest release is live. Current work: more automatic rewrite rules and side-by-side reports for the CUDA and Apple Silicon deployment paths.',
      usage:
        'Used by our own team on every model optimisation engagement before deployment. Models never leave the user\'s machine.',
      customers: null,
      since: null,
    },
    challenge:
      'Teams ship models without knowing which operators dominate latency, and graph optimisations are applied blind. Profiling usually means native toolchains, a GPU box, and a lot of guesswork about whether a rewrite changed the output.',
    approach: [
      'Loads any ONNX model in the browser and links the static graph to runtime profiling from ONNX Runtime Web.',
      'Shows operator timings, tensor shapes, feature maps, fused ops and hot kernels for each layer.',
      'Stages deterministic rewrites, such as folding conv-bias adds or removing inference-time dropout, then runs the baseline and rewritten graphs and compares their outputs.',
      'Keeps Apple Silicon and CUDA export constraints visible, so a browser win doesn\'t break production.',
    ],
    outcome:
      'In a typical session, a vision model goes from 7.5 ms to 5.0 ms per inference with outputs unchanged. That is a 33% latency cut and 50% more throughput, with P95 dropping from 10.6 ms to 6.6 ms.',
    highlights: [
      'Zero install: runs fully in the browser on WebGPU',
      'Static FLOPs estimate alongside measured runtime',
      'Checks rewrites against baseline outputs',
      'One-click ONNX export of the optimised graph',
    ],
    metrics: [
      { value: '−33%', label: 'Inference latency', note: '7.5 → 5.0 ms' },
      { value: '+50%', label: 'Throughput', note: '133 → 200 infer/s' },
      { value: '−38%', label: 'P95 latency', note: '10.6 → 6.6 ms' },
    ],
    stack: ['React', 'TypeScript', 'Vite', 'ONNX Runtime Web', 'WebGPU', 'protobuf', 'Apple Silicon', 'CUDA'],
    gallery: [
      { src: img('ai-autopsy-console.webp'), caption: 'Inspection console: execution graph, parameter count, estimated compute and measured runtime.' },
      { src: img('ai-autopsy-workbench.webp'), caption: 'ONNX Workbench: staged rewrites and the measured result before export.' },
    ],
    featured: true,
  },
  {
    slug: 'dynamo-bench',
    code: 'NC-03',
    name: 'Dynamo Bench',
    kind: 'Research',
    domain: 'Distributed LLM inference',
    tagline: 'Measuring when cache-aware routing pays off.',
    summary:
      'A controlled study of KV-cache-aware routing against round-robin in NVIDIA Dynamo. It measures prefix reuse, time-to-first-token and end-to-end latency across vLLM workers.',
    cover: { src: img('dynamo-bench-topology.webp'), alt: 'Benchmark topology: load generator, Dynamo router and four vLLM workers with KV caches' },
    platform: 'Benchmark suite & results dashboard',
    status: {
      stage: 'Research',
      development:
        'Study complete and published. Next: repeat the runs on multi-GPU nodes and larger models to measure the effect at production scale.',
      usage:
        'Findings feed directly into how we design LLM serving for clients: when to pay for cache-aware routing, and when round-robin is enough.',
      customers: null,
      since: null,
    },
    challenge:
      'Cache-aware routing is promoted as a free latency win for LLM serving, but there is little controlled evidence of when it helps, by how much, and when it doesn\'t. Infrastructure choices get made on vendor claims.',
    approach: [
      'Same model, same hardware, same prompts: only the routing mode changes between the two arms.',
      'Four vLLM workers behind NVIDIA Dynamo, with native gRPC integration and the vLLM Rust frontend.',
      'Four workloads: priming-and-reuse and random prompts, each sequential and concurrent, with 10 repeats per configuration.',
      'Welch\'s t-tests on per-repeat means, with Prometheus and Grafana for live observation.',
    ],
    outcome:
      'Cache-aware routing cut time-to-first-token by 42% and total latency by 23% on reuse-heavy traffic, all significant at p < 0.01. On random traffic the gain shrinks to single digits. That is the evidence we use to size serving stacks for clients.',
    highlights: [
      'Every routing decision recorded and checked against cache affinity',
      'Prefix-cache hit rate measured per request',
      'Reproducible launch scripts for every configuration',
    ],
    metrics: [
      { value: '−42%', label: 'Time to first token', note: 'Reuse workload, p < 0.01' },
      { value: '−23%', label: 'Total latency', note: 'Reuse workload, p < 0.01' },
      { value: '+46 pp', label: 'Prefix-cache hit rate', note: '0% → 46.1%' },
      { value: '100%', label: 'Routing accuracy', note: 'Cache-affinity decisions' },
    ],
    stack: ['NVIDIA Dynamo', 'vLLM', 'Rust frontend', 'gRPC', 'Python', 'Prometheus', 'Grafana', 'Azure'],
    gallery: [
      { src: img('dynamo-bench-topology.webp'), caption: 'Test topology: only the routing mode differs between the two arms.' },
      { src: img('dynamo-bench-ttft.webp'), caption: 'Time to first token by routing outcome across all four workloads (log scale).', light: true },
    ],
    featured: true,
  },
  {
    slug: 'triton-inference-lab',
    code: 'NC-04',
    name: 'Triton Inference Lab',
    kind: 'Research',
    domain: 'GPU kernel engineering',
    tagline: 'Picking the right GPU kernel for each decode batch at runtime.',
    summary:
      'A GPU kernel lab and research programme for transformer inference. It tests whether choosing kernels by runtime context, starting with ragged KV lengths in decode attention, beats static and shape-keyed selection.',
    cover: { src: img('triton-rmsnorm-benchmark.webp'), alt: 'RMSNorm benchmark: latency, GPU kernel time and bandwidth for PyTorch versus our Triton kernel' },
    platform: 'Kernel library & benchmark suite · NVIDIA GPUs',
    status: {
      stage: 'Research',
      development:
        'Active. The first kernel, a fused RMSNorm for LLM inference on low-end GPUs, is benchmarked and profiled. Next: small-M GEMM/GEMV for decoding, then RoPE, SwiGLU, attention and fusion, leading to the main study on context-aware selection for decode attention.',
      usage:
        'An internal research programme. Its kernels and findings will feed the serving stacks we build for LLM products and clients. One focused systems paper is planned.',
      customers: null,
      since: null,
    },
    challenge:
      'Inference engines usually choose a kernel from the tensor shape alone. During LLM decoding, two batches can have identical shapes but very different work, for example one long sequence among many short ones. Shape-keyed selection cannot see that difference, and nobody has measured what it costs end to end.',
    approach: [
      'Four-stage lab: load a model (e.g. Qwen3-4B), choose the operation to replace (e.g. nn.Linear), plug in a Triton kernel, then validate, benchmark and profile.',
      'Every kernel is measured against strong baselines (PyTorch, cuBLAS/cuBLASLt, FlashAttention, FlashInfer), never against weak ones.',
      'Controlled workloads: uniform, single-straggler, bimodal, long-tailed and trace-derived KV-length distributions, generated deterministically from a seed, at both fixed shape and fixed total work.',
      'Correctness is checked within justified per-operation tolerances before any speed claim. Profiling uses Nsight Systems, Nsight Compute, PTX inspection and roofline analysis.',
      'Results are reported at kernel level and end to end, kept separate, and negative results are published too.',
    ],
    outcome:
      'First result: our fused Triton RMSNorm replaces PyTorch\'s six kernels with one. It is 1.96× faster end to end and 6.3× faster on the GPU, reaching 300 GB/s effective bandwidth (FP32, input 64 × 1024, RTX 2000 Ada, median of 100 invocations). At this size PyTorch is dominated by launch overhead; fusion removes five launches and five round trips through memory.',
    highlights: [
      'Fused RMSNorm kernel benchmarked and profiled with Nsight Systems',
      'Six kernel modules: RMSNorm, GEMM/GEMV, RoPE, SwiGLU, attention, fusion',
      'Three hypotheses, tested at kernel and end-to-end level',
      'Reproducible: raw results, configurations and environment recorded',
      'Benchmarked against FlashAttention and FlashInfer',
    ],
    metrics: [
      { value: '1.96×', label: 'End-to-end speedup', note: 'RMSNorm, 49.7 → 25.3 µs' },
      { value: '6.3×', label: 'Faster on the GPU', note: '11.10 → 1.76 µs kernel time' },
      { value: '6 → 1', label: 'Kernel launches', note: 'Fused into a single kernel' },
      { value: '300 GB/s', label: 'Effective bandwidth', note: 'vs 47.6 GB/s for PyTorch' },
    ],
    stack: ['Triton', 'CUDA', 'PyTorch', 'cuBLAS / cuBLASLt', 'FlashAttention', 'FlashInfer', 'Nsight Systems', 'Nsight Compute'],
    gallery: [
      { src: img('triton-rmsnorm-invocations.webp'), caption: 'GPU execution time across 100 invocations: PyTorch native, PyTorch eager and our Triton kernel.', light: true },
      { src: img('triton-rmsnorm-profile.webp'), caption: 'Nsight Systems timeline of the measured workload with the fused rmsnorm_kernel.' },
    ],
  },
  {
    slug: 'avatarai-live',
    code: 'NC-05',
    name: 'AvatarAI Live',
    kind: 'Product',
    domain: 'Conversational AI',
    tagline: 'Talking AI characters that run on local hardware.',
    summary:
      'Real-time AI avatars, each with its own voice, personality and expertise. Speech recognition, the LLM, speech synthesis and lip-sync all run locally.',
    cover: { src: img('avatarai-cast.webp'), alt: 'Three AI avatar characters: a science teacher, a historian and a physician' },
    platform: 'Web interface · local or private-cloud inference',
    status: {
      stage: 'Prototype',
      development:
        'Working prototype with three characters. Current work: under 2 s to first response and deployment as white-label characters for education and healthcare front desks.',
      usage:
        'Demonstrated to prospective partners. Not yet in paid use.',
      customers: null,
      since: null,
    },
    challenge:
      'Avatar products usually depend on several paid cloud APIs, so latency and cost are high and sensitive conversations leave the building. Education and healthcare buyers need it to be private and responsive.',
    approach: [
      'Local speech recognition with Parakeet and a local LLM (LiquidAI LFM2, INT4 via Ollama).',
      'Local text-to-speech with CosyVoice, plus GAN-based lip-sync aligned to the generated audio.',
      'Streaming at every stage: the first chunk plays while the rest is generated in the background.',
      'Each character has a persona and a set of rules, for example a physician that follows medical guidance standards.',
    ],
    outcome:
      'First audio-visual response in about 3 to 5 seconds on a single consumer GPU or an Apple M4, without any data leaving the machine.',
    highlights: [
      'Distinct voice, persona and domain for each character',
      'Fully local pipeline: no per-minute API costs',
      'Runs on Apple Silicon (MLX) and NVIDIA GPUs',
    ],
    metrics: [
      { value: '~3–5 s', label: 'First response', note: 'Single RTX 4070 Ti / Apple M4' },
      { value: '0', label: 'Cloud calls at runtime', note: 'ASR, LLM, TTS and lip-sync on device' },
      { value: '3', label: 'Production characters', note: 'Teacher, historian, physician' },
    ],
    stack: ['Parakeet ASR', 'LiquidAI LFM2', 'Ollama', 'CosyVoice', 'GAN lip-sync', 'MLX', 'ElevenLabs', 'Google AI Studio'],
    gallery: [{ src: img('avatarai-cast.webp'), caption: 'The cast: Salma (science teacher), Emirati (historian) and Osama (physician).' }],
  },
  {
    slug: 'drawing-intelligence',
    code: 'NC-06',
    name: 'Drawing Intelligence',
    kind: 'Client solution',
    domain: 'Engineering & EPC',
    tagline: 'Engineering drawings to structured CAD/BIM data.',
    summary:
      'A production pipeline that finds tables, nozzles, notes and views in general-arrangement drawings, then extracts clean JSON and CSV for CAD/BIM systems.',
    cover: { src: img('drawing-detection.webp'), alt: 'General-arrangement drawing with detected nozzle callouts and views' },
    platform: 'Web upload & batch API',
    status: {
      stage: 'In production',
      development: 'Delivered and in production. Maintained under a support agreement; new drawing templates are added as needed.',
      usage: 'Used by an engineering client to digitise general-arrangement drawings for equipment packages.',
      customers: null,
      since: null,
    },
    challenge:
      'Engineering teams re-key nozzle schedules, design data and notes from scanned drawings by hand. That is slow and error-prone, and errors propagate into procurement and fabrication.',
    approach: [
      'YOLOv8 detects drawing regions: tables, nozzle callouts, notes and views.',
      'PaddleOCR and DONUT read text and tables from each region, choosing the method that suits the region type.',
      'Validation rules map the output to a fixed schema and export JSON or CSV for CAD/BIM import.',
    ],
    outcome:
      'Drawing data that took hours to transcribe is extracted in minutes, in a structured format the client\'s downstream systems import directly.',
    highlights: ['Works on scanned and vector drawings', 'Schema-validated output', 'Region-aware OCR strategy'],
    metrics: [
      { value: '4', label: 'Region classes', note: 'Tables, nozzles, notes, views' },
      { value: 'JSON / CSV', label: 'CAD/BIM-ready output' },
    ],
    stack: ['YOLOv8', 'PaddleOCR', 'DONUT', 'Python', 'FastAPI', 'Docker'],
    gallery: [],
  },
  {
    slug: 'invoice-to-bi',
    code: 'NC-07',
    name: 'Invoice-to-BI Agent',
    kind: 'Client solution',
    domain: 'Finance operations',
    tagline: 'Snap a receipt in Slack. It lands in your dashboard.',
    summary:
      'An agentic pipeline that reads photographed invoices and receipts with vision-language models, checks the result, and writes clean rows to Postgres for BI.',
    cover: { src: img('invoice-bi-workflow.webp'), alt: 'Agent workflow from Slack webhook through vision model to Postgres' },
    platform: 'Slack bot · web dashboard',
    status: {
      stage: 'In production',
      development: 'Live. Current work: support for more vendor layouts and multi-currency reconciliation.',
      usage: 'Used by a client\'s finance team, who post receipts in Slack and see the totals in their BI dashboards.',
      customers: null,
      since: null,
    },
    challenge:
      'Small finance teams receive receipts in every format, from crumpled thermal paper to PDFs. Typing them into a spreadsheet takes hours, and BI dashboards are always behind.',
    approach: [
      'n8n orchestrates the agent: a Slack webhook, an image-or-chat router, and Redis-backed conversational memory.',
      'Qwen2.5-VL reads the receipt. Gemma3 handles general chat and summaries.',
      'Line items are normalised across vendor layouts, validated, and inserted into Postgres with linked receipt IDs.',
    ],
    outcome:
      'A receipt goes from photo to dashboard in seconds. The bot confirms totals in the chat thread, and finance works from live data instead of a backlog.',
    highlights: ['Conversational: ask about past spend in Slack', 'Runs on private LLMs: no data sent to third parties', 'Audit trail per receipt'],
    metrics: [
      { value: 'Seconds', label: 'Receipt to dashboard' },
      { value: '100%', label: 'Self-hosted models', note: 'Qwen2.5-VL, Gemma3' },
    ],
    stack: ['n8n', 'Qwen2.5-VL', 'Gemma3', 'Ollama', 'Redis', 'Postgres', 'Slack API'],
    gallery: [{ src: img('invoice-bi-workflow.webp'), caption: 'Agent workflow: routing, vision extraction, memory and database writes.' }],
  },
  {
    slug: 'document-understanding',
    code: 'NC-08',
    name: 'OCR-Free Document Parsing',
    kind: 'Client solution',
    domain: 'Document intelligence',
    tagline: 'Key-value and table extraction without an OCR step.',
    summary:
      'End-to-end document understanding with LayoutLMv3 and DONUT. It extracts fields and tables directly from document images, with a review UI and structured export.',
    cover: { src: img('docparse-review.webp'), alt: 'Review interface showing an invoice image with extracted fields and line items' },
    platform: 'Web review app · API',
    status: {
      stage: 'Delivered',
      development: 'Delivered. New document types are added by fine-tuning on the client\'s samples.',
      usage: 'Used by a client\'s operations team to extract fields from invoices and forms, with human review in the loop.',
      customers: null,
      since: null,
    },
    challenge:
      'Classic OCR-then-parse pipelines fail on skewed photos and unusual layouts, and every new template needs new rules.',
    approach: [
      'LayoutLMv3 and DONUT models read layout and text together, with no separate OCR stage to fail.',
      'Dockerised multi-GPU workers for batch throughput.',
      'Streamlit review interface for human checking, exporting JSON and CSV.',
    ],
    outcome: 'Fields and line items are extracted reliably from photographed documents, and new layouts are added with a few labelled samples instead of new rules.',
    highlights: ['Handles skewed, photographed documents', 'Human-in-the-loop review', 'Multi-GPU batch workers'],
    metrics: [
      { value: 'Multi-GPU', label: 'Batch workers' },
      { value: 'JSON / CSV', label: 'Structured export' },
    ],
    stack: ['LayoutLMv3', 'DONUT', 'PyTorch', 'Docker', 'Streamlit'],
    gallery: [{ src: img('docparse-review.webp'), caption: 'Review interface: source image, extracted key-values, line items and totals.' }],
  },
  {
    slug: 'vision-at-scale',
    code: 'NC-09',
    name: 'Vision at Scale',
    kind: 'Client solution',
    domain: 'Computer vision',
    tagline: 'Small-object detection and segmentation, distributed.',
    summary:
      'Small-object-first detection and instance segmentation with tiled inference, served through a distributed queue with backpressure monitoring.',
    cover: { src: img('vision-segmentation.webp'), alt: 'Instance segmentation masks with confidence scores on footwear' },
    platform: 'REST API · queue workers',
    status: {
      stage: 'Delivered',
      development: 'Delivered with handover documentation. Available for re-training on new object classes.',
      usage: 'Used in a client\'s product-image pipeline to generate masks and boxes automatically.',
      customers: null,
      since: null,
    },
    challenge: 'Small objects in large images are missed by standard detectors, and synchronous inference falls over under bursty load.',
    approach: [
      'Detectron2 with SAHI tiling, so small objects are detected at full resolution.',
      'Celery and RabbitMQ distribute inference across workers, with queue-depth and backpressure monitoring.',
      'Masks and boxes are delivered automatically to downstream systems over a REST API.',
    ],
    outcome: 'Higher recall on small objects and stable throughput under burst traffic, with masks and boxes delivered automatically.',
    highlights: ['Tiled inference for small objects', 'Horizontally scalable workers', 'Queue health monitoring'],
    metrics: [
      { value: '95–98%', label: 'Detection confidence', note: 'On representative samples' },
      { value: 'Async', label: 'Queue-based serving' },
    ],
    stack: ['Detectron2', 'SAHI', 'Celery', 'RabbitMQ', 'FastAPI', 'Docker'],
    gallery: [{ src: img('vision-segmentation.webp'), caption: 'Instance segmentation output returned by the API.' }],
  },
  {
    slug: 'social-autopilot',
    code: 'NC-10',
    name: 'Social Autopilot',
    kind: 'Client solution',
    domain: 'Marketing automation',
    tagline: 'An agent that researches, writes and posts.',
    summary:
      'An agentic content planner and auto-poster on local LLMs. It researches topics, drafts captions, and publishes to Meta and X with scheduling, retries and audit logs.',
    cover: { src: img('social-autopost.webp'), alt: 'Social media automation workflow built on n8n and Ollama' },
    platform: 'Workflow automation · web dashboard',
    status: {
      stage: 'In production',
      development: 'Running in production. Current work: performance feedback so the agent learns which posts work.',
      usage: 'Used by a client to keep a consistent publishing schedule across their social channels.',
      customers: null,
      since: null,
    },
    challenge: 'Small teams can\'t keep up a consistent, researched posting schedule across platforms, and generic AI tools leak brand data to third parties.',
    approach: [
      'Local LLMs (Qwen2.5, Llama 3.1) orchestrated in n8n.',
      'Web research via SerpAPI feeds caption drafting with schema-checked outputs.',
      'Publishes to Meta and X through the Graph API, with scheduling, retries and full audit logs.',
    ],
    outcome: 'Publishing is consistent across channels with no manual drafting, and drafts are logged for review.',
    highlights: ['Research-grounded drafts', 'Retries and audit logs', 'Private, self-hosted models'],
    metrics: [
      { value: 'Multi-channel', label: 'Meta & X publishing' },
      { value: 'Self-hosted', label: 'Qwen2.5 · Llama 3.1' },
    ],
    stack: ['n8n', 'Ollama', 'Qwen2.5', 'Llama 3.1', 'SerpAPI', 'Meta Graph API', 'X API'],
    gallery: [{ src: img('social-autopost.webp'), caption: 'Content generation and publishing workflow.' }],
  },
  {
    slug: 'character-animation',
    code: 'NC-11',
    name: 'Character Animation Engine',
    kind: 'Client solution',
    domain: 'Generative video',
    tagline: 'One image and an audio clip become a talking character.',
    summary:
      'A pipeline that animates animal and stylised characters into talking-face video from a still image and audio, with alignment, lip-sync and temporal smoothing.',
    cover: { src: img('character-animation-workflow.webp'), alt: 'Animation workflow producing a talking dog character' },
    platform: 'Batch rendering API',
    status: {
      stage: 'Delivered',
      development: 'Delivered to the client\'s content team. Workflow optimised for production rendering.',
      usage: 'Used by a consumer-app client to produce animated character content.',
      customers: null,
      since: null,
    },
    challenge: 'Talking-face models are trained on humans and break on animal faces, and production rendering ran out of GPU memory.',
    approach: [
      'Stable Diffusion and LivePortrait orchestrated in ComfyUI.',
      'Face alignment (MediaPipe, InsightFace) tuned for non-human faces, with temporal smoothing for coherent motion.',
      'Model offloading and multi-GPU parallelisation for production throughput.',
    ],
    outcome: 'Smooth talking-character video from a single image, rendered with half the GPU memory and parallelised across two GPUs.',
    highlights: ['Works on non-human faces', 'Audio-driven lip-sync', 'Production-optimised memory use'],
    metrics: [
      { value: '−50%', label: 'GPU memory', note: 'Model offloading' },
      { value: '2×', label: 'GPU parallelism' },
    ],
    stack: ['Stable Diffusion', 'LivePortrait', 'ComfyUI', 'MediaPipe', 'InsightFace', 'PyTorch'],
    gallery: [],
  },
  {
    slug: 'headshot-studio',
    code: 'NC-12',
    name: 'Headshot Studio',
    kind: 'Client solution',
    domain: 'Generative imaging',
    tagline: 'Studio-quality professional headshots from selfies.',
    summary:
      'A personalised headshot generator with DreamBooth/LoRA fine-tuning, style presets, prompt guardrails and batch rendering for consistent results.',
    cover: { src: img('headshot-studio.webp'), alt: 'Headshot generation in progress with style and sampling controls' },
    platform: 'Web app · batch renderer',
    status: {
      stage: 'Delivered',
      development: 'Delivered. Ready to be ported to newer base models.',
      usage: 'Built for a client offering professional headshots to their users.',
      customers: null,
      since: null,
    },
    challenge: 'Generic image generators drift from a person\'s real likeness and produce inconsistent results across a batch.',
    approach: [
      'Per-user DreamBooth/LoRA fine-tuning on a Stable Diffusion 1.5 base.',
      'Automatic1111 orchestration with curated style presets.',
      'Prompt guardrails and batch rendering for consistent output across a session.',
    ],
    outcome: 'High-quality headshots that keep the person\'s likeness, consistent across a full batch.',
    highlights: ['Keeps the person\'s likeness', 'Curated style presets', 'Guardrailed prompts'],
    metrics: [
      { value: 'LoRA', label: 'Per-user fine-tune' },
      { value: 'Batch', label: 'Consistent rendering' },
    ],
    stack: ['Stable Diffusion 1.5', 'DreamBooth', 'LoRA', 'Automatic1111'],
    gallery: [],
  },
]

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export const featuredProducts = products.filter((p) => p.featured)
