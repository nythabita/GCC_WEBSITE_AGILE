import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { useNavigate } from "react-router";

// Touch screens have no hover, and a link changes page the moment the finger lifts, so a tap
// effect is easy to miss. On touch this switches `data-pressed` on as soon as the finger lands,
// keeps it briefly after release, then navigates. Pair it with CSS on `[data-pressed]`.
// Mouse, keyboard and reduced-motion clicks are untouched.
const isTouch = () => window.matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches;

// holdMs: how long the effect stays fully on after the finger lifts.
// navigateMs: when the page changes. With the defaults, part of the fade-out is visible first.
export function useTapEffect({ holdMs = 150, navigateMs = 300 } = {}) {
  const navigate = useNavigate();
  const timers = useRef<number[]>([]);
  const clearTimers = () => timers.current.forEach(window.clearTimeout);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const release = (element: HTMLElement) => window.setTimeout(() => element.removeAttribute("data-pressed"), holdMs);

  // Spread the result on a link: <Link to="/x" {...tap("/x")}>
  return (to: string) => ({
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (!isTouch()) return;
      clearTimers();
      event.currentTarget.setAttribute("data-pressed", "");
    },
    // The finger turned into a scroll or long press: not a tap.
    onPointerCancel: (event: PointerEvent<HTMLElement>) => event.currentTarget.removeAttribute("data-pressed"),
    // Fallback for a finger that lifts without producing a click; onClick replaces this timer.
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      if (isTouch()) timers.current = [release(event.currentTarget)];
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (!isTouch() || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      const element = event.currentTarget;
      clearTimers();
      element.setAttribute("data-pressed", "");
      timers.current = [release(element), window.setTimeout(() => navigate(to), navigateMs)];
    },
  });
}
