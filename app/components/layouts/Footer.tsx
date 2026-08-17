export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-10 text-center text-xs"
      style={{ borderTop: "1px solid var(--border-color)", color: "var(--content-muted)" }}
    >
      <div className="mb-4 flex justify-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-red" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-yellow" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
      </div>
      Designed &amp; Built by Vudtipat Saishana · {year}
    </footer>
  );
}
