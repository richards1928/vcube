"use client";

import React, { useEffect, useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  scale?: number;
  start?: string;
  as?: React.ElementType;
}

export function ScrollReveal({
  children,
  className = "",
  duration = 0.5,
  delay = 0,
  stagger,
  as: Component = "div",
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const targets: HTMLElement[] =
      stagger && el.children.length > 0
        ? (Array.from(el.children) as HTMLElement[])
        : [el];

    const showImmediately = () => {
      targets.forEach((target) => {
        target.style.transition = "none";
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
      });
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      showImmediately();
      return;
    }

    // Elements already in view (or above the fold) on page load render visible immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      showImmediately();
      return;
    }
    if (rect.bottom <= 0) {
      showImmediately();
      return;
    }

    const durationMs = Math.min(Math.max(duration * 1000, 150), 600);
    const baseDelayMs = Math.max(delay * 1000, 0);
    const staggerMs = stagger ? Math.min(Math.max(stagger * 1000, 0), 80) : 0;

    // Set initial hidden state (opacity 0, translateY 24px)
    targets.forEach((target) => {
      target.style.opacity = "0";
      target.style.transform = "translateY(24px)";
      target.style.willChange = "opacity, transform";
    });

    const reveal = () => {
      targets.forEach((target, index) => {
        const totalDelay = baseDelayMs + index * staggerMs;
        target.style.transition = `opacity ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${totalDelay}ms, transform ${durationMs}ms cubic-bezier(0.16, 1, 0.3, 1) ${totalDelay}ms`;
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [duration, delay, stagger]);

  const Comp = Component;

  return (
    <Comp ref={elementRef} className={className}>
      {children}
    </Comp>
  );
}
