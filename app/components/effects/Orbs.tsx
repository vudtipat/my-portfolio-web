/**
 * Three large blurred color orbs that slowly drift in the background.
 * Purely decorative + CSS-driven (animate-orb-float keyframe), so this can
 * stay a server component.
 */
export default function Orbs() {
  return (
    <>
      <div
        className="orb-el pointer-events-none fixed top-[10%] -left-[10%] z-0 h-[400px] w-[400px] animate-orb-float rounded-full bg-accent-blue blur-[80px]"
        style={{ opacity: "var(--orb-opacity)" }}
      />
      <div
        className="orb-el pointer-events-none fixed top-[50%] -right-[10%] z-0 h-[350px] w-[350px] animate-orb-float rounded-full bg-accent-purple blur-[80px]"
        style={{ opacity: "var(--orb-opacity)", animationDelay: "-7s" }}
      />
      <div
        className="orb-el pointer-events-none fixed bottom-[10%] left-[30%] z-0 h-[300px] w-[300px] animate-orb-float rounded-full bg-accent-green blur-[80px]"
        style={{ opacity: "var(--orb-opacity)", animationDelay: "-14s" }}
      />
    </>
  );
}
