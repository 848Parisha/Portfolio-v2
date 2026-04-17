import Link from 'next/link';

import { MotionReveal } from '@/components/motion';
import { contactEmail, linkedInUrl } from '@/lib/site';

export function ContactSection() {
  return (
    <section id="contact" className="section-shell">
      <div className="container-grid">
        <MotionReveal className="glass-panel rounded-[2rem] px-6 py-12 text-center sm:px-10 lg:px-16 lg:py-16">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-faint">Contact</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-medium tracking-tight text-text sm:text-5xl">
            Building a product that needs sharper thinking?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted">
            Reach out if you want to discuss product direction, operating structure, or a portfolio review with less
            fluff and more clarity.
          </p>

          <Link
            href={`mailto:${contactEmail}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-text px-6 py-3 text-sm font-medium text-bg transition duration-300 hover:-translate-y-0.5 hover:bg-accent"
          >
            Start a conversation
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
          <div className="mt-4">
            <Link
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-muted transition hover:text-accent"
            >
              LinkedIn
            </Link>
          </div>
          <p className="mt-4 text-sm text-faint">{contactEmail}</p>
        </MotionReveal>
      </div>
    </section>
  );
}