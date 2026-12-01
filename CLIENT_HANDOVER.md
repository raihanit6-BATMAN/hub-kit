# Client Handover & Maintenance Guide

> **Bilingual Quick Note (বাংলা নির্দেশিকা):**
> এই প্রজেক্টের সমস্ত লেখা, ফোন নম্বর, ঠিকানা, ইমেইল, ছবি এবং ভিডিওর পাথ আলাদাভাবে গোছানো আছে। ডিজাইন নষ্ট না করেই আপনি খুব সহজেই কনটেন্ট পরিবর্তন করতে পারবেন।

---

## 1. How to Change Images (`public/images/`)

1. Convert your images to **`.webp`** (or `.avif`) for fast loading and smaller file sizes. Keep logos in `.svg` format.
2. Use clean lowercase filenames with hyphens and **no spaces** (example: `hero-office.webp`, `founder-portrait.webp`).
3. Drop the file into `public/images/`.
4. Open `src/config/site-content.ts` and update the matching image path (for example: `mediaSrc: "/images/hero-office.webp"`).

> **বাংলা টিপস:** আপনার `.webp` ছবি `public/images/` ফোল্ডারে রাখুন, তারপর `src/config/site-content.ts` ফাইলে ছবির নামটি আপডেট করুন।

---

## 2. How to Change Videos (`public/videos/`)

1. Export videos as **`.mp4`** (H.264 codec) and compress them **under 10 MB** so mobile visitors do not experience slow loading.
2. Use clean lowercase filenames (example: `brand-reel.mp4`).
3. Drop the video inside `public/videos/`.
4. Open `src/config/site-content.ts` and set `mediaType: "video"` and `mediaSrc: "/videos/brand-reel.mp4"`.

---

## 3. How to Edit Text, Phone, Links & SEO

Open **`src/config/site-content.ts`** — this is the **Single Source of Truth** for all editable content:

- **`brand`**: Brand name, tagline, logo path (`/images/logo.svg`), email, phone number, address, and navigation/social links.
- **`seo`**: Browser title, meta description, and Open Graph share image (`/images/og-cover.webp`).
- **`hero`**: Eyebrow label, main headline, subheadline, button labels, and hero media.
- **`sections`**: Feature/capability cards, descriptions, highlights, and media paths.
- **`footer`**: Footer note and copyright owner.

> **Important:** Only edit values inside quotes (`"..."`). Do not remove commas, brackets, or property names.

---

## 4. Developer Architecture Map

| Folder / File                | Purpose                                                                            |
| :--------------------------- | :--------------------------------------------------------------------------------- |
| `src/config/site-content.ts` | All editable client copy, contact details, SEO metadata, and media paths           |
| `src/app/`                   | Next.js App Router pages, `layout.tsx`, and global styles (`globals.css`)          |
| `src/components/3d/`         | `TiltCard3D` (perspective hover cards) & `SplineWrapper` (lazy 3D + WebP fallback) |
| `src/components/motion/`     | `SmoothScrollProvider` (Lenis + GSAP), `ScrollTextReveal`, `MotionPrimitives`      |
| `src/components/providers/`  | `QueryProvider` (TanStack Query client)                                            |
| `src/components/ui/`         | `shadcn/ui` and Magic UI components installed on demand                            |
| `src/lib/validations/`       | OWASP-compliant Zod input validation schemas (e.g., `contact.ts`)                  |
| `src/server/`                | Server Actions, API handlers, Supabase, and NextAuth logic                         |
| `tests/`                     | Playwright end-to-end smoke tests                                                  |

---

## 5. Running & Pre-Deployment Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Run full pre-delivery verification (Biome + TypeScript + Dependency Audit + Build)
npm run pre-delivery
```
