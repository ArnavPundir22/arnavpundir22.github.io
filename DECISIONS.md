# Technical Decisions Log (DECISIONS.md)

Record of technical decisions and architectural choices for Arnav Pundir Portfolio.

---

## 2026-10-18: XML Sitemap Cleanup & Canonical Resumes
- **Decision:** Removed all `#hash` anchor fragment URLs from `sitemap.xml` and added canonical PDF resumes.
- **Context:** Google Search Console returned "Couldn't fetch" on `/sitemap.xml`. While partly due to GSC pending state, `#hash` fragments in sitemaps violate Sitemaps.org & Google Search guidelines.
- **Alternatives Considered:** Keeping only the root URL.
- **Rationale:** Including the 3 verified PDF resumes allows Google to index them directly and award PDF badges in organic search results.

---

## 2026-10-19: Ponytail Dead Code Elimination
- **Decision:** Purged unused `LoadingScreen.jsx` component and dead imports across `App.jsx`, `Hero.jsx`, `Education.jsx`, `Contact.jsx`, and `Footer.jsx`.
- **Context:** Enforcing the Ponytail 7-Rung decision ladder ("The best code is the code you never wrote").
- **Alternatives Considered:** Leaving dead components and imports in place.
- **Rationale:** Eliminates dead bundle weight, avoids unnecessary memory retention, and fixes event listener cleanup in `App.jsx`.

---

## 2026-11-03: Multi-Tier SEO, AEO, and GEO Architecture
- **Decision:** Implemented an interconnected multi-layer discoverability stack comprising:
  1. **Traditional SEO**: Injected geographic microdata (`geo.region: IN-UT`, `geo.placename: Roorkee`, `geo.position: 29.8543;77.8880`, `ICBM: 29.8543, 77.8880`), canonical links, OpenGraph / Twitter Cards, updated XML sitemap timestamps (`2026-11-03`), and Google Image Sitemap entries for 19 WebP assets in `sitemap.xml`.
  2. **Answer Engine Optimization (AEO)**: Injected a syntax-valid 6-node Schema.org JSON-LD Knowledge Graph (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `FAQPage`, `BreadcrumbList`) in `index.html`. Interconnected academic credentials, D-Coders Squad leadership, and cross-platform profile links (`sameAs`).
  3. **Generative Engine Optimization (GEO)**: Authored machine-readable documentation endpoints `/llms.txt` (conforming to the llmstxt.org specification) and `/llms-full.txt` (460+ lines of deep architectural specifications, LaTeX mathematical formulations, and quantitative benchmarks for all 18 engineered systems).
  4. **Data Parity & Accessibility**: Developed an 8-item FAQ data model in `src/data/index.js` rendered via a dark glassmorphic WAI-ARIA accessible accordion in `src/components/About.jsx`, mirroring the Schema.org `FAQPage` and semantic `<noscript>` fallback shell with 100% textual parity.
- **Context:** Modern web traffic and developer discovery are increasingly driven by conversational AI search engines (Perplexity, SearchGPT, Claude, Gemini) alongside traditional web crawlers (Google, Bing). Single-page client applications without structured metadata or non-JS fallbacks risk incomplete indexing.
- **Alternatives Considered:**
  - Relying solely on client-side React rendering: Rejected because non-JS bots, search spiders, and LLM text scrapers cannot execute dynamic lazy-loading script chunks.
  - Basic meta tags without structured data: Rejected because answer engines require explicit semantic entity graphs to generate authoritative factual citations.
  - Decoupled FAQ content across UI and metadata: Rejected because text divergence weakens answer engine confidence scores and breaks automated verification.
- **Rationale:** Establishing unified, verified structured data across UI components, JSON-LD schemas, crawler fallbacks, and machine-readable text files maximizes discoverability across all search paradigms while maintaining zero runtime bloat and adhering to the Ponytail minimalist engineering standard.

---

## 2026-11-03: Complete Elimination of Speculative Claims & .agents/ Git Exclusion
- **Decision:** Removed all mentions, implications, or references to pending intellectual property filings across all repository source code, documentation, data records, and metadata. Strictly framed BioSecure AI as an advanced production-grade biometric attendance system selected for an official COER University pilot run. Added `.agents/` to `.gitignore`.
- **Context:** Technical credibility requires that all published engineering systems and achievements are genuine, accurate, and unencumbered by unverified or speculative claims. Additionally, multi-agent collaboration metadata in `.agents/` serves internal development orchestration and must not pollute public version control or production deployments.
- **Alternatives Considered:**
  - Leaving generic disclaimer language in comments: Rejected because all ungrounded or speculative claims must be completely eliminated across the entire repository.
  - Tracking agent work directories in git: Rejected because agent scratchpads and execution logs are internal development artifacts.
- **Rationale:** Strict adherence to authentic engineering facts reinforces professional credibility with academic institutions, engineering teams, and technical recruiters. Ignoring `.agents/` maintains a clean, production-ready repository tree.

---

## 2026-11-29: Evidence-Backed Portfolio Sync, All-Rounder Resume Addition & Shared `resumeProfiles` Source
- **Decision:** Updated all 4 1-page PDF resumes in `public/Documents/` (naming the primary default `Arnav_Pundir_Resume.pdf`), centralized the 4-item `resumeProfiles` list in `src/data/index.js` for reuse across `Navbar.jsx` and `About.jsx`, replaced broken/parked demo links (`aurameet-88e9.onrender.com` -> `nexusstream-rtc.onrender.com`, `ArnavPundir22/AuraMeet` -> `BaatCheet`, `sevasetu.app` removed, `ZeroLag` wired to `https://zero-lag-utms.vercel.app`), and synchronized verified metrics across `src/data/`, `index.html` (JSON-LD + `<noscript>`), `public/sitemap.xml`, `public/llms.txt`, `public/llms-full.txt`, and `tests/run_e2e_tests.py`.
- **Context:** Audit of local repositories, GitHub Search API, and headless Lighthouse checks showed stale counts (`13 PRs / 5 repos` vs verified `17 merged PRs / 10 external repos`; `1,126+` vs verified `829` enrolled BioSecure AI students across `10` programs and `>98.4%` empirical recognition across `249` test portraits; missing `COER-HMS` 930,631-record ETL & `GlucoTrack AI`), plus HTTP 404/parked external links and duplicated resume dropdown markup across 3 UI blocks.
- **Alternatives Considered:**
  - Duplicating the 4th resume `<a>` block manually across `Navbar.jsx` (desktop & mobile) and `About.jsx`: Rejected under DRY / Ponytail rules in favor of exporting `resumeProfiles` from `src/data/index.js`.
  - Adding `COER-HMS` and `GlucoTrack AI` cards without screenshots to `projects`: Rejected to avoid broken `<img>` fallbacks or synthetic screenshots; surfaced both systems cleanly in `experience` (SparkTech & Institutional Systems), `faqData`, `llms.txt`, and `llms-full.txt` while preserving all 19 verified `.webp` assets.
- **Rationale:** Ensures 100% consistency between resume PDFs, React UI components, structured SEO/GEO graphs, and automated E2E parity checks without bloating the bundle or introducing unverified claims.


---

## 2026-12-06: Host Animated Gmail Signature Avatar in `public/images/avatar-animated.gif`
- **Decision:** Added `public/images/avatar-animated.gif` as a standalone static asset in `public/images/` without modifying `src/` React components, `public/logo.png`, or `public/sitemap.xml`.
- **Context:** Gmail strips CSS `@keyframes` and SVG scripts, and direct image uploads can flatten multi-frame GIFs. Hosting the animated GIF on the portfolio's GitHub Pages domain ensures reliable animation delivery across Gmail clients.
- **Alternatives Considered:**
  - Replacing `public/logo.png` globally or importing the GIF inside `src/`: Rejected under YAGNI and `CONSTRAINTS.md` to avoid unintended portfolio UI or favicon changes.
- **Rationale:** Zero bundle impact on Vite build, preserves all SEO/AEO parity rules, and exposes a stable HTTPS URL (`https://arnavpundir22.github.io/images/avatar-animated.gif`).
