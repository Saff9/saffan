import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PageHeader } from '@/components/page-header';
import { Reveal } from '@/components/reveal';
import { CodeBlock } from '@/components/shared/code-block';
import { CopyButton } from '@/components/shared/copy-button';
import { ReadingProgressBar } from '@/components/pages/reading-progress-bar';
import { HOSTING_GUIDES, PERSONAL_INFO } from '@/lib/portfolio-data';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import {
  ArrowRight,
  ArrowLeft,
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Send,
  DollarSign,
  FileCode2,
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return HOSTING_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = HOSTING_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return {
      title: 'Hosting Guide Not Found',
    };
  }

  const url = `${SITE_URL}/hosting/${guide.slug}`;

  return {
    title: { absolute: `${guide.title} | Saffan` },
    description: guide.dek,
    keywords: [
      ...guide.tags,
      `${guide.platform} deployment`,
      `${guide.platform} hosting guide`,
      'cloud deployment',
      'web hosting tutorials',
      'Saffan hosting guide',
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: guide.title,
      description: guide.dek,
      url,
      type: 'article',
      publishedTime: guide.lastUpdated,
      authors: ['Saffan'],
      tags: guide.tags,
      siteName: SITE_NAME,
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.dek,
    },
  };
}

export default async function HostingDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = HOSTING_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const otherGuides = HOSTING_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 2);
  const guideUrl = `${SITE_URL}/hosting/${guide.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: guide.title,
    description: guide.dek,
    datePublished: guide.lastUpdated,
    dateModified: guide.lastUpdated,
    author: {
      '@type': 'Person',
      name: 'Saffan',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      name: 'Saffan',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': guideUrl,
    },
    keywords: guide.tags.join(', '),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Hosting', item: `${SITE_URL}/hosting` },
      { '@type': 'ListItem', position: 3, name: guide.platform, item: guideUrl },
    ],
  };

  return (
    <>
      <ReadingProgressBar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div>
        <PageHeader
          eyebrow={`Hosting Guide · ${guide.platform}`}
          title={guide.title}
          subtitle={guide.dek}
          showBack
          backHref="/hosting"
        />

        {/* ── Meta strip ─────────────────────────────────────────── */}
        <div className="px-6 pb-6 sm:px-10">
          <Reveal>
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-y py-3.5"
              style={{ borderColor: 'var(--ink-12)' }}
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-soft">
                <span className="label font-mono flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  Verified: {guide.lastUpdated}
                </span>
                <span className="text-ink-soft/40" aria-hidden="true">·</span>
                <span className="label flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  {guide.readTime} read
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {guide.tags.map((t) => (
                  <span key={t} className="chip text-[11px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── Content Body ───────────────────────────────────────── */}
        <article className="section px-6 sm:px-10" aria-label={guide.title}>
          <div className="mx-auto max-w-3xl space-y-12">
            {/* Architecture Summary */}
            <Reveal>
              <div>
                <span className="label-accent">Overview &amp; Architecture</span>
                <h2 className="sans text-2xl font-bold text-ink sm:text-3xl mt-1 mb-4">
                  Why and how we use {guide.platform}
                </h2>
                <p className="prose text-base sm:text-lg leading-relaxed text-ink/90">
                  {guide.summary}
                </p>
              </div>
            </Reveal>

            {/* Pricing Matrix */}
            <Reveal delay={0.05}>
              <div
                className="paper-soft rounded-2xl border p-6 sm:p-8"
                style={{ borderColor: 'var(--ink-14)' }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="h-5 w-5 text-accent" />
                  <h3 className="sans text-lg font-semibold text-ink">
                    Verified Pricing &amp; Resource Allowances
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--ink-10)] bg-[var(--paper)] p-4">
                    <span className="label text-[10px] text-ink-soft uppercase">Free Tier</span>
                    <p className="sans text-sm font-medium text-ink mt-1">
                      {guide.pricingDetails.freeTier}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--ink-10)] bg-[var(--paper)] p-4">
                    <span className="label text-[10px] text-ink-soft uppercase">Starter Paid Tier</span>
                    <p className="sans text-sm font-medium text-ink mt-1">
                      {guide.pricingDetails.starterPaid}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--ink-10)] bg-[var(--paper)] p-4">
                    <span className="label text-[10px] text-ink-soft uppercase">Bandwidth Quota</span>
                    <p className="sans text-sm font-medium text-ink mt-1">
                      {guide.pricingDetails.bandwidth}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[var(--ink-10)] bg-[var(--paper)] p-4">
                    <span className="label text-[10px] text-ink-soft uppercase">Execution Constraints</span>
                    <p className="sans text-sm font-medium text-ink mt-1">
                      {guide.pricingDetails.executionLimits}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Key Advantages */}
            <Reveal delay={0.08}>
              <div>
                <span className="label-accent">Core Strengths</span>
                <h2 className="sans text-xl font-bold text-ink sm:text-2xl mt-1 mb-4">
                  Key Production Capabilities
                </h2>
                <ul className="space-y-3">
                  {guide.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 h-4 w-4 text-accent shrink-0" />
                      <span className="sans text-sm sm:text-base text-ink leading-relaxed">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Critical Gotchas & Caveats */}
            <Reveal delay={0.1}>
              <div
                className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 mb-3 text-amber-700 dark:text-amber-400">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="sans text-lg font-semibold">
                    Known Gotchas, Cold Starts &amp; Constraints
                  </h3>
                </div>
                <div className="space-y-3">
                  {guide.caveatsAndGotchas.map((gotcha, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0" />
                      <p className="prose text-xs sm:text-sm text-ink-soft leading-relaxed">
                        {gotcha}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Production Configuration File */}
            <Reveal delay={0.12}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileCode2 className="h-4 w-4 text-accent" />
                    <span className="label-accent">Verified Configuration</span>
                  </div>
                  <span className="font-mono text-xs text-ink-soft">
                    {guide.configSnippet.filename}
                  </span>
                </div>
                <h3 className="sans text-xl font-semibold text-ink mb-3">
                  Production Blueprint: {guide.configSnippet.filename}
                </h3>
                <CodeBlock
                  code={guide.configSnippet.code}
                  lang={guide.configSnippet.lang}
                  dimComments
                />
                <p className="prose text-xs text-ink-soft mt-3 italic leading-relaxed">
                  💡 {guide.configSnippet.explanation}
                </p>
              </div>
            </Reveal>

            {/* Head-to-Head Comparison */}
            <Reveal delay={0.14}>
              <div
                className="paper-soft rounded-2xl border p-6 sm:p-8"
                style={{ borderColor: 'var(--ink-14)' }}
              >
                <span className="label-accent">Head-to-Head Evaluation</span>
                <h3 className="sans text-xl font-semibold text-ink mt-1 mb-2">
                  {guide.platform} vs {guide.comparisonVsAlternative.alternativeName}
                </h3>
                <p className="prose text-sm text-ink-soft leading-relaxed mb-4">
                  <strong className="text-ink">The Verdict: </strong>
                  {guide.comparisonVsAlternative.verdict}
                </p>
                <ul className="space-y-2">
                  {guide.comparisonVsAlternative.reasons.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Frequently Asked Questions */}
            <Reveal delay={0.16}>
              <div>
                <span className="label-accent">FAQ</span>
                <h3 className="sans text-2xl font-bold text-ink mt-1 mb-4">
                  Common Questions about {guide.platform}
                </h3>
                <div className="space-y-4">
                  {guide.faq.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--ink-12)] p-4 sm:p-5"
                    >
                      <h4 className="sans text-sm sm:text-base font-semibold text-ink">
                        {item.q}
                      </h4>
                      <p className="prose text-xs sm:text-sm text-ink-soft mt-1.5 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Share and Author */}
            <Reveal delay={0.18}>
              <div
                className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
                style={{ borderColor: 'var(--ink-12)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="label">Share this guide:</span>
                  <CopyButton
                    text={guideUrl}
                    label="copy link"
                    copiedLabel="link copied!"
                    className="btn-outline text-xs py-1.5 px-3"
                  />
                </div>
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(guideUrl)}&text=${encodeURIComponent(guide.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs inline-flex items-center gap-1.5"
                >
                  <Send className="h-3.5 w-3.5" /> Share on Telegram
                </a>
              </div>
            </Reveal>

            {/* Author Box */}
            <Reveal delay={0.2}>
              <div
                className="paper-soft relative rounded-2xl border p-6 sm:p-8"
                style={{ borderColor: 'var(--ink-14)' }}
              >
                <span
                  className="tape hidden sm:block"
                  style={{ top: '-12px', left: '24px' }}
                  aria-hidden="true"
                />
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <div>
                    <span className="label-accent">Written &amp; Benchmarked by</span>
                    <h3 className="hand mt-1 text-2xl sm:text-3xl text-ink font-semibold">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="prose text-sm text-ink-soft mt-1 leading-relaxed max-w-md">
                      Computer Science student &amp; full-stack engineer. Building scalable Next.js interfaces, FastAPI services, and production deployment pipelines.
                    </p>
                  </div>
                  <div className="flex sm:flex-col gap-2 shrink-0">
                    <Link href="/connect" className="btn-ink text-xs whitespace-nowrap text-center">
                      Hire / Inquire <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </Link>
                    <Link href="/hosting" className="btn-outline text-xs whitespace-nowrap text-center">
                      All Hosting Guides
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </article>

        {/* ── Related Guides ─────────────────────────────────────── */}
        <section className="section px-6 sm:px-10" aria-label="Related Hosting Guides">
          <Reveal>
            <div className="flex items-center justify-between mb-4">
              <p className="label-accent">Continue Exploring Hosting Guides</p>
              <Link href="/hosting" className="text-xs text-accent hover:underline inline-flex items-center gap-1">
                All cloud platforms <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="border-t" style={{ borderColor: 'rgba(44,44,44,0.12)' }}>
              {otherGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/hosting/${g.slug}`}
                  className="group grid w-full grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b py-5 text-left transition-colors hover:bg-[rgba(223,94,75,0.04)] px-2 rounded-lg"
                  style={{ borderColor: 'rgba(44,44,44,0.12)' }}
                >
                  <span className="col-span-12 label sm:col-span-2 text-ink-soft">
                    {g.platform}
                  </span>
                  <div className="col-span-12 sm:col-span-9">
                    <h3 className="sans text-lg font-semibold text-ink transition-colors group-hover:text-accent sm:text-xl">
                      {g.title}
                    </h3>
                    <p className="prose mt-1 text-sm line-clamp-1">{g.dek}</p>
                  </div>
                  <span className="col-span-12 flex items-center justify-end sm:col-span-1">
                    <ArrowRight
                      className="h-4 w-4 text-ink-soft transition-all group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link href="/hosting" className="btn-outline text-xs">
                <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Back to Hosting Hub
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
