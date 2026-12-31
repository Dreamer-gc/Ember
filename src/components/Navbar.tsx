"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import { EASE } from "@/components/ui/Reveal";
import { menuLinks, pagesMenu, primaryNav } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pagesOpen, setPagesOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close overlays whenever the route changes (setState during render pattern).
  const [previousPath, setPreviousPath] = useState(pathname);
  if (previousPath !== pathname) {
    setPreviousPath(pathname);
    setMenuOpen(false);
    setPagesOpen(false);
  }

  // Full-screen menu: lock scroll, move focus inside, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      menuButton?.focus();
    };
  }, [menuOpen]);

  // Pages dropdown: close on outside press or Escape.
  useEffect(() => {
    if (!pagesOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      if (pagesRef.current && !pagesRef.current.contains(event.target as Node)) {
        setPagesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPagesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pagesOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    cn(
      "relative px-4 py-2 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 hover:text-cream",
      isActive(href) ? "text-ember" : "text-paper/80"
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "wrap flex h-16 items-center justify-between gap-6 rounded-2xl border px-4 transition-all duration-500 sm:px-6",
          scrolled || menuOpen
            ? "border-white/10 bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((link) =>
            link.label === "Pages" ? (
              <div
                key={link.label}
                ref={pagesRef}
                className="relative"
                onMouseEnter={() => setPagesOpen(true)}
                onMouseLeave={() => setPagesOpen(false)}
                onBlur={(event) => {
                  if (!pagesRef.current?.contains(event.relatedTarget as Node)) setPagesOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={pagesOpen}
                  aria-haspopup="true"
                  aria-controls="pages-menu"
                  onClick={() => setPagesOpen(true)}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-cream",
                    pagesOpen ? "text-ember" : "text-paper/80"
                  )}
                >
                  Pages
                  <ChevronDown
                    aria-hidden="true"
                    className={cn("h-3.5 w-3.5 transition-transform duration-300", pagesOpen && "rotate-180")}
                  />
                </button>
                <AnimatePresence>
                  {pagesOpen && (
                    <m.div
                      id="pages-menu"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="absolute left-0 top-full w-60 rounded-xl border border-white/10 bg-ink/95 p-2 backdrop-blur-xl"
                    >
                      <ul className="flex flex-col">
                        {pagesMenu.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block rounded-lg px-4 py-2.5 text-sm text-paper/80 transition-colors hover:bg-white/5 hover:text-ember"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={linkClass(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-sm font-medium text-paper/80 transition-colors hover:text-cream xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-ember" strokeWidth={2.2} aria-hidden="true" />
            {site.phone}
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition-colors duration-300 hover:border-ember hover:text-ember"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-0 top-0 h-px w-full bg-current transition-all duration-300",
                  menuOpen && "top-1/2 -translate-y-1/2 rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-all duration-300",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute bottom-0 left-0 h-px w-full bg-current transition-all duration-300",
                  menuOpen && "bottom-1/2 translate-y-1/2 -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink"
          >
            <div className="wrap flex h-[4.5rem] items-center justify-between px-5 sm:px-8">
              <Logo />
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper transition-colors hover:border-ember hover:text-ember"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Menu" className="wrap flex flex-1 flex-col justify-center px-5 sm:px-8">
              <ul className="flex flex-col">
                {menuLinks.map((link, index) => (
                  <li key={link.href}>
                    <m.div
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 + index * 0.06, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        className="group flex items-center gap-4 py-1 font-display text-[12vw] uppercase leading-[1] tracking-tight text-paper transition-colors hover:text-ember sm:text-6xl lg:text-7xl"
                      >
                        <span className="font-sans text-xs tracking-[0.2em] text-ember">
                          0{index + 1}
                        </span>
                        {link.label}
                      </Link>
                    </m.div>
                  </li>
                ))}
              </ul>
            </nav>

            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="wrap flex flex-wrap items-end justify-between gap-6 border-t border-white/10 px-5 py-6 sm:px-8"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-mute">Get in touch</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 block text-lg text-cream hover:underline"
                >
                  {site.email}
                </a>
                <a href={site.phoneHref} className="block text-sm text-paper/70 hover:text-cream">
                  {site.phone}
                </a>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {site.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-paper/70 transition-colors hover:text-ember"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
