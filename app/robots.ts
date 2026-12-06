import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Policy matches the already-refreshed sites: search indexing, AI search,
  // user-requested retrieval and model-training crawlers are all allowed.
  // Groups are split by purpose so one policy can be changed later without
  // touching the others. The rules are currently identical in every group.
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot'],
        allow: '/',
      },
      {
        userAgent: ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot'],
        allow: '/',
      },
      {
        userAgent: ['ChatGPT-User', 'Perplexity-User', 'Claude-User'],
        allow: '/',
      },
      {
        userAgent: [
          'GPTBot',
          'ClaudeBot',
          'Google-Extended',
          'Applebot-Extended',
          'CCBot',
        ],
        allow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://missoldpensionclaim.co.uk/sitemap.xml',
  }
}
