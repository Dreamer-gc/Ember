import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { posts } from "@/lib/data";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog — Insights on Design, Marketing & Digital Strategy",
  description:
    "Articles from the Ember team on bold typography, design systems, SEO, web performance and turning websites into growth engines.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Ember Digital Marketing Agency",
    description:
      "Insights on design, marketing and digital strategy from the Ember team.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main id="main" className="pt-36 lg:pt-44">
        <section aria-labelledby="blog-heading" className="container-x">
          <Reveal>
            <SectionLabel>Blog</SectionLabel>
            <h1 id="blog-heading" className="headline-xl mt-6">
              Insights <span className="text-outline">&amp; Ideas</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
              Notes from the studio on design, technology and marketing: what we are learning,
              testing and shipping.
            </p>
          </Reveal>

          <ul className="mt-20 divide-y divide-line border-y border-line">
            {posts.map((post, index) => (
              <li key={post.slug}>
                <Reveal delay={index * 0.08}>
                  <article className="group grid gap-8 py-12 md:grid-cols-12 md:items-center">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block overflow-hidden bg-char-2 md:col-span-5"
                      aria-label={`Read ${post.title}`}
                    >
                      <div className="relative aspect-[16/10]">
                        <Image
                          src={post.cover}
                          alt={post.coverAlt}
                          fill
                          sizes="(min-width: 768px) 42vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </Link>
                    <div className="md:col-span-7">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.2em] text-mute">
                        <span className="text-ember">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={post.date}>{formatDate(post.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime} min read</span>
                      </p>
                      <h2 className="mt-4 text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
                        <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-ember">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-4 max-w-xl text-base leading-relaxed text-mute">{post.excerpt}</p>
                      <div className="mt-6 flex items-center gap-3">
                        <Avatar name={post.author.name} src={post.author.avatar} size={40} />
                        <div className="text-sm">
                          <p className="text-paper">{post.author.name}</p>
                          <p className="text-xs text-mute">{post.author.role}</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
