"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import ArrowIcon from "./ArrowIcon";

type Variant = "primary" | "outline" | "ghost";

type MagneticButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  strength?: number;
  arrow?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
};

const base =
  "group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300";

const variants: Record<Variant, string> = {
  primary: "bg-ember text-ink hover:bg-cream",
  outline: "border border-paper/25 text-paper hover:border-ember hover:text-ember",
  ghost: "text-paper hover:text-ember",
};

/** Button or link that gently follows the cursor while hovered. */
export default function MagneticButton({
  children,
  href,
  variant = "primary",
  className,
  strength = 0.3,
  arrow = true,
  type = "button",
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 220, damping: 18, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const classes = cn(base, variants[variant], className);

  return (
    <m.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={classes} onClick={onClick}>
          <span>{children}</span>
          {arrow && <ArrowIcon />}
        </Link>
      ) : (
        <button type={type} className={classes} onClick={onClick}>
          <span>{children}</span>
          {arrow && <ArrowIcon />}
        </button>
      )}
    </m.div>
  );
}
