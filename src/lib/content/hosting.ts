// ============================================================
// Hosting & Deployment Knowledge Base — Saffan's Technical Guides
// 2026 & 2027 Verified benchmarks, pricing gotchas, deployment steps & configs
// ============================================================

import type { HostingPlatform, HostingGuide } from './types';

export const HOSTING_PLATFORMS: HostingPlatform[] = [
  {
    id: 'vercel',
    name: 'Vercel',
    badge: 'Best for Next.js (2026/2027)',
    bestFor: 'Next.js App Router, SSR, Server Components & Edge Middleware',
    pricingFreeTier: 'Generous (100GB bandwidth, 1M Edge middleware requests/mo)',
    pricingPaidTier: '$20/user/mo (Pro) + usage overages',
    coldStartTime: '~150ms - 350ms (Node.js) | < 15ms (Edge Runtime)',
    frameworkSupport: 'First-class Next.js, SvelteKit, Remix, Nuxt, Astro',
    dockerSupport: false,
    webSocketsSupport: false,
    persistentDisks: false,
    edgeNetworkLocations: '300+ Edge POPs worldwide with Anycast DNS',
    keyPros: [
      'Native Next.js Server Components, Image Optimization & ISR',
      'Automatic preview deployments with instant branch URLs',
      'Zero-config custom domains and Let’s Encrypt SSL certificates',
      'Integrated Speed Insights & Real User Monitoring (Web Vitals)',
    ],
    keyCons: [
      'Strict 15-second serverless execution timeout on Hobby tier (60s on Pro)',
      'Expensive bandwidth and function execution overages if traffic spikes',
      'No native long-lived WebSockets or persistent Docker containers',
    ],
    guideSlug: 'vercel-guide',
  },
  {
    id: 'render',
    name: 'Render',
    badge: 'Best for Backends & Docker',
    bestFor: 'FastAPI, Express, Docker containers, Background Workers & Cron jobs',
    pricingFreeTier: 'Free web service (512MB RAM, spins down after 15m inactivity)',
    pricingPaidTier: '$7/mo (Starter) | $25/mo (Standard) with zero spin-downs',
    coldStartTime: '~50s on free tier (cold spin-down) | 0ms on paid ($7/mo)',
    frameworkSupport: 'Any language or container: Python, Node.js, Go, Rust, Ruby',
    dockerSupport: true,
    webSocketsSupport: true,
    persistentDisks: true,
    edgeNetworkLocations: '4 core regions: Oregon, Frankfurt, Ohio, Singapore',
    keyPros: [
      'Native Dockerfile deployment with multi-stage build caching',
      'Full persistent WebSockets and Server-Sent Events (no 15s timeouts)',
      'Managed PostgreSQL (with point-in-time recovery) and Redis addons',
      'Infrastructure as Code via render.yaml blueprint files',
    ],
    keyCons: [
      'Free tier web services spin down after 15 minutes of idle traffic',
      'No global Anycast edge compute network (regional origin servers)',
      'Free database instances expire after 30 days unless upgraded to $7/mo',
    ],
    guideSlug: 'render-guide',
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare Pages & Workers',
    badge: 'Best for Zero Egress Cost',
    bestFor: 'High-traffic static sites, Edge APIs, R2 Object Storage & D1 SQL',
    pricingFreeTier: 'Unlimited requests on Pages (100k Worker requests/day)',
    pricingPaidTier: '$5/mo (Workers Paid: 10M requests included + $0.30/M)',
    coldStartTime: '< 5ms (V8 isolates running in memory globally)',
    frameworkSupport: 'Astro, Next.js (via next-on-pages), Remix, Nuxt, Hono, Static',
    dockerSupport: false,
    webSocketsSupport: true,
    persistentDisks: false,
    edgeNetworkLocations: '330+ cities worldwide across 120+ countries',
    keyPros: [
      'Zero egress bandwidth costs, saving thousands compared to AWS or Vercel',
      'V8 Isolate architecture eliminates traditional container cold starts (<5ms)',
      'Built-in distributed D1 SQLite database, KV cache, and R2 S3 storage',
      'Enterprise-grade DDoS protection and Web Application Firewall (WAF)',
    ],
    keyCons: [
      'Not 100% Node.js runtime compatible (uses edge-subset Web APIs)',
      'Next.js App Router requires @cloudflare/next-on-pages compiler adapter',
      'Worker memory capped at 128MB on free plan (512MB on paid)',
    ],
    guideSlug: 'cloudflare-guide',
  },
  {
    id: 'netlify',
    name: 'Netlify',
    badge: 'Best for JAMstack & Forms',
    bestFor: 'Next.js, Static sites, Serverless Edge Functions & Built-in HTML Forms',
    pricingFreeTier: '100GB bandwidth/mo, 300 build minutes, 100 form submissions',
    pricingPaidTier: '$19/member/mo (Pro plan)',
    coldStartTime: '~200ms - 400ms (AWS Lambda based serverless functions)',
    frameworkSupport: 'Next.js (v5 runtime), Nuxt, Gatsby, Astro, Eleventy',
    dockerSupport: false,
    webSocketsSupport: false,
    persistentDisks: false,
    edgeNetworkLocations: 'Global Edge network with multi-cloud failover',
    keyPros: [
      'Native serverless form handling without writing backend API endpoints',
      'Seamless deploy previews with collaborative reviewer commenting',
      'Netlify Blob storage and Edge Functions for low-latency routing',
      'Built-in Identity service for user authentication and invite-only gates',
    ],
    keyCons: [
      'Serverless execution limit defaults to 10s (customizable up to 26s)',
      'Build times on the free plan can queue during peak global traffic',
      'High bandwidth overage costs ($55 per 100GB tier once exceeded)',
    ],
    guideSlug: 'netlify-guide',
  },
  {
    id: 'vps-railway',
    name: 'Railway & Container Clouds',
    badge: 'Best for WebSockets & Microservices',
    bestFor: 'FastAPI backends, Redis queues, background workers, and persistent apps',
    pricingFreeTier: '$5 trial credit / usage-based micro-billing',
    pricingPaidTier: '$5/mo base + exact vCPU & RAM usage ($0.000231/GB-hr)',
    coldStartTime: '0ms (Always-on containers, no spin-downs)',
    frameworkSupport: 'Anything that runs in a Linux container or Nixpacks',
    dockerSupport: true,
    webSocketsSupport: true,
    persistentDisks: true,
    edgeNetworkLocations: 'US West, US East, Europe (Amsterdam)',
    keyPros: [
      'Zero timeout limits, ideal for long AI model inferences (>300 seconds)',
      'Automated Nixpacks and Docker builds directly from Git commits',
      'Transparent resource usage graphs with per-second billing precision',
      'Can connect private networking between microservices without public ports',
    ],
    keyCons: [
      'No free tier persistence (credit card required after trial credit)',
      'Requires basic understanding of container memory limits and restart policies',
      'No native global Edge CDN (pair with Cloudflare proxy for asset caching)',
    ],
    guideSlug: 'vps-railway-guide',
  },
  {
    id: 'ai-agents-gpu',
    name: 'Modal & RunPod (AI Clouds)',
    badge: 'Essential for 2026/2027 AI',
    bestFor: 'Autonomous AI agents, LangGraph pipelines, vLLM inference & GPU workers',
    pricingFreeTier: '$30/month free compute credits on Modal',
    pricingPaidTier: 'Pay-per-second serverless GPU ($0.20 - $2.50/hr for A10G/H100)',
    coldStartTime: '~800ms - 2s on serverless containers | 0ms dedicated',
    frameworkSupport: 'Python, PyTorch, LangChain, LlamaIndex, vLLM, FastEmbed',
    dockerSupport: true,
    webSocketsSupport: true,
    persistentDisks: true,
    edgeNetworkLocations: 'High-bandwidth GPU clusters (US, EU)',
    keyPros: [
      'Serverless GPU scaling down to zero when idle: pay only for active inference seconds',
      'Handles multi-minute autonomous agent reasoning loops without HTTP timeouts',
      'Python-native cloud definitions without writing Dockerfiles or Kubernetes manifests',
      'Direct shared memory volumes for high-speed weights and embeddings caching',
    ],
    keyCons: [
      'Not designed for static HTML/React frontend hosting (pair with Next.js on Vercel)',
      'GPU instances can encounter brief cold starts if no warm containers exist',
      'Requires understanding of Python async concurrency and GPU memory management',
    ],
    guideSlug: 'ai-agent-gpu-hosting-guide',
  },
  {
    id: 'coolify-hetzner',
    name: 'Coolify on Hetzner VPS',
    badge: 'Trend 2026/2027: $5/mo PaaS',
    bestFor: 'Self-hosted PaaS, Next.js + FastAPI + Postgres on a single $5/mo VPS',
    pricingFreeTier: 'Coolify software is 100% open-source and free forever',
    pricingPaidTier: '~€4.50/mo ($5/mo) for Hetzner Cloud VPS (2 vCPU, 4GB RAM, 20TB traffic)',
    coldStartTime: '0ms (Dedicated Linux KVM virtual machine, zero sleep mode)',
    frameworkSupport: 'Unlimited apps & databases: Next.js, Node, Python, Go, Postgres, Redis',
    dockerSupport: true,
    webSocketsSupport: true,
    persistentDisks: true,
    edgeNetworkLocations: 'Hetzner data centers: Nuremberg, Falkenstein, Helsinki, Ashburn (USA)',
    keyPros: [
      'The ultimate cost killer: Host 15+ websites and databases for a flat $5/month',
      'Git push-to-deploy experience matching Vercel and Heroku with zero vendor lock-in',
      'Automatic Let’s Encrypt SSL, Traefik reverse proxy, and database backup manager',
      'Massive 20 Terabytes of monthly traffic included free with zero egress bills',
    ],
    keyCons: [
      'You manage your own Linux VPS server (responsible for OS updates and security)',
      'Single-server architecture unless you set up multi-node Docker Swarm clusters',
      'Requires putting Cloudflare in front for worldwide Anycast caching',
    ],
    guideSlug: 'coolify-hetzner-vps-guide',
  },
  {
    id: 'supabase-db',
    name: 'Supabase & Serverless Postgres',
    badge: 'Best Cloud Database (2026/2027)',
    bestFor: 'PostgreSQL, pgvector embeddings, Row Level Security, Auth & Realtime',
    pricingFreeTier: 'Free 500MB database, 50,000 monthly active users, 5GB bandwidth',
    pricingPaidTier: '$25/mo Pro plan (8GB database, daily backups, no pausing)',
    coldStartTime: '0ms on Supabase connection pooling (Supavisor / port 6543)',
    frameworkSupport: 'Direct Postgres, Prisma, Drizzle, Next.js, FastAPI, Python',
    dockerSupport: true,
    webSocketsSupport: true,
    persistentDisks: true,
    edgeNetworkLocations: 'Global AWS regions with worldwide Supavisor connection pools',
    keyPros: [
      'Built-in pgvector extension for high-speed AI embeddings and semantic search',
      'Supavisor connection pooler handles tens of thousands of serverless connections',
      'Row Level Security (RLS) lets you query the database directly from frontend clients safely',
      'Realtime change streams over WebSockets for instant collaborative UI updates',
    ],
    keyCons: [
      'Free tier databases pause after 7 days of inactivity (upgrade to $25 Pro to prevent)',
      'Over-relying on RLS can cause slow query performance on complex multi-table joins',
      'Storage and egress quotas apply on large media-heavy databases',
    ],
    guideSlug: 'supabase-edge-database-guide',
  },
];

export const HOSTING_GUIDES: HostingGuide[] = [
  {
    slug: 'vercel-guide',
    title: 'Vercel Deployment Guide (2026/2027 Edition): Next.js App Router, Serverless Gotchas & Cost Control',
    dek: 'The definitive architectural guide to deploying Next.js on Vercel: configuring security headers, caching strategies, avoiding 15s serverless timeouts, and preventing unexpected billing spikes.',
    platform: 'Vercel',
    lastUpdated: '2026-11-25',
    readTime: '7 min',
    tags: ['Vercel', 'Next.js', 'Serverless', 'Performance', 'Cost Optimization', '2026', '2027'],
    summary:
      'Vercel remains the premier runtime for Next.js App Router applications heading into 2026 and 2027. Deploying on Vercel delivers zero-config Incremental Static Regeneration (ISR), automated WebP/AVIF image optimization, and global edge routing. However, developers must navigate function timeouts (15s on Hobby, 60s on Pro), bandwidth quotas (100GB free tier), and database connection pool exhaustion.',
    pricingDetails: {
      freeTier: 'Hobby Tier: 100GB Bandwidth, 100,000 Edge Middleware Invocations, 1 concurrent build',
      starterPaid: '$20/member/month (Pro Tier) with higher concurrency and team collaboration',
      bandwidth: '100GB free; $40 per 100GB on Pro overages',
      executionLimits: '15 seconds max execution on Hobby; 60 seconds (up to 300s) on Pro',
    },
    keyFeatures: [
      'Native Server Component streaming with automatic HTTP chunked transfer',
      'Edge Middleware: intercept and rewrite requests with sub-15ms latency worldwide',
      'Incremental Static Regeneration (ISR): update static pages on-demand without rebuilding',
      'Zero-downtime rollbacks: revert broken deployments in one click with instant DNS switch',
      'Integrated Web Vitals & Speed Insights for real-user Core Web Vitals monitoring',
    ],
    caveatsAndGotchas: [
      '15-Second Function Timeout: Never run long-running AI completions or heavy PDF exports in standard API routes. Use background workers or stream tokens via Server-Sent Events.',
      'Database Connection Exhaustion: Serverless functions spawn and die rapidly. Connecting directly to traditional Postgres without Supavisor or Prisma Accelerate will exhaust connection pools in seconds.',
      'Image Optimization Costs: Next.js <Image /> optimizes images at runtime. On large catalogs, this can burn through monthly allowances. Offload user uploads to Cloudflare R2.',
    ],
    configSnippet: {
      filename: 'vercel.json',
      lang: 'json',
      code: `{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "cleanUrls": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    },
    {
      "source": "/videos/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}`,
      explanation:
        'This vercel.json adds production-grade security headers across all routes and sets 1-year immutable caching for static video assets to save bandwidth.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Cloudflare Pages & Coolify',
      verdict: 'Vercel is easier for full Next.js feature parity; Cloudflare is dramatically cheaper for high egress bandwidth, and Coolify is 80% cheaper for databases.',
      reasons: [
        'Vercel natively supports all Next.js App Router features without compile-time plugins.',
        'Cloudflare charges $0 for egress bandwidth, whereas Vercel charges $40 per 100GB on Pro overages.',
        'If you rely heavily on Server Components and Image Optimization, pick Vercel. If your site serves gigabytes of static media, use Cloudflare.',
      ],
    },
    faq: [
      {
        q: 'How do I avoid serverless function timeouts when calling LLM APIs on Vercel in 2026/2027?',
        a: 'Always stream the response using Server-Sent Events (SSE) or the Vercel AI SDK. As long as tokens are actively streaming back to the client over HTTP, the connection remains alive.',
      },
      {
        q: 'Can I connect a custom domain on the free Vercel Hobby plan?',
        a: 'Yes, Vercel allows unlimited custom apex domains and subdomains on the free tier with automatic SSL certificate issuance via Let’s Encrypt.',
      },
      {
        q: 'Does Vercel support Python FastAPI backends?',
        a: 'Yes, via Python Serverless Functions in the /api directory, but Render or Railway are vastly superior for full Python services with WebSockets and persistent models.',
      },
    ],
  },
  {
    slug: 'render-guide',
    title: 'Render Hosting Guide (2026/2027): Deploying FastAPI, Node Backends & Eliminating Free Tier Cold Boots',
    dek: 'Step-by-step blueprint for hosting Python FastAPI backends, Docker containers, and background queues on Render with zero-downtime rolling deploys.',
    platform: 'Render',
    lastUpdated: '2026-11-25',
    readTime: '8 min',
    tags: ['Render', 'FastAPI', 'Python', 'Docker', 'WebSockets', 'Backend', '2026', '2027'],
    summary:
      'Render is the modern cloud successor to Heroku. It excels at hosting stateful backends, FastAPI services, Docker containers, persistent WebSockets, and managed databases. Unlike pure serverless hosts, Render runs real Linux containers with configurable RAM and CPU.',
    pricingDetails: {
      freeTier: 'Free Web Service (512MB RAM, 0.1 CPU, spins down after 15m idle), Free Static Site (100GB)',
      starterPaid: '$7/month (Starter Web Service with 512MB RAM, always-on, 0ms cold starts)',
      bandwidth: '100GB included free; $0.10/GB thereafter',
      executionLimits: 'No execution timeout limits (can run continuous 24/7 background processes)',
    },
    keyFeatures: [
      'Native Dockerfile builds with layered layer caching for rapid rebuilds',
      'Full WebSockets and Server-Sent Events support with persistent socket connections',
      'Infrastructure as Code (IaC) using render.yaml blueprints for multi-service stacks',
      'Free automated Let’s Encrypt SSL and zero-downtime rolling deploys with health check gates',
      'Managed PostgreSQL with daily backups and one-click connection string injection',
    ],
    caveatsAndGotchas: [
      'Free Tier 15-Minute Cold Start: On Render’s free tier, inactive services sleep and take 40-60 seconds to wake up. For production, the $7/mo Starter tier is essential.',
      'Free Database 30-Day Limit: Render’s free PostgreSQL instances are automatically terminated after 30 days. Upgrade to the $7/mo managed Postgres for persistent production data.',
      'Ephemeral Filesystem by Default: Files saved to the local disk are wiped on deployment restarts. Attach a Render Persistent Disk if your application saves uploaded files or SQLite databases locally.',
    ],
    configSnippet: {
      filename: 'render.yaml',
      lang: 'yaml',
      code: `services:
  - type: web
    name: fastapi-backend
    env: python
    region: frankfurt
    plan: starter
    buildCommand: "pip install -r requirements.txt"
    startCommand: "uvicorn app.main:app --host 0.0.0.0 --port $PORT"
    healthCheckPath: /healthz
    envVars:
      - key: PYTHON_VERSION
        value: 3.12.0
      - key: DATABASE_URL
        fromDatabase:
          name: app-postgres
          property: connectionString

databases:
  - name: app-postgres
    plan: starter
    region: frankfurt`,
      explanation:
        'A complete Infrastructure-as-Code render.yaml blueprint provisioning a FastAPI Python web service linked directly to an automated managed PostgreSQL database.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Vercel / AWS Lambda',
      verdict: 'Render is built for persistent backend compute; Vercel is built for frontends.',
      reasons: [
        'Render handles long-running processes, WebSockets, and background workers effortlessly.',
        'Vercel cuts connections after 15-60 seconds; Render allows persistent open sockets indefinitely.',
        'Render accepts any custom Dockerfile, giving you 100% control over Linux packages, C-extensions, and Python wheels.',
      ],
    },
    faq: [
      {
        q: 'How do I stop Render free tier from sleeping without paying $7/mo?',
        a: 'You can set up a free cron job via UptimeRobot or Cron-Job.org to ping your /healthz endpoint every 10 minutes. However, for client projects, the $7/mo Starter plan is always recommended.',
      },
      {
        q: 'Can I host both my Next.js frontend and FastAPI backend on Render?',
        a: 'Yes. You can deploy Next.js as a Static Site or Node web service, and FastAPI as a Python web service within the same Render workspace and communicate via internal networking.',
      },
      {
        q: 'Does Render support SSL custom domains?',
        a: 'Yes, fully automated via Let’s Encrypt. Add your CNAME or ALIAS/A record in your DNS provider and Render handles the rest.',
      },
    ],
  },
  {
    slug: 'cloudflare-guide',
    title: 'Cloudflare Pages & Workers (2026/2027): Zero-Egress Global Edge Hosting for Full-Stack Web Apps',
    dek: 'How to leverage Cloudflare’s 330+ global edge data centers, eliminate bandwidth egress bills entirely, and deploy sub-5ms edge applications.',
    platform: 'Cloudflare',
    lastUpdated: '2026-11-26',
    readTime: '6 min',
    tags: ['Cloudflare', 'Edge Compute', 'Pages', 'Workers', 'Zero Egress', 'CDN', '2026', '2027'],
    summary:
      'Cloudflare Pages and Workers represent a paradigm shift in web infrastructure. Instead of spinning up centralized servers or heavy containers, your application code runs across 330+ edge data centers in lightweight V8 isolates. The biggest competitive advantage in 2026 and 2027: absolutely zero egress bandwidth fees.',
    pricingDetails: {
      freeTier: 'Unlimited requests & bandwidth on Pages; 100,000 Worker requests/day',
      starterPaid: 'Workers Paid: $5/month (includes 10 Million requests + $0.30 per million)',
      bandwidth: '$0.00 (Cloudflare never charges for egress bandwidth)',
      executionLimits: '10ms CPU time on free Workers (50ms on standard paid, up to 30s on unbound)',
    },
    keyFeatures: [
      'Zero Egress Bandwidth Fees: Download terabytes of data without paying a cent for transfer',
      'Sub-5ms Cold Starts: V8 isolate instances spin up in single-digit milliseconds globally',
      'Integrated Serverless Ecosystem: D1 (distributed SQL), KV (key-value), R2 (S3-compatible storage)',
      'Global Anycast routing: Incoming visitors are routed to the physically closest data center',
      'Deep Git integration with automatic branch previews and rollback support',
    ],
    caveatsAndGotchas: [
      'V8 Isolate Constraints: Cloudflare Workers do not use the full Node.js runtime. Certain legacy npm packages relying on native C++ bindings or raw TCP sockets will fail unless polyfilled.',
      'Next.js Complexity: To run full Next.js App Router on Cloudflare, you must compile via @cloudflare/next-on-pages or OpenNext, which requires testing against edge runtime constraints.',
      'CPU Time vs Wall-Clock Time: On the free tier, Workers allow 10ms of actual CPU execution time. Waiting for I/O does not count, but heavy JSON serialization or encryption can hit the ceiling.',
    ],
    configSnippet: {
      filename: 'wrangler.toml',
      lang: 'toml',
      code: `name = "edge-api"
main = "src/index.ts"
compatibility_date = "2026-11-01"
compatibility_flags = ["nodejs_compat"]

[vars]
ENVIRONMENT = "production"

[[kv_namespaces]]
binding = "CACHE_KV"
id = "78a9c8b7d6e5f4a3b2c1d0e9f8a7b6c5"

[[r2_buckets]]
binding = "ASSETS_BUCKET"
bucket_name = "production-media-assets"`,
      explanation:
        'A production wrangler.toml configuration enabling nodejs_compat with bindings for high-performance edge KV caching and R2 zero-egress asset storage.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Vercel Pro',
      verdict: 'Cloudflare wins on bandwidth and global latency; Vercel wins on developer ergonomics for Next.js.',
      reasons: [
        'A site serving 2TB of video or high-res images costs $0 in bandwidth on Cloudflare vs hundreds on Vercel.',
        'Cloudflare operates in over 330 cities worldwide compared to regional serverless regions.',
        'Vercel remains smoother if you want zero-friction React Server Actions and official Next.js feature releases on day one.',
      ],
    },
    faq: [
      {
        q: 'Is Cloudflare Pages really 100% free with unlimited bandwidth in 2026/2027?',
        a: 'Yes. Cloudflare does not charge for static bandwidth on Cloudflare Pages, making it the most cost-effective hosting solution in the world for static and edge-rendered sites.',
      },
      {
        q: 'Can I replace AWS S3 with Cloudflare R2?',
        a: 'Yes. R2 implements the standard S3 API, meaning you can use the official AWS S3 SDK with your Cloudflare endpoint and eliminate egress fees entirely.',
      },
      {
        q: 'What is the difference between Cloudflare Pages and Cloudflare Workers?',
        a: 'Pages is optimized for frontend web applications with Git integration; Workers is a programmable serverless execution runtime for APIs and microservices. They integrate seamlessly.',
      },
    ],
  },
  {
    slug: 'ai-agent-gpu-hosting-guide',
    title: 'Hosting AI Agents & LLM Backends in 2026/2027: Serverless vs Dedicated GPUs & Workers',
    dek: 'How to deploy multi-step autonomous AI agents, LangGraph pipelines, and local vLLM inference engines without hitting 30-second serverless execution timeouts.',
    platform: 'Modal & RunPod',
    lastUpdated: '2026-11-26',
    readTime: '9 min',
    tags: ['AI Agents', 'LLM Hosting', 'vLLM', 'Modal', 'RunPod', 'Python', '2026', '2027'],
    summary:
      'The biggest architectural challenge of 2026 and 2027 is hosting autonomous AI agents. Unlike standard REST APIs that respond in 50ms, AI reasoning loops execute multi-step tool calls, vector searches, and web crawls that run for 45 to 300 seconds. Standard serverless hosts (Vercel, AWS Lambda) aggressively terminate these requests. Platforms like Modal, RunPod, and Railway provide serverless containers and on-demand GPU clusters built specifically for continuous AI inference.',
    pricingDetails: {
      freeTier: 'Modal gives $30/month free compute credits; RunPod offers pay-as-you-go starting at $0.20/hour',
      starterPaid: 'Modal: $0.00003/vCPU-sec + $0.0006/sec for A10G GPU; RunPod serverless endpoints from $0.0002/sec',
      bandwidth: 'High-speed 10Gbps cluster internal networking with zero egress billing between containers',
      executionLimits: 'Up to 24 hours continuous runtime per task (zero timeout issues for agent workflows)',
    },
    keyFeatures: [
      'Scale-to-Zero GPU Compute: Only pay for the exact seconds your AI models are executing tokens',
      'Bypass Serverless Timeouts: Run autonomous multi-agent loops (LangGraph, CrewAI, AutoGen) for minutes without disconnection',
      'Shared Memory Volumes: Mount high-speed SSD network caches to share multi-gigabyte model weights and vector indexes across workers',
      'Native Python Decorators: Turn any local Python function into a cloud microservice with a single @app.function decorator',
      'Real-Time WebSocket & SSE Streaming: Stream generated reasoning steps directly to client frontends without buffering',
    ],
    caveatsAndGotchas: [
      'GPU Cold Boots: If your serverless GPU container scales down to zero, the next request may take 1-3 seconds to load weights into VRAM. Keep 1 warm instance if instant response times are required.',
      'Architecture Split: Do not host your Next.js website on a GPU cloud. Deploy your frontend on Vercel or Cloudflare, and communicate with your AI backend over streaming HTTP/SSE.',
      'State Persistence: AI agent memory (chat history, scratchpads) should be persisted in Redis or Postgres (Supabase), not inside the transient execution container memory.',
    ],
    configSnippet: {
      filename: 'agent_service.py',
      lang: 'python',
      code: `import modal

app = modal.App("autonomous-agent-service")

# Define lightweight container image with AI dependencies
image = modal.Image.debian_slim().pip_install(
    "fastapi", "langchain", "langgraph", "openai", "pydantic"
)

@app.function(
    image=image,
    timeout=600,  # 10 minute execution window for complex agent loops
    keep_warm=1,  # 1 warm container eliminates cold starts
)
@modal.web_endpoint(method="POST")
async def run_agent(payload: dict):
    from app.agent_graph import execute_agent_loop
    
    # Executes tool calls, database lookups, and multi-step reasoning
    result = await execute_agent_loop(payload.get("prompt"))
    return {"status": "success", "agent_output": result}`,
      explanation:
        'A production Modal application allowing complex AI agent workflows to execute for up to 10 minutes (600 seconds) with automated scaling and zero timeout drops.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Traditional AWS / EC2',
      verdict: 'Modal and RunPod eliminate the need to pay $300+/month for an idle GPU server that only gets used occasionally.',
      reasons: [
        'Serverless GPU execution charges only for active inference seconds, saving up to 80% on cloud compute.',
        'Zero Kubernetes cluster management or NVIDIA driver configuration required.',
        'Combines the developer velocity of serverless with the raw horsepower of dedicated GPU clusters.',
      ],
    },
    faq: [
      {
        q: 'Why can’t I run complex AI agents on Vercel or Netlify in 2026/2027?',
        a: 'Standard serverless functions have strict 15 to 60-second timeouts. If an autonomous agent performs multiple tool calls (e.g. web search, database lookup, code execution), it will easily exceed 60 seconds and Vercel will terminate the request with an HTTP 504 Gateway Timeout.',
      },
      {
        q: 'How do I connect my Next.js frontend to a Modal or RunPod AI backend?',
        a: 'Expose a web endpoint from Modal using @modal.web_endpoint() or RunPod Serverless, and call it from your Next.js Server Actions or client fetch using Server-Sent Events (SSE) for streaming output.',
      },
      {
        q: 'What is the cheapest way to host private open-source LLMs like Llama-3 or Mistral?',
        a: 'Use RunPod Serverless or Modal with vLLM. It loads model weights into an A10G or L4 GPU in seconds and charges only around $0.0004 per second of generation time.',
      },
    ],
  },
  {
    slug: 'coolify-hetzner-vps-guide',
    title: 'Self-Hosting with Coolify on Hetzner VPS (2026/2027): The $5/mo Heroku & Vercel Alternative',
    dek: 'The ultimate cost-saving cloud stack: How to host 15+ Next.js apps, FastAPI backends, and PostgreSQL databases on a single €4.50/mo Hetzner VPS with automated SSL and Git push-to-deploy.',
    platform: 'Coolify on Hetzner',
    lastUpdated: '2026-11-26',
    readTime: '9 min',
    tags: ['Coolify', 'Hetzner', 'VPS', 'Self-Hosting', 'Docker', 'Cost Reduction', '2026', '2027'],
    summary:
      'In 2026 and 2027, the developer trend toward self-hosting has exploded. Rising cloud egress fees, seat-based SaaS pricing ($20/user/mo), and database connection limits have led teams to Coolify. Coolify is an open-source, self-hosted platform that turns any bare-metal Linux VPS into a private Vercel/Heroku cloud. When paired with Hetzner’s €4.50/month virtual machines, developers receive 2 vCPUs, 4GB RAM, and 20 Terabytes of traffic for the price of a single coffee.',
    pricingDetails: {
      freeTier: 'Coolify software is 100% open-source and free to install on any server',
      starterPaid: 'Hetzner Cloud VPS (CAX11 or CPX11): ~€4.50 to €6.00/month for 2-4GB RAM and 20TB traffic',
      bandwidth: '20 Terabytes of outbound traffic included monthly (virtually unlimited for web applications)',
      executionLimits: 'Unlimited (full root access to dedicated Linux KVM virtual hardware)',
    },
    keyFeatures: [
      'Git Push-to-Deploy: Push commits to GitHub and Coolify automatically builds and redeploys containers with zero downtime',
      'One-Click Database Deployments: Launch managed PostgreSQL, Redis, MySQL, ClickHouse, and MongoDB instances in seconds',
      'Automatic SSL & Custom Domains: Traefik reverse proxy issues and renews Let’s Encrypt certificates automatically',
      'Zero Seat Licenses: Add unlimited team members and deploy unlimited projects without paying per-user fees',
      'Integrated Resource Monitoring: CPU, RAM, disk I/O, and container logs visible in a unified dashboard',
    ],
    caveatsAndGotchas: [
      'Single Point of Failure: If your single Hetzner VPS crashes or restarts, all apps on that server go down. Enable Hetzner automated daily backups (20% of server cost, ~$1/mo).',
      'Manual Security Hardening: You must set up UFW firewall rules, disable root SSH password logins, and enable unattended security updates.',
      'Global CDN Requirement: A Hetzner server in Germany or Virginia will have higher latency for Australian or Asian visitors. Always place Cloudflare in front as a caching proxy.',
    ],
    configSnippet: {
      filename: 'install-coolify.sh',
      lang: 'bash',
      code: `#!/bin/bash
# 1. Update OS packages on a fresh Ubuntu 24.04 LTS Hetzner server
sudo apt update && sudo apt upgrade -y

# 2. Install curl and dependencies
sudo apt install -y curl ufw

# 3. Configure firewall: allow SSH, HTTP, HTTPS, and Coolify dashboard
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw allow 8000/tcp
sudo ufw --force enable

# 4. Install Coolify via official one-line script
curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash`,
      explanation:
        'A complete shell script to secure an Ubuntu 24.04 server on Hetzner and install Coolify in under 3 minutes.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Vercel + Managed Database',
      verdict: 'Coolify on Hetzner saves 80-90% on hosting costs for teams running multiple web services and databases.',
      reasons: [
        'Vercel Pro ($20/user) + Supabase Pro ($25) = $45+/month for 1 developer. Hetzner + Coolify = $5/month total for unlimited apps.',
        'No 15-second serverless execution limits: run long cron jobs and WebSockets without paying extra.',
        'Full ownership of your database disks and raw SQL backups with zero platform lock-in.',
      ],
    },
    faq: [
      {
        q: 'How does Coolify compare to Portainer or Docker Compose?',
        a: 'Portainer is a container management dashboard. Coolify is a complete PaaS like Vercel or Heroku. It connects directly to GitHub, builds your code on Git pushes, manages reverse proxy domains, handles SSL certificates, and sends deployment alerts.',
      },
      {
        q: 'Can I host Next.js SSR apps on Coolify?',
        a: 'Yes, flawlessly. Coolify uses modern Docker multi-stage builds or Nixpacks to compile Next.js with standalone output and serves it with instant response times.',
      },
      {
        q: 'What happens if my Hetzner VPS runs out of RAM?',
        a: 'You can resize your Hetzner cloud server in the control panel in 60 seconds (e.g. from 4GB to 8GB or 16GB) without losing any data or configuration.',
      },
    ],
  },
  {
    slug: 'supabase-edge-database-guide',
    title: 'Supabase & Serverless Postgres Hosting Guide (2026/2027): Pooling, Vector Search & Zero Egress',
    dek: 'Architecting modern database backends: solving serverless connection exhaustion with Supavisor, configuring pgvector for AI embeddings, and self-hosting vs managed cloud.',
    platform: 'Supabase & Postgres',
    lastUpdated: '2026-11-26',
    readTime: '8 min',
    tags: ['Supabase', 'PostgreSQL', 'pgvector', 'Serverless', 'Connection Pooling', '2026', '2027'],
    summary:
      'PostgreSQL has cemented itself as the default database for modern software in 2026 and 2027. However, the rise of serverless runtimes (Vercel, AWS Lambda) introduced a critical flaw: each function execution attempts to open a direct TCP connection, quickly exhausting Postgres max_connections limits. Supabase solves this with Supavisor, an ultra-scalable Elixir-based connection pooler. Combined with pgvector for AI semantic search and Row Level Security (RLS), it represents the gold standard for full-stack cloud data.',
    pricingDetails: {
      freeTier: 'Free Plan: 500MB Database, 5GB Egress Bandwidth, 50,000 MAUs, 1GB File Storage (pauses after 7d inactivity)',
      starterPaid: 'Pro Plan: $25/month per project (8GB Disk included + $0.125/GB, daily backups, no pausing)',
      bandwidth: '5GB free; $0.09 per GB thereafter on Pro tier',
      executionLimits: 'Direct SQL execution with Supavisor pool handling 20,000+ concurrent serverless clients',
    },
    keyFeatures: [
      'Supavisor Connection Pooling: Connect thousands of Vercel serverless functions without crashing Postgres (port 6543)',
      'Native pgvector: Store and query high-dimensional AI vector embeddings directly alongside relational business data',
      'Row Level Security (RLS): Define access rules in SQL so frontend clients can safely query data without middle-tier API bloat',
      'Realtime Change Subscriptions: Listen to database inserts, updates, and deletes over WebSockets for live UI state',
      'Automatic REST & GraphQL API Generation: Instantly exposes secure PostgREST endpoints for all created tables',
    ],
    caveatsAndGotchas: [
      'Transaction Mode vs Session Mode: When connecting from serverless environments (Vercel), always use the transaction pooling port (6543) instead of direct port 5432 to avoid connection leaks.',
      'Free Tier 7-Day Inactivity Pause: On Supabase’s free tier, projects without dashboard or API activity for 7 days are paused. Upgrade to the $25 Pro plan for production applications.',
      'RLS Query Performance: Complex subqueries inside Row Level Security policies can cause sequential table scans. Always add proper B-Tree indexes on columns used in RLS conditions (e.g. user_id).',
    ],
    configSnippet: {
      filename: 'prisma.schema',
      lang: 'prisma',
      code: `datasource db {
  provider  = "postgresql"
  // Direct connection for migrations (Session mode)
  directUrl = env("DIRECT_URL")
  // Pooled connection for serverless API routes (Transaction mode via Supavisor)
  url       = env("DATABASE_URL")
}

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["postgresqlExtensions"]
}

model UserDocument {
  id        String   @id @default(uuid())
  userId    String   @map("user_id")
  title     String
  content   String
  // Vector embedding column for semantic AI search (1536 dims for text-embedding-3)
  embedding Unsupported("vector(1536)")?
  createdAt DateTime @default(now()) @map("created_at")

  @@index([userId])
}`,
      explanation:
        'A production Prisma schema demonstrating dual-connection architecture: direct URL for migrations, and Supavisor pooled URL for zero-leak serverless API requests.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Neon & PlanetScale',
      verdict: 'Supabase provides the most complete backend ecosystem (Auth, Storage, Realtime, Vector); Neon is great for instant branch databases.',
      reasons: [
        'Supabase includes built-in Authentication and S3-compatible file storage in the same dashboard.',
        'Native pgvector support allows storing AI embeddings right next to user data, eliminating the need for Pinecone.',
        'Supabase can be self-hosted with Docker or Coolify for 100% data sovereignty and zero cloud bills.',
      ],
    },
    faq: [
      {
        q: 'Why does my Next.js app crash with "Too many connections" on Postgres in 2026/2027?',
        a: 'Serverless functions on Vercel spin up hundreds of parallel instances during traffic spikes. If your DATABASE_URL points to the direct port (5432), each lambda opens a connection. Switch to Supabase’s Supavisor connection pooler URL on port 6543 to multiplex thousands of requests across a small pool.',
      },
      {
        q: 'Can I use Supabase as a vector database for AI agents instead of Pinecone?',
        a: 'Yes, absolutely. By enabling the pgvector extension (create extension vector;), you can store high-dimensional embeddings and query them using cosine similarity (<=>) faster and cheaper than dedicated vector SaaS providers.',
      },
      {
        q: 'Is it possible to self-host Supabase on a VPS?',
        a: 'Yes. Supabase publishes an official Docker Compose setup and Coolify provides a one-click Supabase installer, giving you the entire platform on your own hardware.',
      },
    ],
  },
  {
    slug: 'netlify-guide',
    title: 'Netlify Hosting Guide (2026/2027): Next.js Runtime v5, Edge Functions & JAMstack Architecture',
    dek: 'How to build, deploy, and scale modern web applications on Netlify: leveraging OpenNext v5, serverless forms, and branch subdomains.',
    platform: 'Netlify',
    lastUpdated: '2026-11-25',
    readTime: '6 min',
    tags: ['Netlify', 'Next.js', 'JAMstack', 'Edge Functions', 'Forms', '2026', '2027'],
    summary:
      'Netlify pioneered the JAMstack revolution and remains a favorite in 2026 and 2027 for developers seeking simple Git-based deployments, built-in HTML form handling, split testing, and edge functions. With the modern Next.js Runtime v5, Netlify supports App Router Server Components with rock-solid stability.',
    pricingDetails: {
      freeTier: '100GB Bandwidth/mo, 300 Build Minutes, 100 Form Submissions, 300 Concurrent builds',
      starterPaid: 'Pro Tier: $19/user/month (1TB Bandwidth, 1000 build minutes, unlimited forms)',
      bandwidth: '100GB free; $55 per 100GB overage on Pro',
      executionLimits: '10 seconds default serverless execution (up to 26s on Pro)',
    },
    keyFeatures: [
      'Zero-Backend Forms: Add "netlify" to any HTML form tag and Netlify automatically captures and notifies you of submissions',
      'Next.js Runtime v5: Built on OpenNext for reliable App Router, SSR, and dynamic routes',
      'Branch Subdomains & Split Testing: Test experimental features on 10% of users automatically',
      'Netlify Identity: User management, JWT tokens, and gated access without configuring Auth0',
      'Deploy Previews: Share dedicated preview links with clients with built-in visual feedback tools',
    ],
    caveatsAndGotchas: [
      'Expensive Bandwidth Overages: If you exceed your monthly 100GB bandwidth on Netlify, overage charges are steep ($55 per 100GB pack).',
      'Build Minute Limits: The free plan includes 300 build minutes per month. Long monorepo builds can exhaust this quickly if not cached.',
      'Serverless Timeout: Standard serverless functions timeout at 10 seconds. Not suited for heavy background data processing.',
    ],
    configSnippet: {
      filename: 'netlify.toml',
      lang: 'toml',
      code: `[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200`,
      explanation:
        'A streamlined netlify.toml ensuring the modern Next.js v5 adapter runs smoothly alongside global security headers.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Vercel',
      verdict: 'Netlify is superior for built-in forms and client collaboration tools; Vercel is faster on first-party Next.js releases.',
      reasons: [
        'Netlify includes built-in form capture out of the box without requiring Resend or API routes.',
        'Netlify deploy previews allow clients to leave comments and screen recordings directly on staging URLs.',
        'Vercel builds Next.js features first, meaning bleeding-edge canary releases always work on Vercel before third-party adapters.',
      ],
    },
    faq: [
      {
        q: 'How does Netlify handle Next.js App Router and Server Components in 2026/2027?',
        a: 'Netlify uses the open-source @netlify/plugin-nextjs (based on OpenNext v5) to translate Server Components into AWS Lambda and edge routes seamlessly.',
      },
      {
        q: 'How do Netlify Forms work?',
        a: 'Simply add a data-netlify="true" or netlify attribute to any HTML form. Netlify parses the HTML during build time and automatically stores form submissions in your dashboard with spam filtering.',
      },
      {
        q: 'Can I host my static website for free on Netlify?',
        a: 'Yes, Netlify provides generous free static hosting with 100GB of bandwidth and custom domain support with Let’s Encrypt certificates.',
      },
    ],
  },
  {
    slug: 'vps-railway-guide',
    title: 'Railway, Fly.io & VPS Deployment (2026/2027): Long-Lived WebSockets, Docker & Predictable Costs',
    dek: 'When serverless falls short: hosting AI agents, long-lived WebSockets, background workers, and PostgreSQL on Railway, Fly.io, or self-hosted Hetzner VPS.',
    platform: 'Railway & VPS',
    lastUpdated: '2026-11-25',
    readTime: '9 min',
    tags: ['Railway', 'Docker', 'VPS', 'Coolify', 'WebSockets', 'AI Agents', '2026', '2027'],
    summary:
      'Serverless platforms like Vercel and Netlify impose 15 to 60-second execution caps, drop long-lived WebSocket connections, and lack persistent storage. When building AI agents that run for minutes, real-time multiplayer applications, or dedicated databases, a container platform like Railway, Fly.io, or a dedicated Linux VPS is essential.',
    pricingDetails: {
      freeTier: '$5 trial credit on Railway; Hetzner Cloud VPS starts at ~$4.50/month (€4.00)',
      starterPaid: 'Railway: $5/mo platform fee + pay-as-you-go ($0.000231/GB-hr RAM, $0.000463/vCPU-hr)',
      bandwidth: 'Railway includes 100GB free; Hetzner VPS includes 20 Terabytes of monthly traffic',
      executionLimits: 'Infinite execution time (continuous 24/7 processes, daemon workers, cron jobs)',
    },
    keyFeatures: [
      'Unrestricted Execution Times: AI agents, web scrapers, and data pipelines can run for hours without timeouts',
      'Persistent WebSockets & SSE: Maintain millions of concurrent active TCP connections without drops',
      'Full Docker Support: Run multi-stage Docker builds, install native OS packages, CUDA drivers, and binaries',
      'Predictable Monthly Billing: Eliminate billing shocks from runaway serverless function execution loops',
      'Internal Private Networking: Connect microservices (API, Redis, PostgreSQL) without exposing them to the internet',
    ],
    caveatsAndGotchas: [
      'DevOps Maintenance: Unlike Vercel, on a self-hosted VPS you are responsible for Linux kernel updates, Docker security patches, and backup schedules.',
      'No Built-In Global Edge: VPS servers reside in specific data centers (e.g., Frankfurt, Virginia). You should put Cloudflare in front as a caching proxy for static assets.',
      'Manual Scaling: While Railway scales containers automatically, bare-metal VPS servers require manual vertical upgrades when CPU/RAM thresholds are reached.',
    ],
    configSnippet: {
      filename: 'docker-compose.yml',
      lang: 'yaml',
      code: `version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://app:secret@db:5432/production
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    restart: unless-stopped
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: production

  redis:
    image: redis:7-alpine
    restart: unless-stopped

volumes:
  postgres_data:`,
      explanation:
        'A production Docker Compose stack for deploying a web application with isolated PostgreSQL and Redis services on any VPS or container host.',
    },
    comparisonVsAlternative: {
      alternativeName: 'Serverless (Vercel / Netlify)',
      verdict: 'Use Serverless for frontends and rapid MVPs; use Railway/VPS for heavy backend logic, WebSockets, and AI pipelines.',
      reasons: [
        'A $5/mo VPS gives you 4GB RAM and 20TB bandwidth; the same egress on serverless platforms would cost hundreds of dollars.',
        'AI agents that execute multi-step tool calls routinely exceed the 15-second serverless execution ceiling.',
        'Connecting WebSockets to a dedicated container is simple, stateful, and bulletproof.',
      ],
    },
    faq: [
      {
        q: 'What is Coolify and how does it compare to Railway in 2026/2027?',
        a: 'Coolify is an open-source, self-hosted Heroku/Railway alternative. You install it on a $5/mo Hetzner VPS and get the exact same Git-push-to-deploy experience with zero monthly platform fees.',
      },
      {
        q: 'Can I use WebSockets with Vercel or do I need Railway?',
        a: 'Vercel does not support persistent WebSockets in serverless functions. You should host your WebSocket server (Node.js/Socket.io or FastAPI) on Railway or Render, and connect to it from your Vercel frontend.',
      },
      {
        q: 'Which cloud provider has the cheapest VPS with the highest bandwidth?',
        a: 'Hetzner Cloud is widely recognized as the industry leader in price-to-performance, offering 2 vCPUs, 4GB RAM, and 20TB of traffic for around €4.50/month.',
      },
    ],
  },
];
