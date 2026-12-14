import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Camera, ChevronLeft, Minus, Plus } from "lucide-react";
import { type ButtonStyleOptions } from "../UI/button-styles";
import CtaLink from "../UI/cta-link";
import { revealRef } from "../motion/reveal";

// Shared building blocks for the inner pages (Learn, Apply, Grow, Tentang, Assessment, program detail).
// Geometry follows the Figma mobile frames: 342px content column, 24px gutters, 16px card radius.

export function PageContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-6 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-ui text-sm font-semibold uppercase tracking-wide text-forest ${className}`}>{children}</p>;
}

export function DisplayTitle({ children, as: Tag = "h2", className = "" }: { children: ReactNode; as?: "h1" | "h2" | "h3"; className?: string }) {
  return <Tag className={`${Tag === "h1" ? "type-h1" : Tag === "h3" ? "type-h3" : "type-h2"} text-forest ${className}`}>{children}</Tag>;
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="btn-glow inline-flex min-h-11 items-center gap-1 rounded-md pr-1 text-sm font-semibold text-teal-deep">
      <ChevronLeft size={16} aria-hidden="true" className="text-brand-blue" />
      {children}
    </Link>
  );
}

// arrow="circle": panah ↗ dalam lingkaran (seperti DetailButton) yang berputar ke → saat hover, tap, atau fokus.
export function ArrowLink({ to, children, variant = "rose", size = "lg", className = "", fullWidth = true, arrow = "line" }: { to: string; children: ReactNode; className?: string; arrow?: "line" | "circle" } & Pick<ButtonStyleOptions, "variant" | "size" | "fullWidth">) {
  return (
    <CtaLink to={to} variant={variant} size={size} fullWidth={fullWidth} className={`group text-base ${arrow === "circle" ? "gap-3" : ""} ${className}`}>
      {children}
      {arrow === "circle" ? <CircleArrow /> : <ArrowRight size={16} aria-hidden="true" />}
    </CtaLink>
  );
}

export function CircleArrow() {
  return (
    <svg viewBox="0 0 16 19" aria-hidden="true" className="size-8 shrink-0 rotate-45 rounded-full border border-current p-2 transition-transform duration-300 ease-linear group-hover:rotate-90 group-focus-visible:rotate-90 group-data-pressed:rotate-90 motion-reduce:transition-none">
      <path className="fill-current" d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
    </svg>
  );
}

// Full-width action row with the arrow pinned to the right edge (Tentang / Assessment / Explore pages).
export function ActionRow({ to, children, tone = "rose" }: { to: string; children: ReactNode; tone?: "rose" | "mint" }) {
  const tones = { rose: "bg-rose text-white hover:bg-rose-hover", mint: "bg-mint text-forest hover:bg-sage" };
  return (
    <CtaLink plain fill={tone === "rose" ? "light" : "berry"} to={to} className={`flex min-h-[52px] items-center justify-between rounded-xl px-4 text-base font-semibold ${tones[tone]}`}>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </CtaLink>
  );
}

export function PhotoFrame({ src, alt, caption, className = "" }: { src?: string; alt: string; caption: string; className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-2xl bg-brand-green ${className}`}>
      <div className="aspect-[342/178] w-full bg-sage">
        {src ? (
          <img src={src} alt={alt} className="block h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-forest/70">
            <Camera size={18} aria-hidden="true" />
            <span className="text-sm">Frame foto dokumentasi • 16:10</span>
          </div>
        )}
      </div>
      <figcaption className="px-4 py-2.5 text-base font-semibold text-white">{caption}</figcaption>
    </figure>
  );
}

export type FaqItem = { question: string; answer: string };

export function FaqList({ items, label, tone = "mint" }: { items: FaqItem[]; label: string; tone?: "mint" | "glass" | "white" }) {
  const [open, setOpen] = useState(0);
  return (
    <ul aria-label={label} className="flex flex-col gap-4">
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}`;
        return (
          <li key={item.question} className={`rounded-2xl border ${tone === "white" ? "border-black/5 bg-white" : tone === "glass" ? (expanded ? "border-transparent bg-white" : "border-white/40 bg-white/70") : expanded ? "border-transparent bg-mint" : "border-line/60 bg-white"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? -1 : index)}
                className={`flex w-full items-start justify-between gap-4 px-4 py-5 text-left text-base leading-snug ${tone === "white" ? "font-bold text-black" : "font-semibold text-forest"}`}
              >
                {item.question}
                {expanded ? <Minus size={16} aria-hidden="true" className="mt-1 shrink-0" /> : <Plus size={16} aria-hidden="true" className="mt-1 shrink-0" />}
              </button>
            </h3>
            {expanded && <p id={panelId} className={`px-4 pb-5 text-base leading-snug ${tone === "white" ? "text-black" : "text-forest/80"}`}>{item.answer}</p>}
          </li>
        );
      })}
    </ul>
  );
}

export function ClosingCta({ title, description, cta }: { title: ReactNode; description: string; cta: { label: string; to: string } }) {
  return (
    <section ref={revealRef} aria-label="Ajakan bertindak" className="rounded-2xl bg-mint p-5 md:p-10">
      <h2 className="type-h2 text-forest">{title}</h2>
      <p className="mt-4 text-base leading-snug text-forest/80">{description}</p>
      <ArrowLink to={cta.to} className="mt-7">{cta.label}</ArrowLink>
    </section>
  );
}

export type Step = { number: string; title: string; description: string; tone: "blue" | "teal" | "rose" | "paper" | "sun" };

const stepTones: Record<Step["tone"], string> = {
  blue: "bg-brand-blue text-white",
  teal: "bg-brand-green text-white",
  rose: "bg-rose text-white",
  paper: "bg-paper text-forest",
  sun: "bg-sun/60 text-forest",
};

export function StepBadge({ number, tone, className = "" }: Pick<Step, "number" | "tone"> & { className?: string }) {
  return <span className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${stepTones[tone]} ${className}`}>{number}</span>;
}

export function StepTimeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative flex flex-col gap-10">
      <span aria-hidden="true" className="absolute bottom-5 left-5 top-5 w-px bg-sage" />
      {steps.map((step) => (
        <li key={step.title} className="relative flex items-start gap-4">
          <StepBadge number={step.number} tone={step.tone} />
          <div className="pt-1">
            <h3 className="type-title text-forest">{step.title}</h3>
            <p className="mt-1 text-base leading-snug text-forest/80">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
