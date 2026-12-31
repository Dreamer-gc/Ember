import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x flex min-h-[100svh] flex-col items-center justify-center py-32 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ember">Error 404</p>
      <h1 className="headline-xl mt-6">
        <span className="text-outline">Page</span> not found
      </h1>
      <p className="mt-6 max-w-md text-base leading-relaxed text-mute">
        The page you are looking for has moved, been redesigned or never existed. Let&apos;s get you
        back somewhere useful.
      </p>
      <Link
        href="/"
        className="group mt-10 inline-flex items-center gap-3 rounded-full bg-ember px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-cream"
      >
        Back to home
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </main>
  );
}
