"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  distance?: number;
  zoomOnHover?: boolean;
  priority?: boolean;
};

/** Image that drifts slightly slower than the page while scrolling. */
export default function ParallaxImage({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  distance = 36,
  zoomOnHover = false,
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden bg-char-2", className)}>
      <m.div
        style={{ y: reduce ? 0 : y }}
        className="absolute inset-x-0 -inset-y-[12%]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover",
            zoomOnHover && "transition-transform duration-700 ease-out group-hover:scale-105",
            imgClassName
          )}
        />
      </m.div>
    </div>
  );
}
