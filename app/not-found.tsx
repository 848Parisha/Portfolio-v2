import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section-shell">
      <div className="container-grid max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-faint">404</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-text sm:text-5xl">Page not found.</h1>
        <p className="mt-5 text-lg leading-8 text-muted">The page may have moved or never existed.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition hover:bg-accent"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}