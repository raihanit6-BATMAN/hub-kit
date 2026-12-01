"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollTextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  start?: string;
}

/**
 * Splits text into masked word spans and animates them upward into view
 * with GSAP ScrollTrigger while preserving accessible screen-reader text.
 */
export function ScrollTextReveal({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  stagger = 0.04,
  start = "top 88%",
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll<HTMLElement>("[data-reveal-word]");
      if (targets.length === 0) return;

      gsap.fromTo(
        targets,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          delay,
          stagger,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [delay, stagger, start]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        containerRef.current = node;
      }}
      aria-label={text}
      className={cn(className)}
    >
      {words.map((word, index) => (
        <span
          key={`${index}-${word}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top"
        >
          <span
            data-reveal-word=""
            className="inline-block will-change-transform"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
