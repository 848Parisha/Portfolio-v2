import Link from 'next/link';

export default function WorkNotFound() {
  return (
    <section className="section-shell">
      <div className="container-grid max-w-3xl text-center">
        <p className="text-xs font-medium uppercase tracking-[0.26em] text-faint">Not found</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-text sm:text-5xl">
          That case study does not exist.
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted">The link may be stale, or the study has not been published yet.</p>
        <Link
          href="/#work"
          className="mt-8 inline-flex items-center rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition hover:bg-accent"
        >
          Return to work
        </Link>
      </div>
    </section>
  );
}