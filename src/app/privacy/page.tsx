import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Ember Digital Agency collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    heading: "Information we collect",
    body: "When you contact us through our form, we collect the information you choose to share, such as your name, email address, company and project details. We use this information solely to respond to your inquiry and prepare a proposal.",
  },
  {
    heading: "How we use information",
    body: "We use the information you provide to communicate with you about your project, deliver our services and, where you have consented, send occasional updates about our work. We never sell your data to third parties.",
  },
  {
    heading: "Cookies and analytics",
    body: "Our website uses a minimal set of cookies to understand aggregate traffic patterns and improve the experience. You can disable cookies in your browser settings without affecting the core functionality of the site.",
  },
  {
    heading: "Data retention",
    body: "We retain inquiry data for as long as necessary to handle your request and for a reasonable period thereafter in case you wish to follow up. You may request deletion of your data at any time by emailing hello@ember.agency.",
  },
  {
    heading: "Your rights",
    body: "Depending on your location, you may have the right to access, correct or delete the personal information we hold about you. To exercise these rights, contact us at hello@ember.agency and we will respond within 30 days.",
  },
  {
    heading: "Contact",
    body: "Questions about this policy can be directed to Ember Digital Agency, 245 Mercer Street, Suite 4, New York, NY 10012, or by email at hello@ember.agency.",
  },
];

export default function PrivacyPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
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
            <h1 className="headline-md mt-6">Privacy Policy</h1>
            <p className="mt-4 text-sm text-mute">Last updated: December 1, 2026</p>
          </Reveal>
          <div className="mx-auto mt-14 max-w-2xl space-y-12">
            {sections.map((section) => (
              <section key={section.heading} aria-labelledby={`privacy-${section.heading.replace(/\s+/g, "-")}`}>
                <h2 id={`privacy-${section.heading.replace(/\s+/g, "-")}`} className="text-2xl font-medium tracking-tight">
                  {section.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-mute">{section.body}</p>
              </section>
            ))}
            <p className="border-t border-line pt-8 text-sm text-mute">
              See also our{" "}
              <Link href="/terms" className="text-cream underline-offset-4 hover:underline">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
