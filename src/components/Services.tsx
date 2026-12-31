"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EASE } from "@/components/ui/Reveal";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="services" aria-labelledby="services-heading" className="relative py-24 lg:py-40">
      <div className="container-x">
        <Reveal className="mx-auto max-w-4xl text-center">
          <SectionLabel className="justify-center">What we do</SectionLabel>
          <h2 id="services-heading" className="headline-xl mt-6">
            Our <span className="text-outline">Services</span>
          </h2>
          <p className="mt-5 text-lg text-mute">Services That Define Brands</p>
        </Reveal>

        <ul className="mt-16 divide-y divide-line border-y border-line lg:mt-20">
          {services.map((service, index) => {
            const open = index === openIndex;
            const panelId = `service-panel-${service.id}`;
            const triggerId = `service-trigger-${service.id}`;

            return (
              <li key={service.id}>
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-8"
                  >
                    <span
                      className={cn(
                        "w-10 shrink-0 font-display text-sm tracking-widest transition-colors",
                        open ? "text-ember" : "text-mute"
                      )}
                    >
                      {service.number}
                    </span>
                    <span
                      className={cn(
                        "font-display text-[clamp(1.75rem,4.5vw,3.75rem)] uppercase leading-none tracking-tight transition-all duration-500 sm:group-hover:translate-x-2",
                        open ? "text-ember" : "text-paper group-hover:text-cream"
                      )}
                    >
                      {service.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ember text-ink transition-transform duration-500 sm:h-12 sm:w-12",
                        open && "rotate-45"
                      )}
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.5} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <m.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-8 pb-10 sm:pl-[4.5rem] md:grid-cols-12 md:gap-10">
                        <div className="md:col-span-6">
                          <p className="max-w-xl text-base leading-relaxed text-mute">
                            {service.description}
                          </p>
                          <ul className="mt-6 space-y-2.5">
                            {service.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3 text-sm text-paper/90"
                              >
                                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-ember" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={`/contact?service=${service.id}`}
                            className="group mt-8 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:text-ember"
                          >
                            See Details
                            <ArrowUpRight
                              aria-hidden="true"
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                          </Link>
                        </div>
                        <m.div
                          className="md:col-span-6"
                          initial={{ opacity: 0, scale: 1.06 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-char-2">
                            <Image
                              src={service.image}
                              alt={service.imageAlt}
                              fill
                              sizes="(min-width: 768px) 45vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                        </m.div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
