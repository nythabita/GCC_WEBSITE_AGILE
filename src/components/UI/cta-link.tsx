import type { MouseEvent, ReactNode } from "react";
import { Link } from "react-router";
import { useTapEffect } from "../motion/useTapEffect";
import { buttonStyles, type ButtonStyleOptions } from "./button-styles";

// CTA link with the sweep effect (.btn-sweep in styles/global.css). On touch the fill shows while
// the finger is down and the page changes once the 300ms sweep has run (useTapEffect).
// `plain`: keep a one-off look from `className` instead of buttonStyles; `fill` then picks the
// sweep colour ("berry" for light links, "light" for dark ones).
type CtaLinkProps = Omit<ButtonStyleOptions, "effect"> & {
  to: string;
  children: ReactNode;
  onClick?: () => void;
  plain?: boolean;
  fill?: "berry" | "light";
};

const NAVIGATE_MS = 400;

export default function CtaLink({ to, children, onClick, variant, size, fullWidth, className = "", plain = false, fill = "berry" }: CtaLinkProps) {
  const tap = useTapEffect({ holdMs: 600, navigateMs: NAVIGATE_MS })(to);
  const classes = plain ? `group btn-sweep ${fill === "light" ? "sweep-light" : ""} ${className}` : buttonStyles({ variant, size, fullWidth, className, effect: "sweep" });
  return (
    <Link
      to={to}
      {...tap}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        tap.onClick(event);
        // A tap delays the page change; run onClick (e.g. closing the menu) with it, not before,
        // or the link unmounts and its pending navigation is cancelled.
        if (event.defaultPrevented) window.setTimeout(() => onClick?.(), NAVIGATE_MS);
        else onClick?.();
      }}
      className={classes}
    >
      {children}
    </Link>
  );
}
