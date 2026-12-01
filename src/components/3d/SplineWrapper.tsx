"use client";

import Image from "next/image";
import { type ComponentType, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface SplineSceneProps {
  scene: string;
  onLoad?: () => void;
  className?: string;
}

export type SplineModuleLoader = () => Promise<{
  default: ComponentType<SplineSceneProps>;
}>;

interface NetworkConnection {
  saveData?: boolean;
}

interface SplineWrapperProps {
  /** URL to a .splinecode scene (used with `loader` after `npm run ui:3d`) */
  sceneUrl?: string;
  /** Optional public Spline viewer URL (renders via lazy iframe with zero npm dependencies) */
  embedUrl?: string;
  /**
   * Opt-in dynamic loader for `@splinetool/react-spline` after running `npm run ui:3d`.
   * Example: `loader={() => import("@splinetool/react-spline")}`
   */
  loader?: SplineModuleLoader;
  /** Static optimized WebP fallback shown on mobile, low-power devices, or reduced motion */
  fallbackImageSrc: string;
  /** Accessible alt text for the fallback image and scene container */
  fallbackAlt: string;
  /** Viewport width below which the static WebP fallback is preferred */
  mobileBreakpoint?: number;
  className?: string;
  aspectClassName?: string;
}

/**
 * Lazy-loaded Spline 3D scene wrapper with viewport intersection gating,
 * an accessible loading skeleton, and automatic static WebP fallback for
 * mobile, data-saver, low-core, or reduced-motion environments.
 */
export function SplineWrapper({
  sceneUrl,
  embedUrl,
  loader,
  fallbackImageSrc,
  fallbackAlt,
  mobileBreakpoint = 768,
  className,
  aspectClassName = "aspect-[16/10]",
}: SplineWrapperProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isCapableDevice, setIsCapableDevice] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [SplineComponent, setSplineComponent] =
    useState<ComponentType<SplineSceneProps> | null>(null);

  const hasInteractiveSource = Boolean((loader && sceneUrl) || embedUrl);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isNarrowViewport = window.innerWidth < mobileBreakpoint;
    const lowHardwareConcurrency =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const connection = (
      navigator as Navigator & { connection?: NetworkConnection }
    ).connection;
    const saveDataEnabled = Boolean(connection?.saveData);

    setIsCapableDevice(
      !prefersReducedMotion &&
        !isNarrowViewport &&
        !lowHardwareConcurrency &&
        !saveDataEnabled,
    );
  }, [mobileBreakpoint]);

  useEffect(() => {
    if (!isCapableDevice || !hasInteractiveSource) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isCapableDevice, hasInteractiveSource]);

  useEffect(() => {
    if (!isNearViewport || !loader || !sceneUrl || SplineComponent) return;

    let cancelled = false;
    loader()
      .then((mod) => {
        if (!cancelled) {
          setSplineComponent(() => mod.default);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHasError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isNearViewport, loader, sceneUrl, SplineComponent]);

  const shouldShowFallback =
    !hasInteractiveSource || !isCapableDevice || hasError;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-black/[0.08] bg-[#ECEAE2]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_12px_32px_-16px_rgba(20,20,19,0.1)]",
        aspectClassName,
        className,
      )}
    >
      {shouldShowFallback ? (
        <Image
          src={fallbackImageSrc}
          alt={fallbackAlt}
          fill
          sizes="(max-width: 768px) 100vw, 960px"
          className="object-cover"
        />
      ) : (
        <>
          {!isLoaded ? (
            <div
              role="status"
              aria-label="Loading interactive 3D scene"
              className="absolute inset-0 z-10 flex items-center justify-center bg-[#ECEAE2]/80 backdrop-blur-xs"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" />
                <span className="text-xs font-medium text-[var(--color-muted)]">
                  Loading 3D scene…
                </span>
              </div>
            </div>
          ) : null}

          {isNearViewport && SplineComponent && sceneUrl ? (
            <SplineComponent
              scene={sceneUrl}
              onLoad={() => setIsLoaded(true)}
              className="h-full w-full"
            />
          ) : isNearViewport && embedUrl ? (
            <iframe
              title={fallbackAlt}
              src={embedUrl}
              loading="lazy"
              onLoad={() => setIsLoaded(true)}
              onError={() => setHasError(true)}
              className="h-full w-full border-0"
            />
          ) : null}
        </>
      )}
    </div>
  );
}
