/** Smooth-scrolls to the element matched by a `#hash` id, mirroring resume.html's anchor handler. */
export function scrollToHash(hash: string) {
  const target = document.querySelector(hash);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
