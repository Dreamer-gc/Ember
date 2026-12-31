import MagneticButton from "@/components/ui/MagneticButton";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { stats } from "@/lib/data";
import { site } from "@/lib/site";

/** Abstract agency mark: orbit rings around an ember diamond. */
function AgencyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none">
      <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
      <rect x="49" y="49" width="22" height="22" fill="#FF4B25" transform="rotate(45 60 60)" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative py-24 lg:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionLabel>About Us</SectionLabel>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-mute">
                Founded in New York in {site.founded}, Ember is a team of strategists, designers and
                engineers who believe great design is measured by the results it creates. We partner
                with ambitious brands to build digital experiences that earn attention and keep it.
              </p>
              <MagneticButton href="/contact" variant="outline" className="mt-8">
                Get Started
              </MagneticButton>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <h2
              id="about-heading"
              className="text-[2rem] font-medium leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.25rem]"
            >
              We are a forward-thinking{" "}
              <span className="text-cream">design &amp; development</span> agency specializing in
              creating custom digital solutions.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-14 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-3">
                  <dt className="text-xs uppercase tracking-[0.2em] text-mute">{stat.label}</dt>
                  <dd className="font-display text-6xl leading-none tracking-tight md:text-7xl">
                    {stat.value.replace(/[+%]$/, "")}
                    <span className="text-ember">{stat.value.match(/[+%]$/)?.[0]}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="relative mt-16 grid grid-cols-12 gap-4 md:gap-6">
            <Reveal className="col-span-7">
              <ParallaxImage
                src="/images/about-team.jpg"
                alt="The Ember creative team reviewing website wireframes together in a dark studio"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full"
              />
            </Reveal>
            <Reveal className="col-span-5 mt-16 md:mt-28" delay={0.15}>
              <ParallaxImage
                src="/images/about-studio.jpg"
                alt="Ember studio workspace with three monitors showing dark website designs and warm orange lighting"
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="aspect-[3/4] w-full"
              />
            </Reveal>
            <Reveal className="absolute -bottom-8 left-8 md:-left-12" delay={0.3}>
              <AgencyMark className="h-28 w-28 text-cream drop-shadow-[0_0_30px_rgba(245,233,154,0.25)] md:h-40 md:w-40" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
