"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { type PointerEvent, type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum rotation angle in degrees along X and Y axes */
  maxTilt?: number;
  /** Subtle radial specular highlight color shown on hover */
  spotlightColor?: string;
  /** CSS perspective depth in pixels */
  perspective?: number;
}

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 24,
  mass: 0.5,
} as const;

/**
 * Lightweight GPU-accelerated 3D perspective tilt card with a subtle
 * specular spotlight sheen and Figma-grade hairline border craft.
 * Automatically degrades to a crisp static surface when prefers-reduced-motion is enabled.
 */
export function TiltCard3D({
  children,
  className,
  maxTilt = 8,
  spotlightColor = "rgba(200, 75, 49, 0.14)",
  perspective = 1000,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const isHovered = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_CONFIG);
  const smoothY = useSpring(pointerY, SPRING_CONFIG);
  const smoothHover = useSpring(isHovered, SPRING_CONFIG);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const spotlightX = useTransform(smoothX, (value) => value * 100);
  const spotlightY = useTransform(smoothY, (value) => value * 100);

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${spotlightX}% ${spotlightY}%, ${spotlightColor}, transparent 65%)`;
  const borderHighlight = useMotionTemplate`radial-gradient(220px circle at ${spotlightX}% ${spotlightY}%, rgba(255, 255, 255, 0.72), transparent 70%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nextX = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    );
    const nextY = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height),
    );

    pointerX.set(nextX);
    pointerY.set(nextY);
    isHovered.set(1);
  }

  function handlePointerLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    isHovered.set(0);
  }

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(20,20,19,0.04),0_12px_28px_-12px_rgba(20,20,19,0.08)]",
          className,
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <div style={{ perspective }} className="w-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "relative overflow-hidden rounded-3xl border border-black/[0.08] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(20,20,19,0.04),0_14px_32px_-14px_rgba(20,20,19,0.09)] will-change-transform",
          className,
        )}
      >
        {/* Specular pointer spotlight */}
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlightBackground,
            opacity: smoothHover,
          }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Subtle top-edge inner highlight */}
        <motion.div
          aria-hidden="true"
          style={{
            background: borderHighlight,
            opacity: smoothHover,
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px"
        />

        <div className="relative z-0 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
