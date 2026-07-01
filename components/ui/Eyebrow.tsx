/**
 * Mono eyebrow label with the accent rule before it (via .eyebrow::before).
 * Some sections suppress the rule / center it via parent classes in the CSS.
 */
export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`eyebrow${className ? ` ${className}` : ""}`}>{children}</div>;
}
