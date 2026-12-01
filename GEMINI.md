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
