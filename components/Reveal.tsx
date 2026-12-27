"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Reveal — gentle scroll-in animation for cards, images and containers.
 * Text/headings are never wrapped in this; they stay still and readable.
 * Animates once when the container enters the viewport. The matching
 * `.reveal` styles live in app/globals.css and fully disable under
 * prefers-reduced-motion.
 */
export default function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: ReactNode;
  /** Stagger delay in ms, e.g. index * 100 for card grids. */
  delay?: number;
  variant?: "up" | "scale" | "fade";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass =
    variant === "scale"
      ? "reveal reveal-scale"
      : variant === "fade"
        ? "reveal reveal-fade"
        : "reveal";

  return (
    <div
      ref={ref}
      className={`${variantClass} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
