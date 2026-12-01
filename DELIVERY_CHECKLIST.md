# Pre-Hosting Delivery Checklist

Complete every gate below before connecting a production domain or handing the project over to the client.

---

## 1. Security Gate (`OWASP/CheatSheetSeries`, `helmet`, `gitleaks`, `trivy`, `zaproxy`)

- [ ] **Dependency Audit:** `npm run check:deps` passes with zero high or critical vulnerabilities.
- [ ] **Secret Scanning:** `npm run check:secrets` passes locally, and **Gitleaks** + **Trivy** pass cleanly in GitHub Actions (`.github/workflows/security-audit.yml`).
- [ ] **Environment Hygiene:** `.env.local` / `.env` files are never committed to Git; `.env.example` contains empty placeholder keys only.
- [ ] **OWASP HTTP Headers:** Inspect response headers in browser DevTools (`Network` tab) or `curl -I` and verify `next.config.ts` headers are present (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- [ ] **Input Validation:** All forms and API routes validate input using `zod` schemas in `src/lib/validations/` with no unsanitized `dangerouslySetInnerHTML`.
- [ ] **Live DAST Scan (OWASP ZAP):** Run an automated scan against the live staging URL using **OWASP ZAP Desktop** and resolve any medium/high alerts.

---

## 2. Design, Motion & Typography Gate (`responsively-app`)

- [ ] **Typography & Line Balance:** Custom `next/font/google` fonts load without fallback flashes; headings use `text-balance` and paragraphs use `text-pretty` with `max-w-prose`.
- [ ] **Multi-Viewport QA (Responsively App):** Verify layout in **Responsively App** across iPhone SE (375px), iPhone 15 (390px), iPad (768px), and Desktop (1440px) with **zero horizontal overflow**.
- [ ] **Mobile Ergonomics:** Bottom drawers (`vaul`), toast alerts (`sonner`), and carousels (`swiper`) work smoothly with touch gestures.
- [ ] **Accessibility & Reduced Motion:** Keyboard navigation works cleanly, interactive controls have accessible labels, and `prefers-reduced-motion` disables Lenis/GSAP/Motion animations.

---

## 3. Performance & SEO Gate (`GoogleChrome/lighthouse`, `Front-End-Checklist`)

- [ ] **Media Optimization:** All raster images are compressed `.webp` / `.avif` inside `public/images/`; all videos are compressed `.mp4` under 10 MB inside `public/videos/`.
- [ ] **Lighthouse Audit:** Run `npm run check:lighthouse` against production build (`npm run build && npm run start`) and confirm **90+ scores** in Performance, Accessibility, Best Practices, and SEO.
- [ ] **Metadata & Indexing:** Unique `<title>`, meta description, Open Graph image (`/images/og-cover.webp`), favicon, `robots.txt`, and `sitemap.xml` verified.

---

## 4. Code Quality, Testing & Handover Gate (`biome`, `playwright`, `sonarqube`)

- [ ] **Lint & Types:** `npm run check:code` (Biome) and `npm run check:types` (`tsc --noEmit`) exit with zero errors.
- [ ] **E2E Smoke Tests:** `npm run test:e2e` (Playwright) passes across desktop and mobile viewports with zero console/page errors.
- [ ] **PR & Static Quality Gate:** CodeRabbit AI PR review and SonarQube Cloud checks show no unresolved blockers.
- [ ] **Client Handover:** `CLIENT_HANDOVER.md` accurately lists every editable section in `src/config/site-content.ts` and every asset in `public/images/` and `public/videos/`.
