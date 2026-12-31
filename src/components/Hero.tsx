"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { EASE } from "@/components/ui/Reveal";
import Avatar from "@/components/ui/Avatar";
import MagneticButton from "@/components/ui/MagneticButton";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type FloatingShapeProps = {
  src: string;
  sizes: string;
  className?: string;
  distance?: number;
  delay?: number;
};

/** Decorative 3D render that drifts with scroll and gently floats in place. */
function FloatingShape({ src, sizes, className, distance = 60, delay = 0 }: FloatingShapeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      <m.div style={{ y: reduce ? 0 : y }} className="relative aspect-square w-full">
        <m.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay, ease: EASE }}
          className="h-full w-full animate-float-slow"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes={sizes}
            className="object-cover mix-blend-screen"
          />
        </m.div>
      </m.div>
    </div>
  );
}

function HeadlineWord({ children, className, delay }: { children: ReactNode; className?: string; delay: number }) {
  return (
    <span className="-my-[0.08em] inline-block overflow-hidden py-[0.08em] align-bottom">
      <m.span
        className={cn("inline-block", className)}
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        {children}
      </m.span>
    </span>
  );
}

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

const extraAvatars = ["Daniel Reyes", "Priya Nair", "Aarav Mehta"];

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Layered background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,75,37,0.16),transparent_70%),radial-gradient(35%_35%_at_85%_75%,rgba(245,233,154,0.07),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:120px_120px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute right-0 top-[18%] hidden h-[58%] w-[34%] border-l border-t border-white/[0.06] bg-linear-to-bl from-white/[0.035] to-transparent lg:block" />
        <div className="absolute bottom-[12%] left-0 hidden h-[30%] w-[22%] border-r border-t border-white/[0.05] bg-linear-to-tr from-white/[0.03] to-transparent lg:block" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[150vw] max-w-[1700px] animate-spin-slow rounded-full border border-white/[0.05]">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_28px_8px_rgba(255,75,37,0.55)]" />
        </div>
        <div className="absolute left-[14%] top-[24%] h-40 w-40 animate-pulse-ring rounded-full border border-ember/40" />
        <div className="absolute bottom-[14%] right-[16%] hidden h-80 w-80 rounded-full bg-ember/15 blur-[130px] md:block" />
      </div>

      <FloatingShape
        src="/images/hero-shape-1.png"
        sizes="(min-width: 1024px) 36vw, 60vw"
        className="right-[-8%] top-[8%] w-[58vw] max-w-[680px] sm:right-[-4%] sm:w-[42vw] lg:w-[34vw]"
        distance={90}
      />
      <FloatingShape
        src="/images/hero-shape-2.png"
        sizes="(min-width: 1024px) 28vw, 50vw"
        className="bottom-[2%] left-[-10%] w-[48vw] max-w-[480px] sm:left-[-6%] sm:w-[32vw] lg:w-[26vw]"
        distance={60}
        delay={0.2}
      />

      <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-32 pt-36 lg:pb-36">
        <m.p
          {...fadeIn(0.15)}
          className="mb-6 flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-cream/90 sm:text-sm"
        >
          <span className="h-px w-10 bg-ember" aria-hidden="true" />
          We specialize in building websites &amp; digital experiences.
        </m.p>

        <h1 id="hero-title" className="headline-hero">
          <span className="sr-only">
            Ember is a digital marketing agency that builds websites and digital experiences for
            ambitious brands.
          </span>
          <HeadlineWord delay={0.3}>Digital</HeadlineWord>
          <br />
          <HeadlineWord
            delay={0.45}
            className="bg-linear-to-r from-[#fdf6cf] via-cream to-[#e4d064] bg-clip-text text-transparent"
          >
            Marketing
          </HeadlineWord>
        </h1>

        <div className="mt-12 grid items-end gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <m.p {...fadeIn(0.7)} className="max-w-md text-base leading-relaxed text-mute lg:col-span-4">
            {site.description}
          </m.p>
          <m.div {...fadeIn(0.85)} className="lg:col-span-4 lg:flex lg:justify-center">
            <MagneticButton href="/contact">Get Started</MagneticButton>
          </m.div>
          <m.div {...fadeIn(1)} className="flex items-center gap-4 lg:col-span-4 lg:justify-end">
            <div className="flex -space-x-3">
              <Image
                src="/images/avatar-1.jpg"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border-2 border-ink object-cover"
              />
              {extraAvatars.map((name) => (
                <Avatar key={name} name={name} size={44} className="border-2 border-ink" />
              ))}
            </div>
            <div>
              <p className="font-display text-2xl leading-none tracking-tight">
                18k+ <span className="text-cream">satisfied customers</span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-mute">
                <span className="text-ember" aria-hidden="true">
                  ★★★★★
                </span>
                <span className="sr-only">Rated 4.9 out of 5. </span>
                4.9 average rating
              </p>
            </div>
          </m.div>
        </div>
      </div>

      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="absolute inset-x-0 bottom-0 hidden border-t border-line/70 md:block"
      >
        <div className="container-x flex items-center justify-between py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-mute">
          <a href="#about" className="inline-flex items-center gap-2 transition-colors hover:text-cream">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            Scroll to explore
          </a>
          <span>New York — working worldwide</span>
          <span>Est. {site.founded}</span>
        </div>
      </m.div>
    </section>
  );
}
