# Arnav Pundir — AI & Full Stack Systems Engineer

> **Portfolio & Technical Architecture Specification**  
> Competitive Coding Lead at **D-Coders Squad** | B.Tech Computer Science & Engineering, **COER University** (Roorkee, Uttarakhand, India)  
> Live Portfolio: [https://arnavpundir22.github.io/](https://arnavpundir22.github.io/)  
> Machine-Readable Context: [`/llms.txt`](https://arnavpundir22.github.io/llms.txt) | [`/llms-full.txt`](https://arnavpundir22.github.io/llms-full.txt)

---

## Executive Overview

This repository houses the production codebase, responsive client application, structured knowledge graph, and deep-context machine-readable documentation for **Arnav Pundir's** portfolio. The platform showcases 18+ high-performance software systems spanning real-time computer vision, local-first reactive architectures, low-latency WebRTC media pipelines, and algorithmic optimization.

Engineered with modern frontend standards (React 19, Vite, Tailwind CSS, Framer Motion), this site adheres strictly to pragmatic senior development paradigms (Ponytail ruleset, YAGNI, zero bloat, native web APIs) and features an industry-leading multi-tiered optimization engine for traditional search engines (SEO), conversational answer engines (AEO), and generative AI models (GEO).

---

## Core Architecture & Engineering Capabilities

1. **Real-Time Computer Vision & Edge AI**
   - Biometric face verification using 512-dimensional ArcFace deep feature embeddings mapped onto a unit hypersphere ($\|\mathbf{x}\|_2 = 1$).
   - Vectorized CPU BLAS dot-product similarity matching executing in $< 1.0\text{ ms}$ across 829 enrolled student templates (`10` programs, `1,000+` logs, $>98.4\%$ accuracy on `249` test portraits at $\cos \ge 0.40$).
   - 3D head pose estimation gating ($|\text{Yaw}| \le 25^\circ, |\text{Pitch}| \le 20^\circ$) coupled with an Exponentially Weighted Moving Average (EWMA, $\alpha = 0.30$) template aging engine to mitigate biometric drift.
   - 308 unit tests passing alongside a 3,000-op concurrency stress benchmark (`0.82–1.10s`, 0 errors), plus a dual-gate 30 FPS hostel curfew extension.

2. **Local-First Reactive Synchronization & Offline Data State**
   - Zero-latency client mutation architectures utilizing RxDB and client-side IndexedDB persistence.
   - Lamport logical clock conflict-free ordering with event-driven Supabase WebSocket replication.
   - Multi-modal task parsing combining camera feeds with Google Gemini Vision APIs for automated task extraction.

3. **Low-Latency WebRTC & Media Streaming Systems**
   - Peer-to-peer mesh WebRTC streaming architectures maintaining sub-150ms glass-to-glass latency.
   - Ephemeral in-memory Redis session signaling with zero-logging lifecycle guarantees ($\text{TTL} \to 0$ upon room termination).
   - Real-time client-side gesture recognition powered by 60 Hz MediaPipe hand landmark tracking for touchless meeting interaction.

4. **Algorithmic Optimization & High-Scale Systems**
   - LeetCode Top 15.6% rating (1,675+ contest rating, 300+ problems solved).
   - Global Rank #70 in the National Summer of Code (NSoC '26) among thousands of competing collegiate engineers.
   - Accepted contributor for GirlScript Summer of Code (GSSoC '26) across distributed systems and machine learning modules.

---

## Multi-Tier SEO, AEO & GEO Architecture

The platform implements an advanced discoverability engine designed to serve human visitors, traditional web crawlers, AI retrieval engines, and Large Language Models with zero friction:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           PORTFOLIO DISCOVERY STACK                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  Layer 1: Traditional SEO & Geo-Targeting                                   │
│  - Regional metadata: Roorkee, Uttarakhand, India (IN-UT; 29.8543, 77.8880) │
│  - OpenGraph / Twitter Cards / Canonical Link Headers                       │
│  - Google Image Sitemaps (19 WebP assets declared in public/sitemap.xml)     │
│  - public/robots.txt authorizing Googlebot, Bingbot, GPTBot, ClaudeBot, etc.│
├─────────────────────────────────────────────────────────────────────────────┤
│  Layer 2: Answer Engine Optimization (AEO) Knowledge Graph                  │
│  - Syntax-valid Schema.org JSON-LD (@graph with 6 interconnected entities): │
│      * Person (#person) with education, leadership, awards, and sameAs links│
│      * ProfilePage (#webpage) & WebSite (#website) entities                 │
│      * ItemList (#projects) indexing all 18 engineered systems               │
│      * FAQPage (#faq) containing 8 canonical high-intent Q&A pairs          │
│      * BreadcrumbList (#breadcrumb) mapping 5-node site navigation          │
├─────────────────────────────────────────────────────────────────────────────┤
│  Layer 3: Generative Engine Optimization (GEO) & Machine-Readable Data      │
│  - public/llms.txt conforming strictly to the llmstxt.org specification     │
│  - public/llms-full.txt providing deep architectural specs, benchmarks,     │
│    mathematical models, and systems comparison matrix for AI models         │
├─────────────────────────────────────────────────────────────────────────────┤
│  Layer 4: Fallback Crawler Shell & Accessible On-Page FAQ Component         │
│  - Semantic <noscript> HTML shell indexing bio, skills, 18 projects, & FAQ  │
│  - Dark aurora glassmorphic FAQ accordion in src/components/About.jsx       │
│  - WAI-ARIA compliant (aria-expanded, aria-controls, role="region")        │
│  - 100% data parity between src/data/index.js, JSON-LD, and noscript shell  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Geo-Targeting & Regional Footprint
- **Country / State**: India (`IN-UT`), Uttarakhand
- **City / Locality**: Roorkee
- **Geographic Coordinates**: Latitude `29.8543`, Longitude `77.8880`
- **Geographic Tags**: `geo.region`, `geo.placename`, `geo.position`, `ICBM`

### Machine-Readable AI Endpoints
- **Summary Profile**: [`/llms.txt`](https://arnavpundir22.github.io/llms.txt) — Formatted per `llmstxt.org` specifications with markdown links, executive summary, and core skills.
- **Deep Technical Specifications**: [`/llms-full.txt`](https://arnavpundir22.github.io/llms-full.txt) — 460+ lines of exhaustive systems documentation, equations, latency benchmarks, and verified credentials.

---

## Flagship Systems Catalog

| System Name | Primary Technology Stack | Key Architectural Metric / Innovation | System Focus |
|:---|:---|:---|:---|
| **BioSecure AI** | Python, ArcFace, BLAS, Supabase pgvector, Flask, Pytest | 512D ArcFace, $<1.0\text{ ms}$ CPU BLAS match, EWMA drift ($\alpha = 0.30$), $>98.4\%$ on 249 portraits, 308 tests | Official COER University pilot across 829 students (10 programs, 1,000+ logs) & dual-gate hostel curfew system. |
| **COER-HMS** | React 19, Express 5, JWT, Bcrypt, Python ETL | 13 clinical & billing EHR tables + streamed Python ETL migrating 930,631 records (`2018–2026`) | Hospital information system & verified 21-dataset archive for COER Ayurveda Hospital. |
| **ZeroLag** | React 19, TypeScript, RxDB (Dexie), Supabase Realtime, Clerk JWT | Local IndexedDB + leader election, rate-limited Gemini 2.5 parsing, 91 Perf / 100 A11y+SEO | Offline-first collaborative PWA live at `zero-lag-utms.vercel.app`. |
| **AuraMeet (NexusStream-RTC)** | WebRTC, Socket.IO, Redis pub/sub, Node.js, Helmet | Redis `3600s` TTL ephemeral cleanup, rate limiting, Air Draw, Jest/Supertest CI | Ephemeral P2P video & captioning platform live at `nexusstream-rtc.onrender.com`. |
| **GlucoTrack AI** | Python, Gemini 1.5/2.0 Flash Vision, SQLite3 / PostgreSQL, PWA | 7-segment glucometer LCD OCR, 5-zone TIR, ADAG eA1c, Glycemic Variability (`CV%`) | AI-assisted diabetes telemetry & food/glucose analytics platform. |
| **Occasions** | Next.js 15, TypeScript, NextAuth.js, MongoDB, Tailwind CSS | NextAuth RBAC, debounced search filtering, capacity constraints, CSV export | Event registration & attendee management platform live at `occassions.vercel.app`. |
| **TraceAI** | Python, FastAPI, YOLOv8, InsightFace, OpenCV | Multi-camera detection with cross-camera 512D embedding association | Multi-camera surveillance prototype for subject tracking across video feeds. |
| **GitHub City 3D** | Three.js, WebGL, React, GitHub API | Procedural city skyline ($H \propto \log_2(\text{bytes})$), 60 FPS via `InstancedMesh` | Interactive 3D visualization transforming source repositories into skylines. |

*In addition to these flagship systems, the portfolio indexes SevaSetu, Anti-Spoofing Verification, Smart Traffic Analysis, DocBot, Air-Mouse, Maya, ASL Translator (MediaPipe + TensorFlow/Keras LSTM), Voice2Code, Emotion Music, SHEro, Surgical Tool Detection, and Air-Kalam.*

---

## Local Development & Testing

### Prerequisites
- **Node.js**: v20.x or higher
- **npm**: v10.x or higher
- **Python**: v3.10+ (for E2E validation test suite)

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/ArnavPundir22/arnavpundir22.github.io.git
cd arnavpundir22.github.io
npm ci
```

### 2. Start Development Server
Launch the Vite development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Navigate to `http://localhost:5173/` in your browser.

### 3. Production Build
Compile and bundle all client assets, CSS, images, and static routes:
```bash
npm run build
```
The optimized production bundle will be generated in `dist/`.

### 4. Preview Production Build
Locally preview the output generated in `dist/`:
```bash
npm run preview
```

### 5. Run Comprehensive E2E Verification Suite
Execute the multi-tier test harness validating SEO, AEO, GEO, accessibility, and zero-compliance criteria:
```bash
# Run all 19 tests across Tiers 1-4
python3 tests/run_e2e_tests.py

# Or execute specific verification tiers:
python3 tests/run_e2e_tests.py --tier 1  # Feature coverage & zero-term verification
python3 tests/run_e2e_tests.py --tier 2  # Boundary & XML/JSON validation
python3 tests/run_e2e_tests.py --tier 3  # Cross-feature parity & Q&A data consistency
python3 tests/run_e2e_tests.py --tier 4  # Simulated crawler inspection & production build
```

---

## Repository Layout

```
arnavpundir22.github.io/
├── index.html                   # HTML entry point, Geo metadata, Schema.org JSON-LD & noscript shell
├── public/
│   ├── images/                  # 19 WebP high-resolution project asset mockups
│   ├── resumes/                 # Canonical PDF resumes for organic search indexation
│   ├── llms.txt                 # Machine-readable AI profile (llmstxt.org standard)
│   ├── llms-full.txt            # Deep technical specifications, equations, & benchmarks
│   ├── robots.txt               # Search & AI crawler directives
│   └── sitemap.xml              # XML sitemap with Google Image Sitemap declarations
├── src/
│   ├── components/
│   │   ├── About.jsx            # Bento grid profile & accessible glassmorphic FAQ accordion
│   │   ├── Hero.jsx             # Hero section with interactive particle canvas & CTAs
│   │   ├── Projects.jsx         # System filter matrix & responsive project cards
│   │   ├── Experience.jsx       # Leadership timeline & open-source contributions
│   │   ├── Education.jsx        # Academic background, certifications & honors
│   │   └── Contact.jsx          # Glassmorphic contact terminal & direct coordinates
│   ├── data/
│   │   └── index.js             # Master portfolio catalog, project specs, & faqData export
│   ├── App.jsx                  # Root application component with lazy-loading observers
│   └── main.jsx                 # React 19 entry point
├── tests/
│   └── run_e2e_tests.py         # 19-test multi-tier automated E2E verification test harness
├── ARCHITECTURE.md              # High-level system architecture and data flow map
├── CONSTRAINTS.md               # Hard engineering boundaries & standards
├── DECISIONS.md                 # Architectural Decision Records (ADR)
├── HANDOVER.md                  # Session continuity & living status tracking
├── TEST_CHECKLIST.md            # Empirical verification checklist
└── README.md                    # Technical documentation & project specification
```

---

## Verification & Integrity Safeguards

- **Zero IP Overreach**: Verified zero ungrounded intellectual property or pending claims across all tracked source files, documentation, data records, and metadata.
- **Biometric Positioning**: BioSecure AI is strictly framed as an advanced production-grade biometric attendance system selected for an official COER University pilot run utilizing 512D ArcFace embeddings and CPU BLAS dot product matching.
- **Accessibility (WAI-ARIA)**: FAQ accordion implements full keyboard navigation (`Enter` / `Space` toggles) with semantic `aria-expanded` and `aria-controls` bindings.
- **CI/CD Deployment**: Automated GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and publishes verified assets to GitHub Pages.

---

## Author & Contact

**Arnav Pundir**  
*Competitive Coding Lead, D-Coders Squad*  
Department of Computer Science & Engineering, COER University  
- **Email**: [arnavp128@gmail.com](mailto:arnavp128@gmail.com)  
- **Phone**: +91 70606 75133  
- **LinkedIn**: [linkedin.com/in/arnav-pundir](https://linkedin.com/in/arnav-pundir)  
- **GitHub**: [github.com/ArnavPundir22](https://github.com/ArnavPundir22)  
- **LeetCode**: [leetcode.com/u/Arnav_Pundir/](https://leetcode.com/u/Arnav_Pundir/)  
- **X (Twitter)**: [x.com/ArnavPundir22](https://x.com/ArnavPundir22)  
