import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Avatar from "@/components/ui/Avatar";
import Reveal from "@/components/ui/Reveal";
import { posts, type PostBlock } from "@/lib/data";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type ArticleProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: [post.author.name],
      tags: [post.category],
    },
  };
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-14 text-2xl font-medium tracking-tight sm:text-3xl">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="mt-10 border-l-2 border-ember pl-6 font-display text-2xl uppercase leading-tight tracking-tight text-cream sm:text-3xl">
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="mt-8 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-base leading-relaxed text-paper/90">
              <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 bg-ember" />
              {item}
            </li>
          ))}
        </ul>
      );
    default:
      return <p className="mt-6 text-base leading-relaxed text-paper/85 sm:text-lg">{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const related = posts.filter((item) => item.slug !== post.slug);
  const structuredData = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    articleJsonLd(post),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="main" className="pt-32 lg:pt-40">
        <article className="container-x">
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.2em] text-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-cream">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-cream">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-cream">
                {post.category}
              </li>
            </ol>
          </nav>

          <header className="mx-auto mt-10 max-w-4xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
                {post.category}
              </p>
              <h1 className="mt-5 text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-mute">
                <div className="flex items-center gap-3">
                  <Avatar name={post.author.name} src={post.author.avatar} size={44} />
                  <div>
                    <p className="text-paper">{post.author.name}</p>
                    <p className="text-xs">{post.author.role}</p>
                  </div>
                </div>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.readTime} min read</span>
              </div>
            </Reveal>
          </header>

          <Reveal className="mt-12" delay={0.1}>
            <div className="relative aspect-[16/9] overflow-hidden bg-char-2">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                fill
                priority
                sizes="(min-width: 1440px) 1344px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="mx-auto mt-14 max-w-2xl">
            {post.body.map((block, index) => (
              <Block key={`${block.type}-${index}`} block={block} />
            ))}

            <aside className="mt-16 flex flex-col gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
              <Avatar name={post.author.name} src={post.author.avatar} size={64} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-mute">Written by</p>
                <p className="mt-1 text-lg font-medium">{post.author.name}</p>
                <p className="text-sm text-mute">
                  {post.author.role} at {site.name}.
                </p>
              </div>
              <Link
                href="/contact"
                className="group ml-auto inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:text-ember"
              >
                Work with us
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </aside>
          </div>

          <section aria-labelledby="related-heading" className="mx-auto mt-24 max-w-5xl">
            <h2 id="related-heading" className="headline-md">
              Keep <span className="text-outline">reading</span>
            </h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((item, index) => (
                <li key={item.slug}>
                  <Reveal delay={index * 0.1}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="group flex h-full flex-col border border-line bg-char p-8 transition-colors hover:border-ember"
                    >
                      <p className="text-xs uppercase tracking-[0.2em] text-ember">{item.category}</p>
                      <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight transition-colors group-hover:text-cream">
                        {item.title}
                      </h3>
                      <span className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-mute transition-colors group-hover:text-ember">
                        Read article
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}
