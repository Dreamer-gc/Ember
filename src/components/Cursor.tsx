"use client";

import { m, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribeMediaQuery(callback: () => void) {
  const finePointer = window.matchMedia("(pointer: fine)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  finePointer.addEventListener("change", callback);
  reduceMotion.addEventListener("change", callback);
  return () => {
    finePointer.removeEventListener("change", callback);
    reduceMotion.removeEventListener("change", callback);
  };
}

function getCursorEnabled() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Decorative cursor follower: an orange dot with an expanding ring that
 * grows over interactive elements. Desktop pointers only, disabled when the
 * visitor prefers reduced motion. The native cursor stays visible.
 */
export default function Cursor() {
  const enabled = useSyncExternalStore(subscribeMediaQuery, getCursorEnabled, () => false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = { stiffness: 600, damping: 40, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target instanceof Element ? event.target : null;
      setHovering(Boolean(target?.closest("a, button, [data-cursor='hover']")));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <m.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block"
    >
      <m.div
        animate={{ scale: hovering ? 2.2 : 1, opacity: hovering ? 0.5 : 0.9 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="-ml-2 -mt-2 h-4 w-4 rounded-full bg-ember"
      />
      <m.div
        animate={{ scale: hovering ? 1.1 : 0.4, opacity: hovering ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute -ml-6 -mt-6 h-12 w-12 rounded-full border border-ember/80"
      />
    </m.div>
  );
}
