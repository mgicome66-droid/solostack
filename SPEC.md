# SoloStack — Phase 1 Engineering Spec for Codex

Build two clean, production-ready modules inside this workspace (`C:\Users\pg\.gemini\antigravity\scratch\solostack`).
All user-facing copy MUST be crisp, natural, professional **English** tailored for US/Global Solo Builders & Indie Hackers.

---

## Module 1: `web/` — SoloStack Free Micro-Tools Web App (Next.js + Tailwind)

### Tech Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS (dark geek aesthetic: `#09090B` background, `#18181B` cards, `#10B981` emerald accent, `#27272A` borders, mobile-responsive)
- `recharts` for interactive charts
- `lucide-react` for icons
- Zero login required; pure client-side calculations; ready to deploy on Vercel Free Tier.

### Required Pages & Features
1. **Home (`/`)**
   - Hero: `Free Micro-Tools for Solo Builders.` + concise subhead + direct launch cards for Tool 1 and Tool 2.
   - `Recommended Stack` section loaded dynamically from `config/affiliates.ts` (3–4 affiliate cards with title, tagline, badge, and `Try Free →` CTA using `rel="noopener noreferrer sponsored"`).
   - Email newsletter capture bar (`Get 1 new free tool + AI workflow every week`) posting to `/api/subscribe` (validates email, stores locally in a safe fallback JSON/memory or forwards to Beehiiv/Kit when env vars `BEEHIIV_API_KEY` / `KIT_API_KEY` are set, returns clean JSON response).

2. **Tool 1: LLM API Cost & Margin Calculator (`/tools/llm-cost`)**
   - Interactive sliders/inputs:
     - Monthly Active Users (MAU, default `1000`)
     - Requests per user / month (default `50`)
     - Avg Input Tokens / request (default `1200`)
     - Avg Output Tokens / request (default `400`)
     - SaaS Subscription Price ($/mo, default `19`)
     - Paid Conversion Rate (%, default `5`)
   - Centralized pricing config in `config/llm-pricing.ts` with 2026 representative model tiers (Flagship, Balanced, Mini/Flash) with input/output $/1M tokens.
   - Real-time outputs:
     - Horizontal bar chart (`recharts`) comparing monthly API cost across models.
     - KPI cards: `Estimated Monthly Revenue`, `Selected Model API Cost`, `Gross Margin (%)` (highlight red warning if `< 60%`), `Break-even Paid Users`.
     - `Share result on X` button opening an X Web Intent (`https://x.com/intent/tweet?text=...`) pre-filled with the calculated summary.
   - Bottom `Tools I Use to Build & Grow Faster` affiliate strip from `config/affiliates.ts`.

3. **Tool 2: Micro-SaaS MRR & Churn Simulator (`/tools/mrr-simulator`)**
   - Interactive sliders/inputs:
     - Monthly Price ($, default `19`)
     - New Monthly Visitors (default `5000`)
     - Visitor-to-Paid Conversion (%, default `1.5`)
     - Monthly Churn Rate (%, default `5`)
     - Target MRR Goal ($, default `5000`)
   - Real-time outputs:
     - 12-month compounding MRR line chart (`recharts`).
     - KPI cards: `Month 12 MRR`, `Customer LTV`, `Months to Target MRR`, `Monthly Visitors Needed for Goal`.
     - `Share projection on X` button with X Web Intent.
   - Bottom `Tools I Use to Build & Grow Faster` affiliate strip from `config/affiliates.ts`.

### Acceptance Criteria (Module 1)
- `npm install` and `npm run build` inside `web/` exit with code 0 and zero TypeScript/lint errors.
- Clean responsive UI; all affiliate links and LLM pricing live in `web/config/`.

---

## Module 2: `radar/` — Daily Pain-Point & Trend Radar (Node.js ESM, zero heavy deps)

### Tech Stack
- Node.js v24+ native ESM (`radar/radar.mjs`, using built-in `fetch`, zero external packages required).

### Required Behavior
- Fetches public free endpoints with graceful per-source timeout & error handling (if one source fails, log warning and continue):
  1. **Hacker News Firebase API** (`https://hacker-news.firebaseio.com/v0/topstories.json` + item details for top 30): filters for `Show HN`, `Ask HN`, or keywords (`AI`, `SaaS`, `LLM`, `solo`, `indie`, `workflow`, `automation`, `pricing`, `tool`).
  2. **Reddit Public JSON** (`r/SaaS`, `r/indiehackers`, `r/SideProject` top/hot 15 posts with a clean custom `User-Agent` header).
- Highlights **Tool Opportunities** when titles match pain-point signals (`how do you`, `looking for`, `alternative`, `calculator`, `pricing`, `tired of`, `automate`, `workflow`).
- Writes structured Markdown report to `radar/output/daily_brief_YYYY-MM-DD.md` containing:
  - Top Viral Topics (title, source, score/comments, URL)
  - Tool Opportunities (highlighted pain-point posts)
  - Top 5 X Content Angle Candidates
- Includes `radar/README.md` with exact run command (`node radar.mjs`).

### Acceptance Criteria (Module 2)
- `node radar/radar.mjs` runs cleanly without crashing even if offline/timeout on individual sources, and writes `radar/output/daily_brief_YYYY-MM-DD.md`.
