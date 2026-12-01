/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — SITE CONTENT & MEDIA PATHS
 * ============================================================================
 * Edit text and media paths here to update the website safely without touching
 * layout code. Every section, heading, contact detail, and asset path lives in
 * this file so handovers and client edits stay simple and predictable.
 */

export interface ShowcaseSection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  mediaType: "image" | "video";
  mediaSrc: string;
  mediaAlt: string;
  highlights: string[];
}

export interface StackCategory {
  id: string;
  label: string;
  summary: string;
  tools: {
    repo: string;
    role: string;
    integration: "Pre-installed" | "1-line Script" | "CI & Config";
  }[];
}

export interface SiteContent {
  brand: {
    /** Display name shown in the header, footer, and legal notice */
    name: string;
    /** Short descriptor shown next to the brand mark */
    tagline: string;
    /** Path inside public/images/ (example: /images/logo.svg) */
    logoPath: string;
    /** Public contact email rendered in contact drawers and footer */
    email: string;
    /** Public contact phone number */
    phone: string;
    /** Studio or business location */
    address: string;
    /** External social/repository links */
    socialLinks: {
      label: string;
      href: string;
    }[];
  };
  seo: {
    /** Browser tab & search engine title */
    title: string;
    /** Search engine summary (140-160 characters ideal) */
    description: string;
    /** Open Graph preview image stored in public/images/ */
    ogImage: string;
  };
  hero: {
    /** Small label above the primary H1 headline */
    eyebrow: string;
    /** Primary page H1 headline */
    headline: string;
    /** Supporting paragraph below the headline */
    subheadline: string;
    /** Primary call-to-action button */
    primaryCta: {
      label: string;
      href: string;
    };
    /** Secondary call-to-action button (opens the interactive drawer) */
    secondaryCtaLabel: string;
    /** Hero media type ("image" or "video") */
    mediaType: "image" | "video";
    /** Path inside public/images/ or public/videos/ */
    mediaSrc: string;
    /** Accessible alternative text when mediaType is "image" */
    mediaAlt: string;
  };
  /** Editorial capability sections demonstrating centralized copy + media paths */
  sections: ShowcaseSection[];
  /** Interactive 29-repository integration map */
  stackIntro: {
    eyebrow: string;
    title: string;
    description: string;
  };
  stackCategories: StackCategory[];
  contactDrawer: {
    triggerLabel: string;
    title: string;
    description: string;
    submitLabel: string;
    successTitle: string;
    successDescription: string;
  };
  footer: {
    note: string;
    copyrightOwner: string;
  };
}

export const siteContent: SiteContent = {
  brand: {
    name: "Agency Master Starter",
    tagline: "Editorial Next.js Foundation",
    logoPath: "/images/logo.svg",
    email: "hello@agency-starter.example",
    phone: "+1 (555) 014-8920",
    address: "Remote Studio · Worldwide Delivery",
    socialLinks: [
      { label: "Commands Guide", href: "#stack-explorer" },
      { label: "Architecture", href: "#architecture" },
    ],
  },
  seo: {
    title: "Agency Master Starter — Production Next.js Template",
    description:
      "Reusable Next.js App Router template integrating Lenis, GSAP, Motion, Biome, Zod, Playwright, and OWASP security defaults.",
    ogImage: "/images/og-cover.webp",
  },
  hero: {
    eyebrow: "29-Repository Production Blueprint",
    headline: "Bespoke craft, wired with security and motion from day one.",
    subheadline:
      "A disciplined Next.js App Router starter uniting scroll-linked typography, mobile-first drawers, OWASP HTTP headers, automated CI security gates, and single-file content control.",
    primaryCta: {
      label: "Explore Integrated Stack",
      href: "#stack-explorer",
    },
    secondaryCtaLabel: "Test Validated Drawer",
    mediaType: "image",
    mediaSrc: "/images/logo.svg",
    mediaAlt: "Agency Master Starter geometric emblem",
  },
  sections: [
    {
      id: "architecture",
      eyebrow: "01 · Client-Friendly Content",
      title: "Every headline, link, and media path lives in one typed file.",
      description:
        "Instead of hunting through dozens of JSX components to update a phone number or swap a banner image, all editable copy and paths in /images/ and /videos/ are mapped cleanly in src/config/site-content.ts.",
      mediaType: "image",
      mediaSrc: "/images/logo.svg",
      mediaAlt: "Centralized site-content configuration badge",
      highlights: [
        "Optimized .webp images in public/images/",
        "Compressed .mp4 reels in public/videos/",
        "Zero hardcoded client copy inside UI components",
      ],
    },
    {
      id: "motion-craft",
      eyebrow: "02 · Scroll & Tactile Motion",
      title: "Lenis smoothness paired with GSAP ScrollTrigger precision.",
      description:
        "ScrollTextReveal and MotionPrimitives animate GPU-friendly transform and opacity properties while honoring prefers-reduced-motion automatically.",
      mediaType: "video",
      mediaSrc: "/videos/hero-reel.mp4",
      mediaAlt: "Smooth scroll and motion choreography preview",
      highlights: [
        "Lenis synced cleanly to gsap.ticker",
        "Masked line and word scroll reveals",
        "Auto-Animate list filtering without layout jitter",
      ],
    },
    {
      id: "security-gate",
      eyebrow: "03 · OWASP & CI Discipline",
      title: "Hardened headers, Zod boundaries, and automated secret scans.",
      description:
        "Strict HTTP security headers ship in next.config.ts, user input passes through Zod schemas, and GitHub Actions verifies Gitleaks, Trivy, Biome, and TypeScript on every push.",
      mediaType: "image",
      mediaSrc: "/images/logo.svg",
      mediaAlt: "Security headers and automated CI workflow indicator",
      highlights: [
        "Helmet-equivalent headers built into next.config.ts",
        "Husky pre-commit runs Biome + tsc --noEmit",
        "Playwright smoke tests guard mobile overflow",
      ],
    },
  ],
  stackIntro: {
    eyebrow: "Complete 29-Repository Integration Map",
    title: "Lean by default, expandable in one command.",
    description:
      "Filter across all seven engineering pillars below. Core motion, validation, and linting libraries are pre-installed; heavy backends and UI kits install on demand.",
  },
  stackCategories: [
    {
      id: "design-ui",
      label: "Design & UI",
      summary:
        "Tailwind CSS, Lucide icons, and on-demand shadcn/ui, Magic UI, and Tremor.",
      tools: [
        {
          repo: "tailwindlabs/tailwindcss",
          role: "Utility-first design tokens & layout system",
          integration: "Pre-installed",
        },
        {
          repo: "lucide-icons/lucide",
          role: "Crisp accessible SVG iconography",
          integration: "Pre-installed",
        },
        {
          repo: "shadcn-ui/ui",
          role: "Composable accessible UI primitives",
          integration: "1-line Script",
        },
        {
          repo: "magicuidesign/magicui",
          role: "Interactive spotlight & showcase blocks",
          integration: "1-line Script",
        },
        {
          repo: "tremorlabs/tremor",
          role: "Analytics charts & client dashboard KPIs",
          integration: "1-line Script",
        },
      ],
    },
    {
      id: "mobile-ui",
      label: "Mobile UI & Responsiveness",
      summary:
        "Native-feeling mobile sheets, accessible toasts, touch sliders, and multi-viewport QA.",
      tools: [
        {
          repo: "emilkowalski/vaul",
          role: "Gesture-friendly mobile bottom drawers",
          integration: "Pre-installed",
        },
        {
          repo: "emilkowalski/sonner",
          role: "Clean non-blocking toast notifications",
          integration: "Pre-installed",
        },
        {
          repo: "nolimits4web/swiper",
          role: "Hardware-accelerated touch carousels",
          integration: "Pre-installed",
        },
        {
          repo: "responsively-org/responsively-app",
          role: "Side-by-side multi-device viewport QA",
          integration: "CI & Config",
        },
      ],
    },
    {
      id: "motion",
      label: "Motion & Animation",
      summary:
        "Coordinated Lenis scroll, GSAP ScrollTrigger reveals, Motion physics, and list transitions.",
      tools: [
        {
          repo: "motiondivision/motion",
          role: "Tactile component reveals & interactive cards",
          integration: "Pre-installed",
        },
        {
          repo: "darkroomengineering/lenis",
          role: "Buttery-smooth inertia scrolling",
          integration: "Pre-installed",
        },
        {
          repo: "greensock/GSAP",
          role: "ScrollTrigger masked headline reveals",
          integration: "Pre-installed",
        },
        {
          repo: "formkit/auto-animate",
          role: "Zero-config list & filter transitions",
          integration: "Pre-installed",
        },
      ],
    },
    {
      id: "backend-data",
      label: "Backend, Auth & Data",
      summary:
        "Zod validation and TanStack Query ready out of the box; Supabase & NextAuth added cleanly when needed.",
      tools: [
        {
          repo: "colinhacks/zod",
          role: "Strict runtime input & API schema validation",
          integration: "Pre-installed",
        },
        {
          repo: "TanStack/query",
          role: "Async server-state caching & mutations",
          integration: "Pre-installed",
        },
        {
          repo: "supabase/supabase",
          role: "Postgres, storage & row-level security",
          integration: "1-line Script",
        },
        {
          repo: "nextauthjs/next-auth",
          role: "Session & OAuth authentication",
          integration: "1-line Script",
        },
      ],
    },
    {
      id: "security",
      label: "Security & Vulnerability",
      summary:
        "OWASP HTTP headers, automated GitHub secret/dependency scanning, and pre-launch DAST.",
      tools: [
        {
          repo: "OWASP/CheatSheetSeries",
          role: "Security rules & validation standards",
          integration: "CI & Config",
        },
        {
          repo: "helmetjs/helmet",
          role: "Equivalent HTTP security headers in next.config.ts",
          integration: "CI & Config",
        },
        {
          repo: "gitleaks/gitleaks",
          role: "Secret & API key leak detection in CI/CLI",
          integration: "CI & Config",
        },
        {
          repo: "aquasecurity/trivy",
          role: "Filesystem & dependency vulnerability scan",
          integration: "CI & Config",
        },
        {
          repo: "zaproxy/zaproxy",
          role: "Live staging URL penetration scan checklist",
          integration: "CI & Config",
        },
      ],
    },
    {
      id: "code-review",
      label: "Code Review & Linting",
      summary:
        "Fast local formatting, pre-commit gates, and automated PR review standards.",
      tools: [
        {
          repo: "biomejs/biome",
          role: "Unified ultra-fast linter & formatter",
          integration: "Pre-installed",
        },
        {
          repo: "typicode/husky",
          role: "Pre-commit check:code & check:types gate",
          integration: "Pre-installed",
        },
        {
          repo: "coderabbitai/ai-pr-reviewer",
          role: "Configured .coderabbit.yaml PR reviews",
          integration: "CI & Config",
        },
        {
          repo: "SonarSource/sonarqube",
          role: "Continuous code quality & security hotspot gate",
          integration: "CI & Config",
        },
      ],
    },
    {
      id: "testing-delivery",
      label: "Final Testing & Delivery",
      summary:
        "End-to-end smoke checks, Lighthouse performance auditing, and handover verification.",
      tools: [
        {
          repo: "microsoft/playwright",
          role: "Mobile overflow & console-error smoke tests",
          integration: "Pre-installed",
        },
        {
          repo: "GoogleChrome/lighthouse",
          role: "Performance, SEO & accessibility HTML audit",
          integration: "1-line Script",
        },
        {
          repo: "thedaviddias/Front-End-Checklist",
          role: "Integrated into DELIVERY_CHECKLIST.md",
          integration: "CI & Config",
        },
      ],
    },
  ],
  contactDrawer: {
    triggerLabel: "Open Zod + Vaul Inquiry Drawer",
    title: "Quick Inquiry Demo",
    description:
      "Built with Vaul for mobile thumb ergonomics, validated by Zod in src/lib/validations/contact.ts, and confirmed via Sonner.",
    submitLabel: "Validate & Preview Toast",
    successTitle: "Validation passed",
    successDescription:
      "Input cleared the Zod OWASP schema cleanly. Wire your server action inside src/server/ when ready.",
  },
  footer: {
    note: "Built from the Agency Master Starter blueprint — ready for client customization.",
    copyrightOwner: "Agency Master Starter",
  },
};
