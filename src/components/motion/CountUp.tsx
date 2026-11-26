import { useEffect, useRef } from "react";

// Counts a stat such as "50+" up from zero the first time it is seen. Screen readers get the final
// value; visitors who ask for reduced motion see it straight away.
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const text = node?.firstChild;
    const match = value.match(/^(\d+)(.*)$/);
    if (!node || !text || !match || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(match[1]);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let started: number | undefined;
      const step = (now: number) => {
        started ??= now;
        const t = Math.min((now - started) / 1200, 1);
        text.nodeValue = `${Math.round(target * (1 - (1 - t) ** 3))}${match[2]}`;
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
    </>
  );
}
