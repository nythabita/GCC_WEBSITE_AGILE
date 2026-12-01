import { Link } from "react-router";
import { useTapEffect } from "../motion/useTapEffect";

// Pill link (adapted from a public Tailwind button): a circle sweeps in from the left while the
// arrow turns to point right. Each effect is listed three times: mouse (`hover:`), touch
// (`data-pressed:`, set by useTapEffect) and keyboard (`focus-visible:`).
// light: white pill that fills berry. berry: berry pill that fills white.
type Tone = "light" | "berry";

const tones: Record<Tone, { base: string; circle: string; active: string; arrow: string; path: string }> = {
  light: {
    base: "border-gray-50 bg-gray-50 text-gray-800",
    circle: "before:bg-berry",
    active:
      "hover:text-gray-50 hover:before:left-0 hover:before:scale-150 data-pressed:text-gray-50 data-pressed:before:left-0 data-pressed:before:scale-150 focus-visible:text-gray-50 focus-visible:before:left-0 focus-visible:before:scale-150",
    arrow: "border-gray-700 group-hover:bg-gray-50 group-data-pressed:bg-gray-50 group-focus-visible:bg-gray-50",
    path: "fill-gray-800",
  },
  berry: {
    base: "border-berry bg-berry text-white",
    circle: "before:bg-gray-50",
    active:
      "hover:text-gray-800 hover:before:left-0 hover:before:scale-150 data-pressed:text-gray-800 data-pressed:before:left-0 data-pressed:before:scale-150 focus-visible:text-gray-800 focus-visible:before:left-0 focus-visible:before:scale-150",
    arrow: "border-white group-hover:bg-berry group-data-pressed:bg-berry group-focus-visible:bg-berry",
    path: "fill-white",
  },
};

const base =
  "group relative isolate flex min-h-[52px] items-center justify-center gap-2 overflow-hidden rounded-full border-2 px-4 py-2 text-center text-base leading-snug shadow-xl transition-colors duration-300 min-[390px]:text-lg lg:font-semibold";

// The circle: parked off the left edge, 700ms with a mouse, 300ms while a finger is down.
const circle =
  "before:absolute before:-left-full before:top-1/2 before:-z-10 before:aspect-square before:w-full before:-translate-y-1/2 before:rounded-full before:transition-all before:duration-700 data-pressed:before:duration-300";

const arrow =
  "size-8 shrink-0 rotate-45 rounded-full border p-2 transition-all duration-300 ease-linear group-hover:rotate-90 group-hover:border-transparent group-data-pressed:rotate-90 group-data-pressed:border-transparent group-focus-visible:rotate-90 group-focus-visible:border-transparent";

export default function DetailButton({ to, label, tone = "light", className = "" }: { to: string; label: string; tone?: Tone; className?: string }) {
  // Stay pressed until after the page changes, so the 300ms sweep can finish.
  const tap = useTapEffect({ holdMs: 600, navigateMs: 400 });
  const t = tones[tone];
  return (
    <Link to={to} {...tap(to)} className={`${base} ${t.base} ${circle} ${t.circle} ${t.active} ${className}`}>
      {label}
      <svg viewBox="0 0 16 19" aria-hidden="true" className={`${arrow} ${t.arrow}`}>
        <path className={t.path} d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
      </svg>
    </Link>
  );
}
