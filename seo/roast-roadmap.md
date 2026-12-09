# SEO Roast Roadmap: bahasgadget.com (2026-12-09)

Verdict: Google can crawl every page, but nothing on them is something GSMArena didn't publish first.

Checked: robots.txt (default-allow, private paths only), sitemap (113 URLs, all 200), unknown URLs return a real 404, every crawler (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot) gets 200, content is in the static HTML (no JS needed), every page has its own canonical (fixed in PR #2). No Search Console or backlink data was available for this audit.

| # | Tier | Issue | Revenue impact | Fix | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | REVENUE | 96 of 99 gadget pages showed the stock line "Smartphone Xiaomi Xiaomi Redmi Watch 6." as meta description and intro, even for watches and tablets | Search snippets looked broken, so few clicks even when the page ranks | Spec summary from the spec table (screen, chipset, RAM, camera, battery, release) for the description and intro; titles "{Gadget}: Spesifikasi Lengkap" | agent | shipped |
| 2 | REVENUE | No H1 on /gadgets, /articles, /reviews, /compare; the homepage H1 was the lead article's title; /rankings said "April 2026 · diperbarui bulanan" | Pages don't state their topic; a stale date claim reads as an abandoned site | H1 on every page, site-level H1 on the homepage, stale month removed | agent | shipped |
| 3 | REVENUE | 9 pages (gadgets, articles, rankings, compare, contact, …) reused the homepage meta description | Google shows the same snippet for different pages | Own description per page | agent | shipped |
| 4 | COMPOUNDING | No structured data anywhere | Articles can't get article rich results; weaker signals for AI answers | Organization + WebSite (homepage), Article (articles), BreadcrumbList (gadgets, articles) | agent | shipped |
| 5 | REVENUE | All 99 gadget pages were spec tables taken from GSMArena, with photos loaded straight from fdn2.gsmarena.com, and 432 spec fields were empty | Google already has the original; duplicate spec pages rarely rank, so the site gets almost no search traffic | Done: all 432 empty fields filled from manufacturer spec pages, with a source per value in `seo/gadget-data-sources.json`, and official manufacturer photos self-hosted. Still to do, per gadget: a 2-3 paragraph verdict and pros/cons, starting with the 10 phones people search most. Price stays empty on purpose; a Shopee button goes in `ctaLinks` instead | editor | specs/photos shipped, verdicts next |
| 6 | REVENUE | Only 3 articles, all about 2025 phones (S25 Ultra, iPhone 16 Pro Max, "Panduan 2025") | No pages for the queries that bring readers: "HP terbaik 3 jutaan", "X vs Y" | Monthly buying guides by price band and comparison articles, each linking to the gadget pages | editor | next |
| 7 | REVENUE | /rankings sorted by rating, but only 4 of 99 gadgets have a rating, and unrated ones were numbered as if ranked | The "ranking" was mostly an arbitrary order | Only rated gadgets get a rank number; the rest are listed under "Belum dinilai redaksi", newest first. Still to do: rate more gadgets | agent + editor | ranking shipped, ratings next |
| 8 | COMPOUNDING | Gadget photos were hotlinked from gsmarena.com | If GSMArena blocked hotlinking, every gadget image would break at once | Official manufacturer photos with the background removed, stored in the site itself (`public/images/gadgets/`, 95 of 99). POCO C81, C81x, C85 and C85x have no clean official photo yet (only celebrity banners), so they show the placeholder until a photo is uploaded | agent | shipped |
| 9 | COMPOUNDING | Category data was wrong: watches (e.g. Redmi Watch 6) were stored as "smartphone" | Wrong filters, wrong rankings | The 6 watches moved to the existing "wearable" category | agent | shipped |
| 10 | COMPOUNDING | Indexing and backlinks unknown: no Search Console or Bing Webmaster data | Can't tell which pages Google indexed or why | Verify the domain in Google Search Console and Bing Webmaster Tools (free), submit /sitemap.xml, check "Pages" after 2 weeks | owner | next |

| 11 | REVENUE | 94 of 99 gadget URLs repeated the brand (`/gadgets/samsung-samsung-galaxy-a07`) | Ugly, keyword-stuffed URLs in search results | Clean slugs, 301 redirects from every old URL (`public/_redirects`) | agent | shipped |

## Fluff (done)
- Breadcrumb now says "Beranda" instead of "Front page".
- Meta descriptions are capped at 160 characters.
- `llms.txt` is generated from the same data as the pages.
- `Host:` line removed from robots.txt.
- Article cover photos are self-hosted instead of hotlinked from Unsplash. They are still stock photos, so replace them with real photos when the articles are rewritten.
