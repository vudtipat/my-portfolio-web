/** Subtle SVG-noise film-grain layer painted on top of everything. */
export default function GrainOverlay() {
  return (
    <div
      className="grain-overlay pointer-events-none fixed inset-0 z-[999]"
      style={{ opacity: "var(--grain-opacity)" }}
    />
  );
}
