import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that govern the use of the Ember Digital Agency website and services.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    heading: "Use of this website",
    body: "By accessing ember.agency you agree to use its content for lawful purposes only. You may not reproduce, distribute or exploit the material on this site without written permission from Ember Digital Agency.",
  },
  {
    heading: "Services and proposals",
    body: "Descriptions of services on this website are informational. Specific deliverables, timelines and fees for any engagement are defined in a signed proposal or agreement, which takes precedence over the content of this site.",
  },
  {
    heading: "Intellectual property",
    body: "All trademarks, case studies, imagery and text on this website are the property of Ember Digital Agency or its clients and are protected by applicable intellectual property laws.",
  },
  {
    heading: "Case study figures",
    body: "Metrics presented in our case studies reflect the results observed for specific clients at a specific point in time. Results vary depending on market, product and execution, and similar outcomes are not guaranteed.",
  },
  {
    heading: "Limitation of liability",
    body: "This website is provided \"as is\" without warranties of any kind. Ember Digital Agency is not liable for any damages arising from the use of this website or reliance on its content.",
  },
  {
    heading: "Governing law",
    body: "These terms are governed by the laws of the State of New York, United States, without regard to conflict of law principles.",
  },
];

export default function TermsPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main id="main" className="pt-36 lg:pt-44">
        <div className="container-x pb-24 lg:pb-32">
          <Reveal>
            <SectionLabel>Legal</SectionLabel>
            <h1 className="headline-md mt-6">Terms of Service</h1>
            <p className="mt-4 text-sm text-mute">Last updated: December 1, 2026</p>
          </Reveal>
          <div className="mx-auto mt-14 max-w-2xl space-y-12">
            {sections.map((section) => (
              <section key={section.heading} aria-labelledby={`terms-${section.heading.replace(/\s+/g, "-")}`}>
                <h2 id={`terms-${section.heading.replace(/\s+/g, "-")}`} className="text-2xl font-medium tracking-tight">
                  {section.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-mute">{section.body}</p>
              </section>
            ))}
            <p className="border-t border-line pt-8 text-sm text-mute">
              See also our{" "}
              <Link href="/privacy" className="text-cream underline-offset-4 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
