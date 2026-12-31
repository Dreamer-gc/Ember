import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import Reveal from "@/components/ui/Reveal";
import { achievements } from "@/lib/data";

export default function Recognition() {
  return (
    <section
      id="recognition"
      aria-labelledby="recognition-heading"
      className="relative overflow-hidden py-28 lg:py-44"
    >
      <Image
        src="/images/recognition-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-ink via-ink/30 to-ink"
      />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-6 select-none whitespace-nowrap font-display text-[24vw] uppercase leading-none text-white/[0.035]"
      >
        Awwwards
      </p>

      <div className="container-x relative">
        <Reveal>
          <h2
            id="recognition-heading"
            className="font-display text-[clamp(3.25rem,12vw,12rem)] uppercase leading-[0.85] tracking-tight"
          >
            <span className="text-outline-soft">Marketing </span>
            <span className="text-ember">Agency.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <h3 className="text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
              Recognized for work that moves brands forward.
            </h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-mute">
              From Awwwards to the Webbys, our work has been honored for craft, performance and the
              results it creates for our clients. Awards are flattering. The growth they represent
              is the point.
            </p>
            <MagneticButton href="/contact" className="mt-8">
              Start a Project
            </MagneticButton>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.15}>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {achievements.map((item) => (
                <li
                  key={item.label}
                  className="bg-ink/90 p-8 backdrop-blur-sm transition-colors duration-300 hover:bg-char"
                >
                  <p className="font-display text-5xl leading-none tracking-tight text-cream">
                    {item.value}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mute">{item.label}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
