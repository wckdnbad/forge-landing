"use client";

/**
 * Placeholder link styled as a button/anchor. Renders fully but does nothing
 * on click (prevents the default jump-to-top). Swap in real hrefs/handlers
 * when the backend exists.
 */
export function NoopLink({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href="#" className={className} onClick={(e) => e.preventDefault()}>
      {children}
    </a>
  );
}
