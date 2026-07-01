"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Render as a different element (defaults to div). */
  as?: keyof JSX.IntrinsicElements;
} & React.HTMLAttributes<HTMLElement>;

/**
 * Scroll-triggered fade-up. Mirrors the original mockup's IntersectionObserver
 * (threshold 0.12, rootMargin "0px 0px -60px 0px", observe-once). The `.reveal`
 * / `.reveal.in` transition lives in globals.css, including the
 * prefers-reduced-motion override that disables it.
 */
export function Reveal({
  children,
  className = "",
  as = "div",
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // If the browser can't observe (or motion is reduced and CSS already
    // shows it), still ensure content is visible.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    io.observe(node);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? " in" : ""}${className ? ` ${className}` : ""}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
