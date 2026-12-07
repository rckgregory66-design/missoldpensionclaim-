# Technical SEO report

Site: https://missoldpensionclaim.co.uk  
Date: 2026-12-07  
Method: crawl of the production build served locally (`next start`, server-rendered HTML) plus live HTTP checks. No traffic, ranking or search-volume data was available, so none is quoted.

- Host: Cloudflare Workers (Worker missoldpensionclaim), Workers Builds from main: `npx opennextjs-cloudflare build`, then `npx wrangler deploy`.
- next.config.ts: trailingSlash, www to apex 308, three consolidation redirects.
- robots.txt names search and AI crawlers; sitemap.xml lists 79 URLs; llms.txt present; IndexNow key files in public/.
- Unknown URLs: 308 to the trailing-slash form, then 404 with the new not-found page.
