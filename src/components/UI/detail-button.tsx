import { Link } from "react-router";
import { useTapEffect } from "../motion/useTapEffect";

// Pill link to a program's detail page (adapted from a public Tailwind button). A berry circle
// sweeps in from the left while the arrow turns to point right.
// Each effect is listed three times: mouse (`hover:`), touch (`data-pressed:`, set by useTapEffect)
// and keyboard (`focus-visible:`).
const base =
  "group relative isolate flex min-h-[52px] items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-gray-50 bg-gray-50 px-4 py-2 text-center text-base leading-snug text-gray-800 shadow-xl transition-colors duration-300 min-[390px]:text-lg lg:font-semibold";

// The circle: parked off the left edge, 700ms with a mouse, 300ms on touch.
const circle =
  "before:absolute before:-left-full before:top-1/2 before:-z-10 before:aspect-square before:w-full before:-translate-y-1/2 before:rounded-full before:bg-berry before:transition-all before:duration-700 [@media(hover:none)]:before:duration-300";

const active =
  "hover:text-gray-50 hover:before:left-0 hover:before:scale-150 data-pressed:text-gray-50 data-pressed:before:left-0 data-pressed:before:scale-150 focus-visible:text-gray-50 focus-visible:before:left-0 focus-visible:before:scale-150";

const arrow =
  "size-8 shrink-0 rotate-45 rounded-full border border-gray-700 p-2 transition-all duration-300 ease-linear group-hover:rotate-90 group-hover:border-transparent group-hover:bg-gray-50 group-data-pressed:rotate-90 group-data-pressed:border-transparent group-data-pressed:bg-gray-50 group-focus-visible:rotate-90 group-focus-visible:border-transparent group-focus-visible:bg-gray-50";

export default function DetailButton({ to, label, className = "" }: { to: string; label: string; className?: string }) {
  // Stay pressed until after the page changes, so the 300ms sweep can finish.
  const tap = useTapEffect({ holdMs: 600, navigateMs: 400 });
  return (
    <Link to={to} {...tap(to)} className={`${base} ${circle} ${active} ${className}`}>
      {label}
      <svg viewBox="0 0 16 19" aria-hidden="true" className={arrow}>
        <path className="fill-gray-800" d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z" />
      </svg>
    </Link>
  );
}
