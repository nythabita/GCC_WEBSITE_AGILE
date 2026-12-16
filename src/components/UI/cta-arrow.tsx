import { ArrowRight } from "lucide-react";

// CTA arrow: points up-right (↗) at rest and turns to → while its `group` parent is hovered,
// focused or pressed (data-pressed from useTapEffect). The parent needs the `group` class.
export default function CtaArrow({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <ArrowRight
      size={size}
      strokeWidth={2.25}
      aria-hidden="true"
      className={`shrink-0 -rotate-45 transition-transform duration-300 ease-out group-hover:rotate-0 group-focus-visible:rotate-0 group-data-pressed:rotate-0 motion-reduce:transition-none ${className}`}
    />
  );
}
