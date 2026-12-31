import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/CaseStudies";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { projects } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore Ember's selected case studies: brand identity systems, 3D product campaigns, high-performance websites and immersive digital experiences.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Case Studies | Ember Digital Marketing Agency",
    description:
      "Brand identity, web design and digital experience case studies by Ember, a New York digital marketing agency.",
    url: "/portfolio",
    type: "website",
  },
};

export default function PortfolioPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Case Studies", path: "/portfolio" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main id="main" className="pt-36 lg:pt-44">
        <section aria-labelledby="portfolio-heading" className="container-x">
          <Reveal>
            <SectionLabel>Portfolio</SectionLabel>
            <h1 id="portfolio-heading" className="headline-xl mt-6">
              Case <span className="text-outline">Studies</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
              Selected projects across brand identity, web design and digital experience. Every
              engagement is measured the same way: by the attention it earns and the growth it
              creates.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                delay={index % 2 === 1 ? 0.1 : 0}
                className={index % 2 === 1 ? "md:mt-24" : undefined}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ))}
          </div>

          {projects.map((project) => (
            <section
              key={project.slug}
              aria-labelledby={`${project.slug}-details`}
              className="mt-24 grid gap-8 border-t border-line pt-10 lg:grid-cols-12"
            >
              <Reveal className="lg:col-span-4">
                <h2 id={`${project.slug}-details`} className="font-display text-3xl uppercase tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-mute">
                  {project.client} · {project.year}
                </p>
              </Reveal>
              <Reveal className="lg:col-span-4" delay={0.1}>
                <p className="text-base leading-relaxed text-mute">{project.description}</p>
              </Reveal>
              <Reveal className="lg:col-span-4" delay={0.2}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">Results</h3>
                <ul className="mt-4 space-y-2">
                  {project.results.map((result) => (
                    <li key={result} className="flex items-center gap-3 text-sm">
                      <span aria-hidden="true" className="h-1.5 w-1.5 bg-ember" />
                      {result}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>
          ))}

          <Reveal className="mt-24 border border-line bg-char p-8 text-center sm:p-12">
            <h2 className="headline-md">Want results like these?</h2>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-cream"
            >
              Start a project
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </Reveal>
        </section>
      </main>
    </>
  );
}
