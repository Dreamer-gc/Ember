import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/Logo";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { menuLinks, services } from "@/lib/data";
import { fullAddress, site } from "@/lib/site";

const footerNav = menuLinks.filter((link) => link.label !== "Home");

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative border-t border-line bg-char" aria-labelledby="footer-cta">
      <div className="container-x py-20 lg:py-28">
        <Link href="/contact" className="group block">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">
            Have a project in mind?
          </p>
          <h2
            id="footer-cta"
            className="headline-xl mt-5 max-w-6xl transition-colors"
          >
            <span className="text-outline-soft transition-colors duration-500 group-hover:text-paper">
              Let&apos;s create
            </span>{" "}
            <span className="text-cream">
              something great.
              <ArrowIcon className="ml-3 md:ml-5 h-[0.5em] w-[0.5em] text-ember" />
            </span>
          </h2>
        </Link>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-mute">
              Ember is a full-service digital marketing agency in New York. We build bold brands,
              high-performing websites and growth campaigns for companies that refuse to blend in.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">Navigation</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerNav.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-ember">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href="/#services" className="transition-colors hover:text-ember">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-mute">Contact</h3>
            <address className="mt-5 space-y-3 text-sm not-italic">
              <a
                href={`mailto:${site.email}`}
                className="block text-cream transition-colors hover:text-ember"
              >
                {site.email}
              </a>
              <a
                href={site.phoneHref}
                className="block transition-colors hover:text-ember"
              >
                {site.phone}
              </a>
              <p className="leading-relaxed text-mute">{fullAddress}</p>
            </address>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-mute">
              Follow us
            </h3>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {site.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-ember"
                  >
                    {social.label}
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-xs text-mute md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-cream">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-cream">
                Terms of Service
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="transition-colors hover:text-cream">
                Sitemap
              </a>
            </li>
          </ul>
          <a
            href="#home"
            className="inline-flex items-center gap-2 transition-colors hover:text-cream"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
