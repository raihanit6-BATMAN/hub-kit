import { ArrowDownRight, Check, Film, ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TiltCard3D } from "@/components/3d/TiltCard3D";
import {
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { ScrollTextReveal } from "@/components/motion/ScrollTextReveal";
import { StarterInteractiveDemo } from "@/components/starter/StarterInteractiveDemo";
import { siteContent } from "@/config/site-content";

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      {/* Top Editorial Bar */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={siteContent.brand.logoPath}
            alt={siteContent.brand.name}
            width={36}
            height={36}
            className="h-9 w-9 shrink-0"
            priority
          />
          <div>
            <p className="text-sm font-semibold tracking-tight text-[var(--color-ink)]">
              {siteContent.brand.name}
            </p>
            <p className="text-xs text-[var(--color-muted)]">
              {siteContent.brand.tagline}
            </p>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 sm:flex"
        >
          {siteContent.brand.socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
          <RevealBlock className="max-w-4xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
              {siteContent.hero.eyebrow}
            </span>

            <ScrollTextReveal
              as="h1"
              text={siteContent.hero.headline}
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)]"
            />

            <p className="max-w-prose text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              {siteContent.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={siteContent.hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-ink)] px-6 py-3 text-sm font-medium text-[var(--color-surface)] transition-colors hover:bg-[var(--color-accent)]"
              >
                <span>{siteContent.hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <span className="text-xs font-medium text-[var(--color-muted)]">
                {siteContent.brand.address}
              </span>
            </div>
          </RevealBlock>
        </section>

        {/* Architecture & Motion Pillar Grid */}
        <section
          id="architecture"
          className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
        >
          <StaggerContainer className="grid gap-6 md:grid-cols-3">
            {siteContent.sections.map((section) => (
              <StaggerItem key={section.id} className="flex">
                <TiltCard3D className="flex h-full w-full flex-col justify-between p-6 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] tabular-nums text-[var(--color-accent)]">
                        {section.eyebrow}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-black/[0.06] bg-[var(--color-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-muted)]">
                        {section.mediaType === "video" ? (
                          <Film className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <ImageIcon className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{section.mediaSrc}</span>
                      </span>
                    </div>

                    <h2 className="font-display text-2xl leading-snug tracking-[-0.02em] text-[var(--color-ink)]">
                      {section.title}
                    </h2>

                    <p className="max-w-prose text-sm leading-relaxed text-[var(--color-muted)]">
                      {section.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-[var(--color-border)] pt-5">
                    {section.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--color-ink)]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard3D>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Interactive 29-Repo Explorer + Vaul + Zod + Sonner Demo */}
        <StarterInteractiveDemo />
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-8 w-full max-w-6xl border-t border-[var(--color-border)] px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-4 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-medium text-[var(--color-ink)]">
              {siteContent.footer.copyrightOwner} · {siteContent.brand.email}
            </p>
            <p>{siteContent.footer.note}</p>
          </div>
          <p>{siteContent.brand.phone}</p>
        </div>
      </footer>
    </div>
  );
}
