"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { awards } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Awards() {
  const [active, setActive] = useState(0);

  return (
    <section id="awards" aria-labelledby="awards-heading" className="relative py-24 lg:py-32">
      <div className="container-x">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Awards &amp; Recognition</SectionLabel>
            <h2 id="awards-heading" className="headline-md mt-6">
              Honors we&apos;ve <span className="text-cream">earned</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mute">
            A record of the work our clients trusted us to build, and the judges who agreed.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul
            className="mt-12 border-t border-line"
            onMouseLeave={() => setActive(0)}
          >
            {awards.map((award, index) => {
              const isActive = index === active;
              return (
                <li key={`${award.name}-${award.year}`}>
                  <div
                    onMouseEnter={() => setActive(index)}
                    className={cn(
                      "grid grid-cols-2 items-center gap-y-2 border-b border-line px-3 py-6 transition-colors duration-300 md:grid-cols-12 md:px-5",
                      isActive ? "bg-ember text-ink" : "hover:bg-white/[0.03]"
                    )}
                  >
                    <span className="col-span-2 font-display text-xl uppercase leading-none tracking-tight md:col-span-5 md:text-2xl">
                      {award.name}
                    </span>
                    <span
                      className={cn(
                        "text-sm md:col-span-3",
                        isActive ? "text-ink/80" : "text-mute"
                      )}
                    >
                      {award.organization}
                    </span>
                    <span
                      className={cn(
                        "text-sm md:col-span-2",
                        isActive ? "text-ink/80" : "text-mute"
                      )}
                    >
                      {award.category}
                    </span>
                    <span className="flex items-center justify-end gap-2 font-display text-xl tracking-tight md:col-span-2">
                      {award.year}
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 transition-all duration-300",
                          isActive ? "translate-x-0 translate-y-0 opacity-100" : "translate-x-1 translate-y-1 opacity-0"
                        )}
                      />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
