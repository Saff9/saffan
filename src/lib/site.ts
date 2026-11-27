/**
 * Site configuration — single source of truth for canonical URL and SEO strings.
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.NEXT_PUBLIC_VERCEL_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
    : '') ||
  'https://saffan-hazel.vercel.app';

export const SITE_URL = rawSiteUrl.replace(/\/$/, '');

export const SITE_NAME = 'Saffan';

/** Primary SERP title — keep under ~60 chars, brand first. */
export const SITE_TITLE = 'Saffan | Full-Stack Web Developer, Next.js & AI Engineer';

/** Primary SERP description — brand + what you offer, high CTR. */
export const SITE_DESCRIPTION =
  'Full-stack web developer & CS student building ultra-fast Next.js websites, high-performance APIs, and autonomous AI agent workflows. Available for freelance and contract projects worldwide.';
