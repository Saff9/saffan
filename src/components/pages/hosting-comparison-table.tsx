'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  ArrowRight,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { HostingPlatform } from '@/lib/content/types';

interface Props {
  platforms: HostingPlatform[];
}

const USE_CASE_FILTERS = [
  { id: 'all', label: 'All Platforms (2026/2027)' },
  { id: 'nextjs', label: 'Next.js & Frontend' },
  { id: 'backend', label: 'Python & FastAPI' },
  { id: 'ai-gpu', label: 'AI Agents & GPUs' },
  { id: 'docker', label: 'Docker & VPS ($5/mo)' },
  { id: 'database', label: 'Databases & BaaS' },
  { id: 'cost', label: 'Zero Egress / Lowest Cost' },
] as const;

export function HostingComparisonTable({ platforms }: Props) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredPlatforms = useMemo(() => {
    return platforms.filter((p) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'nextjs') return p.id === 'vercel' || p.id === 'cloudflare' || p.id === 'netlify';
      if (activeFilter === 'backend') return p.id === 'render' || p.id === 'vps-railway' || p.id === 'coolify-hetzner';
      if (activeFilter === 'ai-gpu') return p.id === 'ai-agents-gpu' || p.id === 'vps-railway' || p.id === 'render';
      if (activeFilter === 'docker') return p.id === 'coolify-hetzner' || p.id === 'vps-railway' || p.id === 'render';
      if (activeFilter === 'database') return p.id === 'supabase-db' || p.id === 'coolify-hetzner';
      if (activeFilter === 'cost') return p.id === 'cloudflare' || p.id === 'coolify-hetzner' || p.id === 'render';
      return true;
    });
  }, [platforms, activeFilter]);

  return (
    <div className="space-y-8">
      {/* ── Category Filter Bar ──────────────────────────────────── */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4"
        style={{ borderColor: 'var(--ink-12)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          {USE_CASE_FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'border-[1.5px] border-[var(--accent)] bg-[rgba(223,94,75,0.08)] text-accent shadow-xs font-semibold'
                    : 'border border-[var(--ink-14)] bg-[var(--paper)] text-ink-soft hover:border-[var(--accent)]/50 hover:text-ink'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <span className="label text-[11px] text-ink-soft shrink-0">
          Showing {filteredPlatforms.length} of {platforms.length} platforms
        </span>
      </div>

      {/* ── Platform Comparison Cards Grid ───────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredPlatforms.map((platform, i) => (
            <motion.div
              key={platform.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="paper-soft group flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-lg hover:-translate-y-0.5"
              style={{ borderColor: 'var(--ink-14)' }}
            >
              <div>
                {/* Header Badge & Cold Start */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="chip text-[10px] font-semibold text-accent border-[var(--accent)]/30 bg-[rgba(223,94,75,0.06)]">
                    {platform.badge}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[11px] text-ink-soft flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--paper-2)] border border-[var(--ink-10)]">
                    <Clock className="h-3 w-3 text-accent shrink-0" />
                    <span>{platform.coldStartTime}</span>
                  </span>
                </div>

                {/* Name */}
                <h3 className="sans text-xl sm:text-2xl font-bold text-ink group-hover:text-accent transition-colors">
                  {platform.name}
                </h3>
                <p className="prose text-xs text-ink-soft mt-1 leading-relaxed min-h-[34px]">
                  {platform.bestFor}
                </p>

                {/* Specs Matrix */}
                <div
                  className="mt-4 space-y-2 rounded-xl p-3.5 border bg-[var(--paper-2)]/60"
                  style={{ borderColor: 'var(--ink-10)' }}
                >
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-ink-soft shrink-0">Free Tier</span>
                    <span
                      className="font-medium text-ink text-right truncate max-w-[170px]"
                      title={platform.pricingFreeTier}
                    >
                      {platform.pricingFreeTier}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-ink-soft shrink-0">Paid Starter</span>
                    <span className="font-medium text-ink text-right">{platform.pricingPaidTier}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-ink-soft shrink-0">Docker Support</span>
                    <span className="flex items-center gap-1 font-medium text-ink">
                      {platform.dockerSupport ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-ink-soft/40" />
                      )}
                      {platform.dockerSupport ? 'Supported' : 'No'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-ink-soft shrink-0">WebSockets</span>
                    <span className="flex items-center gap-1 font-medium text-ink">
                      {platform.webSocketsSupport ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-ink-soft/40" />
                      )}
                      {platform.webSocketsSupport ? 'Supported' : 'No (Timeouts)'}
                    </span>
                  </div>
                </div>

                {/* Key Advantages */}
                <div className="mt-4">
                  <p className="label-accent text-[10px] uppercase tracking-wider font-semibold mb-2 block">
                    Key Strengths
                  </p>
                  <ul className="space-y-1.5">
                    {platform.keyPros.slice(0, 2).map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-ink/90 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Link to Full Guide */}
              <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--ink-10)' }}>
                <Link
                  href={`/hosting/${platform.guideSlug}`}
                  className="btn-outline w-full justify-center text-xs py-2.5 font-medium flex items-center gap-1.5 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all duration-200"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
