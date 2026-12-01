# Agency Master Starter — Antigravity Auto-Build Blueprint

> **INSTRUCTION FOR ANTIGRAVITY AI AGENT:**
> You are building a reusable, production-grade **GitHub Master Template Repository** (`agency-master-starter`) inside this workspace.
> Execute all steps below cleanly from start to finish:
> 1. Initialize a Next.js (App Router, TypeScript, Tailwind CSS, `src/` directory) project if not already initialized.
> 2. Install the core packages listed in Section 2 and configure `package.json` with all custom shortcut scripts.
> 3. Create every required folder, config file, motion component, centralized content file, security workflow, and handover documentation listed below.
> 4. Run `npm run check:code`, `npm run check:types`, and `npm run build` to verify zero errors before finishing.
> 5. Keep the starter clean, lightweight, and free of hardcoded API keys so it builds immediately without requiring `.env` secrets.

---

## 1. Complete 29-Repository Integration Map

All 29 requested repositories are integrated cleanly without bloating the base project:

| Category                       | Repositories / Tools                                               | Integration Method in This Starter                                                                                                                                                                                            |
| :----------------------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Design & UI**                | `tailwindcss`, `shadcn/ui`, `lucide`, `magicui`, `tremor`          | Tailwind, Lucide & shadcn/ui configured as base. Magic UI components & Tremor dashboards installable via 1-line npm scripts when needed.                                                                                      |
| **Mobile UI & Responsiveness** | `vaul`, `sonner`, `swiper`, `responsively-app`                     | `vaul` (mobile drawers), `sonner` (toasts), `swiper` (touch sliders) pre-installed. `responsively-app` documented for multi-viewport visual QA.                                                                               |
| **Motion & Animation**         | `motion`, `lenis`, `GSAP`, `auto-animate`                          | All 4 pre-installed with ready-to-use wrappers in `src/components/motion/` (smooth scrolling + scroll-linked text reveals + micro-interactions).                                                                              |
| **Backend, Auth & Data**       | `zod`, `TanStack/query`, `supabase`, `next-auth`                   | `zod` & `@tanstack/react-query` pre-installed with clean folder architecture. `supabase` & `next-auth` added via 1-line commands only when a client needs a backend/auth (prevents `.env` crashes on static/marketing sites). |
| **Security & Vulnerability**   | `OWASP/CheatSheetSeries`, `helmet`, `gitleaks`, `trivy`, `zaproxy` | OWASP/Helmet-equivalent HTTP security headers built into `next.config.ts`. Gitleaks & Trivy automated in GitHub Actions + terminal scripts. OWASP ZAP integrated into pre-launch checklist for live URL scanning.             |
| **Code Review & Linting**      | `biome`, `husky`, `coderabbitai`, `sonarqube`                      | Biome & Husky pre-configured for local formatting, linting & pre-commit checks. CodeRabbit & SonarQube config/guides included for GitHub PR reviews.                                                                          |
| **Testing & Final Delivery**   | `playwright`, `lighthouse`, `Front-End-Checklist`                  | Playwright E2E starter + Lighthouse audit script + full `DELIVERY_CHECKLIST.md` combining OWASP & Front-End Checklist before client handover.                                                                                 |

---

## 2. Target Repository Folder Structure

Create this exact clean, client-friendly structure so any client or future developer immediately knows where to edit media, copy, or backend logic:

```text
agency-master-starter/
├── .antigravity/
│   └── rules.md                     # Antigravity AI Brain (Anti-AI-Slop, Typography, Motion, Security & Slash Commands)
├── GEMINI.md                        # Root mirror of .antigravity/rules.md for automatic agent detection
├── .github/
│   └── workflows/
│       └── security-audit.yml       # Automated Gitleaks + Trivy + Biome + TypeScript + Build CI Gate
├── public/
│   ├── images/
│   │   └── README.md                # Clear guide: place optimized .webp images here
│   └── videos/
│       └── README.md                # Clear guide: place compressed .mp4 videos here
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout with Lenis SmoothScroll, Sonner Toaster, QueryProvider & Font setup
│   │   ├── globals.css              # Tailwind v4/v3 setup + anti-overflow & typography balance utilities
│   │   └── page.tsx                 # Clean showcase starter page proving Lenis + GSAP Text Reveal + Motion work
│   ├── config/
│   │   └── site-content.ts          # SINGLE SOURCE OF TRUTH for all text, headings, phone, address, links & media paths
│   ├── components/
│   │   ├── motion/
│   │   │   ├── SmoothScrollProvider.tsx   # Lenis smooth scroll synced cleanly with GSAP ScrollTrigger
│   │   │   ├── ScrollTextReveal.tsx       # GSAP ScrollTrigger masked line/word reveal animation on scroll
│   │   │   └── MotionPrimitives.tsx       # Reusable motion/react wrappers (FadeIn, StaggerGrid, MagneticButton)
│   │   ├── providers/
│   │   │   └── QueryProvider.tsx          # TanStack Query client provider
│   │   └── ui/                            # shadcn/ui & Magic UI components live here
│   ├── lib/
│   │   ├── utils.ts                       # clsx + tailwind-merge helper (`cn`)
│   │   └── validations/
│   │       └── contact.ts                 # Example Zod validation schema (OWASP input validation standard)
│   └── server/
│       └── README.md                      # Clean placeholder for server actions / API logic / Supabase / Auth
├── tests/
│   └── smoke.spec.ts                # Playwright starter test (checks homepage load, zero console errors, mobile overflow)
├── biome.json                       # Biome linter & formatter config
├── next.config.ts                   # Built-in OWASP / Helmet-style security headers + AVIF/WebP image optimization
├── .coderabbit.yaml                 # Ready CodeRabbit AI PR reviewer config
├── COMMANDS.md                      # Easy command cheat sheet (Terminal + Antigravity Chat Commands)
├── CLIENT_HANDOVER.md               # Step-by-step guide for clients & developers to change images, videos & text
├── DELIVERY_CHECKLIST.md            # Pre-hosting Security, OWASP, Performance & Front-End Checklist
└── package.json                     # Dependencies + all simplified npm shortcut scripts
```

---

## 3. Package Dependencies & Custom Terminal Commands (`package.json`)

Install these core dependencies:

- **Dependencies:** `lucide-react`, `motion`, `lenis`, `gsap`, `@formkit/auto-animate`, `vaul`, `sonner`, `swiper`, `zod`, `@tanstack/react-query`, `clsx`, `tailwind-merge`
- **DevDependencies:** `@biomejs/biome`, `@playwright/test`, `husky`

Configure the `scripts` section in `package.json` with these exact user-friendly commands:

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "ui:init": "npx shadcn@latest init -y",
    "ui:add": "npx shadcn@latest add",
    "ui:magic": "npx shadcn@latest add",
    "ui:dashboard": "npm install @tremor/react",
    "backend:supabase": "npm install @supabase/supabase-js @supabase/ssr",
    "backend:auth": "npm install next-auth@beta",
    "check:code": "npx @biomejs/biome check --write .",
    "check:types": "npx tsc --noEmit",
    "check:deps": "npm audit --audit-level=high",
    "check:secrets": "npx gitleaks detect --source . --no-git || echo \"Tip: Gitleaks also runs automatically via GitHub Actions on every push.\"",
    "test:e2e": "npx playwright test",
    "check:lighthouse": "npx lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html --view",
    "pre-delivery": "npm run check:code && npm run check:types && npm run check:deps && npm run build"
  }
}
```

Also initialize Husky (`npx husky init`) and set `.husky/pre-commit` to run `npm run check:code && npm run check:types` so broken or messy code never gets committed.

---

## 4. Antigravity AI Brain (Create Both `.antigravity/rules.md` AND `GEMINI.md`)

Write the following rules verbatim into both `.antigravity/rules.md` and root `GEMINI.md`:

```markdown
# MASTER AGENCY DESIGN, MOTION, ARCHITECTURE & SECURITY RULES

## 1. ANTI-AI-SLOP PROTOCOL (NON-NEGOTIABLE)

Never build generic, repetitive "AI slop" websites.
BANNED PATTERNS:

- Generic purple/indigo neon gradients on black unless explicitly requested by the brand.
- Repetitive cookie-cutter 3-column icon-card sections stacked endlessly.
- Generic AI buzzword copy ("Elevate your experience", "Unleash the power", "Seamless solutions").
- Identical layout templates reused blindly across different industries.

MANDATORY PRE-DESIGN BRIEF:
Before writing UI code for any client prompt:

1. Analyze the client's exact business niche, target audience, brand mood, and conversion goal.
2. Design a bespoke visual identity: 1 dominant surface color, 1 strong brand color, 1 sharp accent color, and tailored layout rhythm (editorial, luxury, SaaS, e-commerce, local service, etc.).
3. Select a curated Google Font pairing via `next/font/google` (1 distinctive Display/Editorial font for headings + 1 ultra-legible Sans font for body copy) matching the client's industry.
4. Write authentic, industry-specific copy that sounds like a real human brand strategist wrote it.

## 2. TYPOGRAPHY & ALIGNMENT PERFECTION

- Apply `text-balance` on all headings (`h1`–`h4`) and `text-pretty` on body paragraphs so lines never wrap awkwardly or look crooked/uneven.
- Enforce readable line lengths (`max-w-prose` / 55–70 characters) for paragraphs.
- Maintain strict grid alignment, consistent section spacing, and crisp vertical rhythm across all breakpoints.
- Never allow broken line breaks, orphan single words in hero titles, overlapping badges, or misaligned icon-text rows.

## 3. MOTION & SCROLL CHOREOGRAPHY

- Keep `SmoothScrollProvider` (Lenis synced with GSAP `ScrollTrigger`) active at the root layout.
- Use `ScrollTextReveal` (GSAP `ScrollTrigger`) for high-craft scroll-triggered headline/paragraph animations where text reveals smoothly as the user scrolls.
- Use `motion/react` (`MotionPrimitives`) for tactile hover states, page/section transitions, bento card physics, and interactive drawers.
- Use `@formkit/auto-animate` for smooth list filtering, tabs, and dynamic items.
- Animate GPU-friendly properties only (`transform`, `opacity`, `clip-path`) for smooth 60fps performance and always respect `prefers-reduced-motion`.

## 4. MOBILE-FIRST UI & RESPONSIVENESS

- Use `vaul` for mobile navigation drawers and bottom sheets.
- Use `sonner` for clean feedback notifications.
- Use `swiper` for touch-responsive carousels and product/gallery sliders.
- Guarantee zero horizontal scrolling overflow across 375px (mobile), 768px (tablet), and 1440px (desktop).

## 5. CLEAN ARCHITECTURE & CLIENT HANDOVER DISCIPLINE

- NEVER bury client text, phone numbers, pricing, social URLs, or media filenames deep inside UI components.
- Store ALL editable content and media paths in `src/config/site-content.ts` with plain, clear comments explaining exactly what each field updates on the live site.
- Store all images in `public/images/` (`.webp` preferred) and all videos in `public/videos/` (`.mp4` preferred).
- Keep backend logic, API routes, and database helpers cleanly separated inside `src/server/` and `src/lib/`.
- Every time a new section, image, or video is added, update `CLIENT_HANDOVER.md` with the exact file path so the client or another developer can edit it effortlessly.

## 6. SECURITY BY DEFAULT (OWASP STANDARD)

- Validate ALL user inputs, forms, and API requests with `zod` schemas in `src/lib/validations/`.
- Never expose secret keys, database tokens, or service roles in client components or `NEXT_PUBLIC_` variables.
- Never use `dangerouslySetInnerHTML` without strict sanitization.
- Preserve OWASP HTTP security headers inside `next.config.ts`.
- Keep `.env*` files strictly gitignored and provide `.env.example` with empty placeholder keys only.

## 7. BUILT-IN ANTIGRAVITY CHAT SLASH COMMANDS

Whenever the user types any of these commands in chat, execute the exact workflow:

- `/new-client [Business Description]`: Analyze the business, propose a tailored design system (fonts, palette, layout plan), populate `src/config/site-content.ts` with authentic industry copy, and build a non-generic, motion-rich website.
- `/upgrade-motion`: Upgrade sections with Lenis smooth scroll, GSAP `ScrollTrigger` scroll-linked text animations, parallax media, and `motion/react` micro-interactions.
- `/fix-typography`: Audit every page for font hierarchy, `text-balance`, line-height, crooked/jagged line wrapping, alignment issues, and responsive readability; fix all issues cleanly.
- `/mobile-polish`: Audit mobile UX (375px–430px), convert clunky popups to `vaul` bottom drawers, verify `swiper` touch gestures, and eliminate any horizontal overflow.
- `/add-backend [supabase|auth|both]`: Install the requested backend package cleanly, create structured `src/server/` files, add `.env.example`, and implement Zod-validated server actions/routes.
- `/security-audit`: Perform a full OWASP Top 10 & security check across the project (secrets check, Zod validation check, XSS/CSRF/header check, dependency audit via `npm run check:deps`), list findings, and fix them.
- `/handover`: Update `CLIENT_HANDOVER.md` with a complete map of every editable text block in `src/config/site-content.ts` and every asset in `public/images/` and `public/videos/`.
- `/pre-launch`: Run `npm run pre-delivery`, verify `DELIVERY_CHECKLIST.md` items, run Playwright smoke tests, and report readiness for domain/hosting deployment.
```

---

## 5. Core Technical Files to Generate

### A. Security Headers & Media Optimization (`next.config.ts`)

Configure Next.js with AVIF/WebP image formats and strict OWASP/Helmet-style HTTP headers applied to `/(.*)`:

- `X-DNS-Prefetch-Control: on`
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `X-Frame-Options: SAMEORIGIN`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### B. Motion Components (`src/components/motion/`)

1. `SmoothScrollProvider.tsx`: Client component initializing `Lenis`, registering GSAP `ScrollTrigger`, syncing `lenis.on('scroll', ScrollTrigger.update)` with `gsap.ticker`, and properly cleaning up on unmount (disabled automatically if user prefers reduced motion).
2. `ScrollTextReveal.tsx`: Client component using GSAP `ScrollTrigger` that splits or wraps text lines/words in overflow-hidden masks and smoothly slides/fades them into place as the user scrolls. Supports configurable trigger offset and stagger delay.
3. `MotionPrimitives.tsx`: Reusable `motion/react` components (`RevealBlock`, `StaggerContainer`, `StaggerItem`, `InteractiveCard`) with tasteful physics curves (no bouncy cartoonish defaults).

### C. Centralized Client Content (`src/config/site-content.ts`)

Create a well-typed, heavily commented TypeScript config file with sections for:

- `brand` (name, tagline, logo path `/images/logo.svg`, contact email, phone, address, social links)
- `seo` (title, description, ogImage `/images/og-cover.webp`)
- `hero` (eyebrow, headline, subheadline, primaryCta, secondaryCta, mediaType: `"image" | "video"`, mediaSrc)
- `sections` (placeholder array showing clearly how services/features/gallery items reference `/images/...` and `/videos/...`)

Include clear plain-language comments at the top explaining: _"Edit text and media paths here to update the website safely without touching layout code."_

### D. Automated Security CI/CD (`.github/workflows/security-audit.yml`)

Create a GitHub Actions workflow triggered on `push` and `pull_request` to `main` containing:

1. `actions/checkout@v4` (`fetch-depth: 0`)
2. `gitleaks/gitleaks-action@v2` (scans for leaked API keys, tokens, passwords)
3. `aquasecurity/trivy-action@master` (`scan-type: 'fs'`, `severity: 'CRITICAL,HIGH'`)
4. Node.js 22 setup + `npm ci` + `npm run check:code` + `npm run check:types` + `npm run build`

### E. Code Quality Configs

- `biome.json`: Configure recommended lint + format rules, organize imports, ignore `.next`, `node_modules`, and `dist`.
- `.coderabbit.yaml`: Enable concise, actionable PR reviews focused on security, performance, and React/Next.js best practices.

---

## 6. Handover, Delivery & Command Docs to Generate Inside the Repo

### A. `CLIENT_HANDOVER.md`

Generate a crystal-clear, bilingual-friendly guide covering:

1. **How to change Images (`public/images/`)**: Exact naming rules, `.webp` recommendation, and how paths link inside `src/config/site-content.ts`.
2. **How to change Videos (`public/videos/`)**: `.mp4` compression tips (under 10MB) and updating `site-content.ts`.
3. **How to edit Text, Phone, Links & SEO**: Editing `src/config/site-content.ts` without breaking design or alignment.
4. **Developer Architecture Map**: Where UI, Motion, Validations, and Backend/Server code live.
5. **Running & Deploying**: `npm install`, `npm run dev`, `npm run pre-delivery`.

### B. `DELIVERY_CHECKLIST.md`

Generate an actionable pre-hosting verification checklist combining `thedaviddias/Front-End-Checklist`, `OWASP/CheatSheetSeries`, `zaproxy`, `lighthouse`, `playwright`, `responsively-app`, and `sonarqube`:

- **Security Gate:** `npm run check:deps` clean, Gitleaks & Trivy green on GitHub Actions, `.env` not tracked in git, OWASP headers verified in browser DevTools, forms validated with Zod, live staging URL scanned with **OWASP ZAP** Desktop before final client handover.
- **Design & Typography Gate:** Custom fonts loaded cleanly, zero jagged line wraps, zero horizontal scroll checked in **Responsively App** (iPhone SE, iPhone 15, iPad, Desktop).
- **Performance & SEO Gate:** Images converted to `.webp`/`.avif`, Lighthouse score 90+ (`npm run check:lighthouse`), meta tags/OG image/favicon/robots.txt/sitemap verified.
- **Testing & Handover Gate:** Playwright smoke test passes (`npm run test:e2e`), `CLIENT_HANDOVER.md` updated with all project assets.

### C. `COMMANDS.md`

Generate a quick-reference cheat sheet listing:

1. All **Antigravity Chat Slash Commands** (`/new-client`, `/upgrade-motion`, `/fix-typography`, `/mobile-polish`, `/add-backend`, `/security-audit`, `/handover`, `/pre-launch`) with simple explanations of when to use each.
2. All **Terminal Commands** (`npm run dev`, `npm run ui:init`, `npm run ui:magic`, `npm run ui:dashboard`, `npm run backend:supabase`, `npm run backend:auth`, `npm run check:code`, `npm run check:lighthouse`, `npm run test:e2e`, `npm run pre-delivery`).
3. One-time external tool setup notes (**CodeRabbit** GitHub App, **Responsively App**, **OWASP ZAP** Desktop, **SonarQube Cloud**).
