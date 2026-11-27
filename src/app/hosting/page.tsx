import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { Reveal } from '@/components/reveal';
import { HostingComparisonTable } from '@/components/pages/hosting-comparison-table';
import { HOSTING_PLATFORMS, HOSTING_GUIDES } from '@/lib/portfolio-data';
import { SITE_URL } from '@/lib/site';
import { ArrowRight, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Hosting & Cloud Deployment Guides (2026/2027) | Saffan',
  },
  description:
    'Verified 2026/2027 cloud deployment guides, benchmarks, and architectural cost comparisons for Vercel, Render, Cloudflare Pages, Netlify, Coolify on Hetzner, and AI Agent GPU clouds. Eliminate cold starts, bypass serverless timeouts, and slash cloud bills.',
  keywords: [
    'hosting guides 2026',
    'cloud deployment 2027',
    'Vercel deployment guide',
    'Render FastAPI deployment',
    'AI agent hosting 2026',
    'Modal vs RunPod vs Railway',
    'Coolify on Hetzner VPS',
    'Cloudflare Pages vs Vercel 2026',
    'Netlify vs Vercel comparison 2027',
    'Render free tier cold start fix',
    'Supabase serverless connection pooling',
    'Docker VPS hosting Coolify',
    'Next.js deployment options 2026 2027',
    'zero egress cloud hosting',
    'Saffan hosting tutorials',
  ],
  alternates: {
    canonical: `${SITE_URL}/hosting`,
  },
  openGraph: {
    title: 'Hosting & Cloud Deployment Guides (2026/2027) | Saffan',
    description:
      'Verified deployment blueprints, cost breakdowns, and technical comparisons for Vercel, Render, Cloudflare, Netlify, Coolify, and AI GPU clouds.',
    url: `${SITE_URL}/hosting`,
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: 'Hosting & Deployment Knowledge Base 2026-2027',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hosting & Cloud Deployment Guides (2026/2027) | Saffan',
    description:
      'Verified deployment blueprints, cost breakdowns, and technical comparisons for Vercel, Render, Cloudflare, Netlify, Coolify, and AI GPU clouds.',
    images: [`${SITE_URL}/twitter-image`],
  },
};

export default function HostingHubPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Hosting', item: `${SITE_URL}/hosting` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Which platform is best for hosting a Next.js App Router website in 2026 and 2027?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Vercel remains the first-party standard for Next.js App Router, Server Components, Streaming, and ISR. For high-bandwidth websites seeking $0 egress bandwidth bills, Cloudflare Pages using OpenNext / next-on-pages is the premier cost-saving alternative.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I host autonomous AI agents that run longer than 60 seconds?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Standard serverless functions on Vercel and Netlify terminate connections after 15 to 60 seconds. To host multi-step autonomous AI agents (LangGraph, CrewAI, AutoGen) or local vLLM models, use Modal, RunPod, or a dedicated container host like Railway or a Hetzner VPS with Docker.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I fix Render free tier sleeping and cold starts?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Render free tier web services spin down after 15 minutes of inactivity and take 40-50 seconds to wake up. You can keep them awake using a free external HTTP ping tool like UptimeRobot to probe a /healthz endpoint every 10 minutes, or upgrade to Render’s $7/month Starter plan for guaranteed zero cold starts.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the cheapest way to host full-stack apps and databases in 2026/2027?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Install the open-source Coolify PaaS on a €4.50/month ($5/mo) Hetzner Cloud VPS. You can host 15+ Next.js frontends, FastAPI backends, and PostgreSQL databases with automated SSL and 20TB of free bandwidth, saving hundreds compared to SaaS seat pricing.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why choose Cloudflare Pages over Vercel or AWS in 2026/2027?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Cloudflare never charges for outbound data transfer (egress bandwidth) and runs across 330+ edge data centers in lightweight V8 isolates with sub-5ms cold starts. Applications serving heavy video, images, or global traffic save substantial amounts on Cloudflare compared to traditional cloud providers.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div>
        <PageHeader
          eyebrow="Cloud Architecture"
          title="Hosting & Deployment Hub"
          subtitle="Battle-tested deployment blueprints, cold-start mitigation, and realistic cost comparisons across Vercel, Render, Cloudflare, Netlify, and Docker VPS."
        />

        <div className="px-6 pb-20 sm:px-10">
          {/* ── Interactive Platform Matrix ────────────────────────── */}
          <Reveal>
            <HostingComparisonTable platforms={HOSTING_PLATFORMS} />
          </Reveal>

          {/* ── Deep-Dive Technical Guides ─────────────────────────── */}
          <section className="section mt-16" aria-label="Hosting Guides">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                  <p className="label-accent">Verified Blueprints</p>
                  <h2 className="hand mt-2 text-3xl sm:text-4xl lg:text-5xl font-medium text-ink">
                    platform deployment guides.
                  </h2>
                </div>
                <p className="prose text-xs text-ink-soft max-w-sm sm:text-right">
                  Detailed step-by-step documentation with production configuration files and benchmark analysis.
                </p>
              </div>
            </Reveal>

            <div className="border-t" style={{ borderColor: 'var(--ink-12)' }}>
              {HOSTING_GUIDES.map((guide, i) => (
                <Reveal key={guide.slug} delay={i * 0.05}>
                  <Link
                    href={`/hosting/${guide.slug}`}
                    className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-3 border-b py-6 text-left transition-colors hover:bg-[var(--accent-04)] px-3 rounded-xl"
                    style={{ borderColor: 'var(--ink-12)' }}
                  >
                    <div className="col-span-12 sm:col-span-2">
                      <span className="chip text-[11px] font-semibold text-accent border-[var(--accent)]/30">
                        {guide.platform}
                      </span>
                      <p className="sans mt-1.5 text-xs text-ink-soft flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {guide.readTime}
                      </p>
                    </div>

                    <div className="col-span-12 sm:col-span-8">
                      <h3 className="sans text-xl font-semibold text-ink transition-colors group-hover:text-accent sm:text-2xl">
                        {guide.title}
                      </h3>
                      <p className="prose mt-1 text-sm text-ink-soft leading-relaxed line-clamp-2">
                        {guide.dek}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {guide.tags.map((t) => (
                          <span key={t} className="chip text-[10px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-12 sm:col-span-2 flex items-center justify-end">
                      <span className="sans text-xs font-semibold text-accent inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Read guide <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ── FAQ Section for Search Snippets ────────────────────── */}
          <section className="section mt-16" aria-label="Hosting Frequently Asked Questions">
            <Reveal>
              <div className="relative">
                <span
                  className="tape hidden sm:block"
                  style={{ top: '-14px', left: '20px' }}
                  aria-hidden="true"
                />
                <p className="label-accent">Search FAQs</p>
                <h2 className="hand mt-2 text-3xl sm:text-4xl font-medium text-ink">
                  frequently asked hosting questions.
                </h2>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                {
                  q: 'Why not host everything on Vercel?',
                  a: 'Vercel is peerless for Next.js frontends, but its 15s to 60s serverless timeout makes it unsuitable for long AI completions, web scrapers, or persistent WebSockets. For those workloads, a container host like Render, Railway, or a VPS is necessary.',
                },
                {
                  q: 'How does Cloudflare achieve zero egress fees?',
                  a: 'Cloudflare operates its own private global optical transit fiber network across 330+ cities, allowing it to absorb data transfer costs where AWS and Google Cloud charge high bandwidth markups.',
                },
                {
                  q: 'When should I switch from Render free tier to a $7 Starter plan?',
                  a: 'The moment you launch to real users. Render’s free tier spins down after 15 minutes of inactivity and takes 40-50 seconds to boot up. The $7/mo Starter plan guarantees 0ms cold starts 24/7.',
                },
                {
                  q: 'Can I connect custom domains and SSL for free on all these platforms?',
                  a: 'Yes. Vercel, Render, Cloudflare, and Netlify all support automated Let’s Encrypt SSL certificates and custom apex/subdomain routing at zero additional cost.',
                },
              ].map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.05}>
                  <div
                    className="paper-soft rounded-2xl border p-6 transition-all hover:border-[var(--accent)]"
                    style={{ borderColor: 'var(--ink-14)' }}
                  >
                    <h3 className="sans text-base font-semibold text-ink">{item.q}</h3>
                    <p className="prose text-xs text-ink-soft mt-2 leading-relaxed">{item.a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ── CTA Crosslink ──────────────────────────────────────── */}
          <Reveal delay={0.15}>
            <section
              className="section mt-16"
              style={{ borderTop: '2px solid var(--accent-40)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="sans text-lg font-semibold text-ink">Need custom deployment or architecture advice?</h3>
                  <p className="sans text-sm text-ink-soft mt-1">
                    I configure production CI/CD pipelines, Docker environments, and high-performance cloud infrastructure.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/connect" className="btn-ink">
                    Discuss Your Architecture <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                  <Link href="/services" className="btn-outline">
                    View Services &amp; Packages <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </>
  );
}
