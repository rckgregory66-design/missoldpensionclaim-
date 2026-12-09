# Website Growth Master Prompt v3.0: missoldpensionclaim.co.uk

Re-run 9 Dec 2026 (replaces the short 8 Dec note; that run's CETV title and ETV FAQ stay). Sources: live raw HTML, repo `missoldpensionclaim-` at a4eba5f, DataForSEO Labs Google UK ranked keywords (83 keywords, 9 Dec 2026).

## Part 1: Website information
| Item | Value |
|---|---|
| Business | Mis-sold pension claims; content reviewed by a named SRA-regulated solicitor (AuthorBox) |
| Market | United Kingdom |
| Revenue action | Make-a-claim / contact forms |
| Stack | Next.js 16 on Cloudflare via OpenNext (`wrangler.toml`), 88 static pages |
| Content | 79 sitemap URLs: claim types, scheme-specific transfer pages (NHS, teachers, police, armed forces, civil service, LGPS, BSPS), 7 comparison pages, FAQs, calculators, templates |

## Part 2: Commercial strategy
Money is in DB / final-salary transfer claims. The informational explainers (DB vs DC, CETV) carry the volume and feed the claims pages through related-guide links. The site is now limited less by on-page work than by authority and by internal competition between near-duplicate claim pages.

## Part 3: Research findings
**Technical:** Next static pages with own title, canonical (trailing slash), one H1, Article/FAQ/HowTo/LegalService/Person schema. robots.txt explicitly allows search and AI crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot, GPTBot, ClaudeBot, Google-Extended). sitemap 79 URLs, llms.txt 200, 404 works. Two legacy routes (/pension-transfer-claim/, /final-salary-pension-transfer-claim/) already 308 to their plural pages.

**Content depth:** every page checked is 4,200–7,500 words with TL;DR, comparison table and a named solicitor reviewer. The reviewer box says "Last reviewed: June 2025", which is 18 months old for YMYL pages.

**Rankings (DataForSEO UK, top 25 of 83 by volume):**
| Cluster | Vol/mo (each variant) | Positions | URL |
|---|---|---|---|
| defined benefit vs defined contribution (9 variants) | 1,300 | 55–70 | /compare/defined-benefit-vs-defined-contribution/ |
| db vs dc pension / difference between DB and DC (7 variants) | 260 | 56–73 | same |
| enhanced transfer value | 1,000 | 71 | /what-is-a-cash-equivalent-transfer-value/ |
| cetv / cetv meaning | 880 / 260 | 54 / 43 | /what-is-a-cash-equivalent-transfer-value/ |
| tvas | 390 | 17 | /pension-transfer-value-analysis/ (SERP mostly unrelated) |
| db pension transfer / defined benefit pension transfer(s) / pension transfer from defined benefit | 260 each | 51–74 | /defined-benefit-pension-transfer-claims/ |

**Cannibalisation:** four live claim pages target the same DB-transfer intent: /defined-benefit-pension-transfer-claims/ (5,800 words, title "Defined Benefit Pension Transfer Claims | Final Salary"), /final-salary-pension-claims/ (4,960, "Final Salary Pension Transfer Claims"), /pension-transfer-claims/ (4,240), /occupational-pension-transfer-claims/ (5,090). Two of them used "Final Salary" in the title.

## Part 4: The 13 phases
1. **Audit.** Above. Repo clean, no open PRs.
2. **Accuracy and trust.** Owner/solicitor item: re-review the pension pages and update "Last reviewed" honestly (do not change the date without a review). Keep FCA COBS 19 references current (DB transfer advice rules, contingent charging ban from Oct 2020).
3. **Intent and competitors.** DB vs DC SERP is led by consumer-finance and government guidance sites; next run pulls the UK top 10 and notes word count, tables, and calculators.
4. **AI search / GEO.** TL;DR blocks and FAQ schema on every page; robots already welcomes AI crawlers. No action needed.
5. **Architecture.** Related-guides clusters in `lib/related.ts` already tie explainers to claim pages; DB vs DC is linked sitewide from the footer.
6. **Answer optimisation.** Explainers open with a TL;DR. ETV has an FAQ answer; a full ETV section needs solicitor sign-off (regulatory history).
7. **Information gain.** The compensation calculator and letter templates are unique. Next: a worked DB-transfer redress example using the FCA's published redress methodology (owner sign-off).
8. **Structured data.** LegalService + Person + EducationalOccupationalCredential present. No change.
9. **Technical.** Sound. No change.
10. **Authority.** This is the binding constraint. Owner: get the reviewing solicitor's firm to link to the site, and pursue pension-forum and BSPS-community mentions; no paid links.
11. **Conversion.** Forms on every page. No change.
12. **QA.** `next build` (88 pages) and `tsc` pass.
13. **Measurement.** Track the five clusters above monthly; target DB vs DC into top 30 and the DB-transfer cluster to a single ranking URL within 90 days.

## Part 5: Preventing analysis paralysis
On-page is already thorough. This run makes one de-duplication change; the bigger fixes (merging pages, re-review) need owner decisions.

## Part A: Opportunity summary
~12,000/mo DB-vs-DC searches at positions 55–70 and a 1,000/mo ETV query at 71. The site is authority-bound and splitting its DB-transfer signals across four pages.

## Part B: Priority opportunities
| Priority | Opportunity | Status |
|---|---|---|
| P0 | Separate DB page from final-salary page in titles: DB page → "DB Pension Transfer Claims \| Defined Benefit Transfers" (uses the "db pension transfer" query; "Final Salary" left to the final-salary page) | Done |
| P0 | Consolidate the four DB-transfer pages to one pillar + scheme pages (301s) | Owner decision (redirects / content removal) |
| P1 | Solicitor re-review; real "Last reviewed" dates | Owner |
| P1 | ETV section on the CETV page (regulatory history) | Next run, with solicitor sign-off |
| P2 | Authority outreach | Owner |

## Part C: Customised Claude Code master prompt
> Repo `rckgregory66-design/missoldpensionclaim-` (Next.js 16 on Cloudflare via OpenNext). Pull main; check open PRs. Goal: one strong URL per intent and more authority for the DB vs DC explainer. Rules: every regulatory or legal statement must cite FCA/FOS/FSCS/TPR or legislation; do not change "Last reviewed" without a real review; do not delete pages or add redirects without owner approval. Steps: (1) Search Console: which of the four DB-transfer pages gets impressions for "db pension transfer" and "final salary pension transfer claim"; (2) with approval, choose the pillar, merge unique sections into it, 301 the others, update `lib/related.ts` and the sitemap; (3) with solicitor sign-off, add an "Enhanced transfer values" H2 to the CETV page; (4) `npx tsc --noEmit` and `npm run build`; check raw HTML; ship via PR; verify live; IndexNow.

## Part D: Execution sequence
1. This run: DB page title split from final-salary (shipped).
2. Owner: consolidation decision; solicitor re-review.
3. Next run: merge + 301s (if approved), ETV section, competitor pull.
4. 90-day review.
