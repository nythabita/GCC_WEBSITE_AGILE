// Scroll reveal for cards: `<li ref={revealRef}>`. Each card fades and rises once when it comes into
// view; cards entering together are staggered. The animation itself is CSS (global.css), so no
// animation library is needed. Without IntersectionObserver the card is simply visible.

let observer: IntersectionObserver | undefined;

function sharedObserver() {
  observer ??= new IntersectionObserver((entries) => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const node = entry.target as HTMLElement;
      node.style.setProperty("--reveal-delay", `${Math.min(order++, 4) * 90}ms`);
      node.dataset.reveal = "shown";
      observer?.unobserve(node);
    }
  }, { threshold: 0.15 });
  return observer;
}

export function revealRef(node: HTMLElement | null) {
  if (!node || node.dataset.reveal === "shown" || typeof IntersectionObserver === "undefined") return;
  const watcher = sharedObserver();
  node.dataset.reveal = "hidden";
  watcher.observe(node);
  return () => watcher.unobserve(node);
}
