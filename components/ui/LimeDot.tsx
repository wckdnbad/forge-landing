/** The signature lime period used throughout FORGE wordmarks and numbers. */
export function LimeDot({
  size,
}: {
  /** Optional explicit font-size override (matches inline styles in mockup). */
  size?: number | string;
}) {
  return (
    <span
      className="lime-dot"
      style={size ? { fontSize: typeof size === "number" ? `${size}px` : size } : undefined}
    >
      .
    </span>
  );
}
