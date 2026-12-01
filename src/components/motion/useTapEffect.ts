import { useEffect, useRef, type MouseEvent } from "react";
import { useNavigate } from "react-router";

// Touch screens have no hover, and a link changes page the moment the finger lifts, so a tap
// effect is never seen. On touch this switches `data-pressed` on, lets it fade, then navigates.
// Pair it with CSS on `[data-pressed]`. Mouse, keyboard and reduced-motion clicks are untouched.
const HOLD_MS = 150; // effect stays fully on
const NAVIGATE_MS = 300; // page changes; part of the fade-out is visible before this

export function useTapEffect() {
  const navigate = useNavigate();
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  return (to: string) => (event: MouseEvent<HTMLElement>) => {
    const touch = window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches;
    if (!touch || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const element = event.currentTarget;
    timers.current.forEach(window.clearTimeout);
    element.setAttribute("data-pressed", "");
    timers.current = [
      window.setTimeout(() => element.removeAttribute("data-pressed"), HOLD_MS),
      window.setTimeout(() => navigate(to), NAVIGATE_MS),
    ];
  };
}
