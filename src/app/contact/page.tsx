import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/ui/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Ember. Tell us about your goals and a strategist will reply within one business day. Based in New York, working worldwide.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Ember Digital Marketing Agency",
    description: "Start a project with Ember. We reply within one business day.",
    url: "/contact",
    type: "website",
  },
};

const steps = [
  {
    title: "Intro call",
    text: "A 30-minute conversation about your goals, timeline and budget. No pitch, just questions.",
  },
  {
    title: "Proposal",
    text: "Within three days you receive a scoped proposal with deliverables, timeline and investment.",
  },
  {
    title: "Kickoff",
    text: "Once approved, your dedicated team starts within a week. You get a single point of contact throughout.",
  },
];

export default function ContactPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main id="main" className="pt-36 lg:pt-44">
        <section aria-labelledby="contact-heading" className="container-x">
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <h1 id="contact-heading" className="headline-xl mt-6">
              Let&apos;s build <span className="text-cream">something great.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
              Tell us where you want to go. We will bring the strategy, design and engineering to
              get you there.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5">
              <Reveal delay={0.1}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">
                  Contact details
                </h2>
                <ul className="mt-6 space-y-5 text-base">
                  <li className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                    <a href={`mailto:${site.email}`} className="text-cream hover:underline">
                      {site.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                    <a href={site.phoneHref} className="hover:underline">
                      {site.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                    <address className="not-italic leading-relaxed">{fullAddress}</address>
                  </li>
                </ul>
              </Reveal>

              <Reveal delay={0.2} className="mt-14">
                <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">
                  What happens next
                </h2>
                <ol className="mt-6 space-y-6">
                  {steps.map((step, index) => (
                    <li key={step.title} className="flex gap-5">
                      <span className="font-display text-2xl leading-none text-ember">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-mute">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal delay={0.3} className="mt-14 border border-line bg-char p-8">
                <p className="font-display text-2xl uppercase leading-tight tracking-tight">
                  Prefer to talk first?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  Call us Monday to Friday, 9am to 6pm ET. We are a small team, so you will always
                  speak to someone who works on the projects.
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-cream hover:text-ember"
                >
                  {site.phone}
                </a>
              </Reveal>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}
