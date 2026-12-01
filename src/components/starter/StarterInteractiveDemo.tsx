"use client";

import { useAutoAnimate } from "@formkit/auto-animate/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Drawer } from "vaul";
import { MagneticButton } from "@/components/motion/MotionPrimitives";
import { siteContent } from "@/config/site-content";
import { cn } from "@/lib/utils";
import { contactSchema } from "@/lib/validations/contact";

type FilterId = "all" | string;

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

/**
 * Interactive proof-of-life combining @formkit/auto-animate filtering,
 * Vaul bottom drawer ergonomics, Zod validation, and Sonner toasts.
 */
export function StarterInteractiveDemo() {
  const [selectedCategory, setSelectedCategory] = useState<FilterId>("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [listParent] = useAutoAnimate<HTMLDivElement>();

  const visibleTools = siteContent.stackCategories
    .filter(
      (category) =>
        selectedCategory === "all" || category.id === selectedCategory,
    )
    .flatMap((category) =>
      category.tools.map((tool) => ({
        ...tool,
        categoryLabel: category.label,
      })),
    );

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = contactSchema.safeParse(formState);
    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      toast.error("Please check the highlighted form fields.");
      return;
    }

    setFieldErrors({});
    setFormState(INITIAL_FORM);
    setDrawerOpen(false);
    toast.success(siteContent.contactDrawer.successTitle, {
      description: siteContent.contactDrawer.successDescription,
    });
  }

  return (
    <section
      id="stack-explorer"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="flex flex-col gap-6 border-t border-[var(--color-border)] pt-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
            {siteContent.stackIntro.eyebrow}
          </p>
          <h2 className="font-display text-3xl leading-tight tracking-tight text-[var(--color-ink)] sm:text-4xl">
            {siteContent.stackIntro.title}
          </h2>
          <p className="max-w-prose text-base leading-relaxed text-[var(--color-muted)]">
            {siteContent.stackIntro.description}
          </p>
        </div>

        <Drawer.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
          <Drawer.Trigger asChild>
            <MagneticButton
              type="button"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-surface)] transition-colors hover:bg-[var(--color-accent)]"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{siteContent.contactDrawer.triggerLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>
          </Drawer.Trigger>

          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 z-40 bg-black/45 backdrop-blur-xs" />
            <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90dvh] w-full max-w-xl flex-col rounded-t-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-2xl outline-none sm:p-8">
              <div
                aria-hidden="true"
                className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-[var(--color-border)]"
              />
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <Drawer.Title className="font-display text-2xl text-[var(--color-ink)]">
                    {siteContent.contactDrawer.title}
                  </Drawer.Title>
                  <Drawer.Description className="max-w-prose text-sm leading-relaxed text-[var(--color-muted)]">
                    {siteContent.contactDrawer.description}
                  </Drawer.Description>
                </div>
                <Drawer.Close asChild>
                  <button
                    type="button"
                    aria-label="Close inquiry drawer"
                    className="rounded-full border border-[var(--color-border)] p-2 text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </Drawer.Close>
              </div>

              <form
                onSubmit={handleFormSubmit}
                noValidate
                className="mt-6 space-y-4 overflow-y-auto pr-1"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="starter-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]"
                    >
                      Name
                    </label>
                    <input
                      id="starter-name"
                      name="name"
                      type="text"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Amina Rahman"
                      className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                    />
                    {fieldErrors.name ? (
                      <p className="text-xs text-[var(--color-accent)]">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="starter-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]"
                    >
                      Email
                    </label>
                    <input
                      id="starter-email"
                      name="email"
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="amina@studio.example"
                      className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                    />
                    {fieldErrors.email ? (
                      <p className="text-xs text-[var(--color-accent)]">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="starter-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="starter-phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    placeholder={siteContent.brand.phone}
                    className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                  {fieldErrors.phone ? (
                    <p className="text-xs text-[var(--color-accent)]">
                      {fieldErrors.phone}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="starter-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="starter-message"
                    name="message"
                    rows={3}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Tell us about your website goals, timeline, and required integrations..."
                    className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)] outline-none transition-colors focus:border-[var(--color-accent)]"
                  />
                  {fieldErrors.message ? (
                    <p className="text-xs text-[var(--color-accent)]">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-surface)] transition-colors hover:bg-[var(--color-accent)]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>{siteContent.contactDrawer.submitLabel}</span>
                </button>
              </form>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter integrated repositories by category"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-colors",
            selectedCategory === "all"
              ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-surface)]"
              : "border-[var(--color-border)] bg-white text-[var(--color-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]",
          )}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All 29 Repositories</span>
        </button>

        {siteContent.stackCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
              selectedCategory === category.id
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-surface)]"
                : "border-[var(--color-border)] bg-white text-[var(--color-muted)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Auto-Animate Repository Grid */}
      <div
        ref={listParent}
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleTools.map((tool) => (
          <article
            key={tool.repo}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5 transition-colors hover:border-[var(--color-ink)]/40"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {tool.categoryLabel}
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                    tool.integration === "Pre-installed"
                      ? "bg-[#ECEAE2] text-[var(--color-ink)]"
                      : tool.integration === "1-line Script"
                        ? "bg-[#FCECE8] text-[var(--color-accent)]"
                        : "bg-[#F3F2EE] text-[var(--color-muted)]",
                  )}
                >
                  {tool.integration}
                </span>
              </div>
              <h3 className="font-mono text-sm font-semibold text-[var(--color-ink)]">
                {tool.repo}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {tool.role}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
