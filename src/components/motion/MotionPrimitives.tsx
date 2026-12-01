"use client";

import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealBlockProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
}

/**
 * GPU-friendly reveal block for sections and editorial text groups.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  yOffset = 20,
  ...props
}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  staggerDelay?: number;
}

/**
 * Coordinates staggered entrance timing for child StaggerItem elements.
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.07,
  ...props
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
}

/**
 * Child item orchestrated by StaggerContainer.
 */
export function StaggerItem({
  children,
  className,
  ...props
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EDITORIAL_EASE },
        },
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface InteractiveCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
}

/**
 * Tactile card container with subtle hover elevation.
 */
export function InteractiveCard({
  children,
  className,
  ...props
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: ReactNode;
}

/**
 * Tactile interactive button with subtle press compression.
 */
export function MagneticButton({
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.button
      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export const FadeIn = RevealBlock;
export const StaggerGrid = StaggerContainer;
