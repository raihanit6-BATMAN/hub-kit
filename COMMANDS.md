# Commands & Setup Cheat Sheet

---

## 1. Antigravity Chat Slash Commands

Type any of these commands in Antigravity chat (defined in `.antigravity/rules.md` and `GEMINI.md`):

| Command                               | When to Use                                                                                                         |
| :------------------------------------ | :------------------------------------------------------------------------------------------------------------------ |
| `/new-client [Business Description]`  | Start a new client website with a bespoke palette, font pairing, and industry copy in `src/config/site-content.ts`. |
| `/upgrade-motion`                     | Enhance pages with Lenis smooth scrolling, GSAP `ScrollTrigger` reveals, and `motion/react` micro-interactions.     |
| `/add-3d`                             | Install optional 3D packages (`npm run ui:3d`), wire `SplineWrapper` with WebP fallbacks, and apply `TiltCard3D`.   |
| `/fix-typography`                     | Audit and fix heading hierarchy, `text-balance`, line lengths, alignment, and responsive wrapping.                  |
| `/mobile-polish`                      | Audit mobile viewports (375px–430px), adopt `vaul` drawers, check `swiper` touch gestures, and remove overflow.     |
| `/add-backend [supabase\|auth\|both]` | Install Supabase/NextAuth, scaffold `src/server/`, update `.env.example`, and add Zod-validated routes.             |
| `/security-audit`                     | Run an OWASP Top 10 review, verify headers/Zod/secrets, run `npm run check:deps`, and patch findings.               |
| `/handover`                           | Update `CLIENT_HANDOVER.md` with all current editable fields and assets in `public/images/` and `public/videos/`.   |
| `/pre-launch`                         | Run `npm run pre-delivery`, execute Playwright smoke tests, and check `DELIVERY_CHECKLIST.md` readiness.            |

---

## 2. Terminal Commands (`package.json`)

### Development & Build

- `npm run dev` — Start Next.js development server with Turbopack (`http://localhost:3000`).
- `npm run build` — Build production bundle.
- `npm run start` — Serve production bundle locally.

### Optional UI & Backend Add-ons (1-Line Installers)

- `npm run ui:init` — Initialize `shadcn/ui` CLI setup if reconfiguring styles.
- `npm run ui:add [component]` — Add a `shadcn/ui` component (e.g., `npm run ui:add dialog`).
- `npm run ui:magic [url]` — Add a Magic UI component via the shadcn registry CLI.
- `npm run ui:dashboard` — Install `@tremor/react` for analytics dashboards.
- `npm run ui:3d` — Install optional 3D stack (`three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `@splinetool/react-spline`).
- `npm run backend:supabase` — Install `@supabase/supabase-js` and `@supabase/ssr`.
- `npm run backend:auth` — Install `next-auth@beta`.

### Quality, Security & Testing

- `npm run check:code` — Run Biome linter, formatter, and import sorting (`--write`).
- `npm run check:types` — Run TypeScript compiler type check (`tsc --noEmit`).
- `npm run check:deps` — Run `npm audit --audit-level=high`.
- `npm run check:secrets` — Scan the working directory for secrets using Gitleaks (or rely on GitHub Actions).
- `npm run test:e2e` — Run Playwright smoke tests (`tests/smoke.spec.ts`).
- `npm run check:lighthouse` — Generate a Lighthouse HTML report against `http://localhost:3000`.
- `npm run pre-delivery` — Run `check:code`, `check:types`, `check:deps`, and `build` sequentially.

---

## 3. One-Time External Tool Setup Notes

1. **Playwright Browsers (Local E2E):** Run `npx playwright install chromium` once before running `npm run test:e2e`.
2. **CodeRabbit GitHub App:** Install [CodeRabbit](https://coderabbit.ai) on your GitHub repository — it automatically reads `.coderabbit.yaml`.
3. **SonarQube Cloud:** Connect your GitHub repo on [SonarCloud](https://sonarcloud.io) for automated static analysis & security hotspots on pull requests.
4. **Responsively App:** Install [Responsively App](https://responsively.app) on your desktop to preview `http://localhost:3000` simultaneously across mobile, tablet, and desktop.
5. **OWASP ZAP Desktop:** Install [OWASP ZAP](https://www.zaproxy.org) to run a live Automated Scan against your staging URL before launch.
