"use client";

type StoreButtonProps = {
  icon: string;
  small: string;
  big: string;
  primary?: boolean;
  className?: string;
};

/**
 * App-store style button. Used in the hero and the final CTA.
 * No-op link for now (static marketing site).
 */
export function StoreButton({
  icon,
  small,
  big,
  primary = false,
  className = "",
}: StoreButtonProps) {
  return (
    <a
      href="#"
      className={`store-btn${primary ? " primary" : ""}${className ? ` ${className}` : ""}`}
      // No-op: wire real store URLs here when available.
      onClick={(e) => e.preventDefault()}
    >
      <span className="store-btn-icon">{icon}</span>
      <span className="store-btn-text">
        <span className="store-btn-small">{small}</span>
        <span className="store-btn-big">{big}</span>
      </span>
    </a>
  );
}
