import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  className?: string;
  delay?: number;
  sizes?: string;
};

export function ProjectCard({ project, className, delay = 0, sizes }: ProjectCardProps) {
  const href = `/portfolio#${project.slug}`;

  return (
    <article id={project.slug} className={cn("group relative", className)}>
      <Reveal delay={delay}>
        <Link
          href={href}
          aria-label={`View the ${project.title} case study`}
          className="relative block"
        >
          <ParallaxImage
            src={project.image}
            alt={project.imageAlt}
            sizes={sizes ?? "(min-width: 768px) 50vw, 100vw"}
            className={cn("w-full", project.aspect)}
            zoomOnHover
          />
          <span
            aria-hidden="true"
            className="absolute right-5 top-5 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-cream text-ink opacity-0 shadow-lg transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-5 w-5" strokeWidth={2.4} />
          </span>
        </Link>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl uppercase leading-none tracking-tight md:text-3xl">
              <Link href={href} className="transition-colors hover:text-ember">
                {project.title}
              </Link>
            </h3>
            <ul aria-label="Project tags" className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-mute"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <span className="shrink-0 font-display text-sm tracking-widest text-mute">
            {project.year}
          </span>
        </div>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">{project.description}</p>
      </Reveal>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <section id="case-studies" aria-labelledby="case-heading" className="relative py-24 lg:py-40">
      <div className="container-x">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Selected Work</SectionLabel>
            <h2 id="case-heading" className="headline-xl mt-6">
              Case <span className="text-outline">Study</span>
            </h2>
            <p className="mt-4 text-lg text-mute">That Shouts</p>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:text-ember"
          >
            All projects
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-12 lg:mt-24">
          <ProjectCard project={projects[0]} className="md:col-span-7" sizes="(min-width: 768px) 58vw, 100vw" />
          <ProjectCard project={projects[1]} className="md:col-span-5 md:mt-32" delay={0.1} sizes="(min-width: 768px) 42vw, 100vw" />
          <ProjectCard project={projects[2]} className="md:col-span-5 md:-mt-10" sizes="(min-width: 768px) 42vw, 100vw" />
          <ProjectCard project={projects[3]} className="md:col-span-7 md:mt-24" delay={0.1} sizes="(min-width: 768px) 58vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
