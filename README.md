# Agency Master Starter (`agency-master-starter`)

A production-grade, reusable **Next.js App Router + TypeScript + Tailwind CSS** GitHub template repository integrating 29 design, mobile UI, motion, backend, security, code quality, and testing tools without bloating the base bundle.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the starter showcase.

---

## 29-Repository Integration Map

| Category                       | Integrated Repositories                                            | How It Is Wired                                                                                                                                          |
| :----------------------------- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Design & UI**                | `tailwindcss`, `shadcn/ui`, `lucide`, `magicui`, `tremor`          | Tailwind CSS v4 + Lucide pre-installed; `components.json` & 1-line npm scripts for shadcn/ui, Magic UI, and Tremor.                                      |
| **Mobile UI & Responsiveness** | `vaul`, `sonner`, `swiper`, `responsively-app`                     | `vaul`, `sonner`, `swiper` pre-installed; `responsively-app` included in `DELIVERY_CHECKLIST.md`.                                                        |
| **Motion & Animation**         | `motion`, `lenis`, `GSAP`, `auto-animate`                          | All 4 pre-installed with `SmoothScrollProvider`, `ScrollTextReveal`, `MotionPrimitives`, plus `TiltCard3D`, `SplineWrapper`, and opt-in `npm run ui:3d`. |
| **Backend, Auth & Data**       | `zod`, `TanStack/query`, `supabase`, `next-auth`                   | `zod` + `@tanstack/react-query` pre-installed; `npm run backend:supabase` & `npm run backend:auth` add backends cleanly on demand.                       |
| **Security & Vulnerability**   | `OWASP/CheatSheetSeries`, `helmet`, `gitleaks`, `trivy`, `zaproxy` | OWASP HTTP headers in `next.config.ts`, Gitleaks + Trivy in `.github/workflows/security-audit.yml`, ZAP in `DELIVERY_CHECKLIST.md`.                      |
| **Code Review & Linting**      | `biome`, `husky`, `coderabbitai`, `sonarqube`                      | Biome + Husky pre-commit gate pre-configured; `.coderabbit.yaml` & SonarQube docs included.                                                              |
| **Testing & Delivery**         | `playwright`, `lighthouse`, `Front-End-Checklist`                  | Playwright smoke suite (`tests/smoke.spec.ts`), Lighthouse script, and `DELIVERY_CHECKLIST.md`.                                                          |

---

## Key Documentation

- [`COMMANDS.md`](./COMMANDS.md) — Antigravity chat slash commands, terminal shortcuts, and external tool setup.
- [`CLIENT_HANDOVER.md`](./CLIENT_HANDOVER.md) — Bilingual-friendly guide for updating copy, images, and videos via `src/config/site-content.ts`.
- [`DELIVERY_CHECKLIST.md`](./DELIVERY_CHECKLIST.md) — Pre-launch Security, Typography, Performance, and QA gates.
- [`.antigravity/rules.md`](./.antigravity/rules.md) & [`GEMINI.md`](./GEMINI.md) — Agent rules for Anti-AI-Slop design, typography, motion, and OWASP defaults.
