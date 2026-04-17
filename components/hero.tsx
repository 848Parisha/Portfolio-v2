import Link from 'next/link';

import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion';
import { contactEmail, heroHighlights, siteMeta } from '@/lib/site';

export function Hero() {
  return (
    <section id="hero" className="section-shell pt-16 sm:pt-20 lg:pt-24">
      <div className="container-grid grid items-end gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.9fr)] lg:gap-12">
        <MotionReveal className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-accent">
            {siteMeta.role} at {siteMeta.company}
          </p>
          <h1 className="mt-5 font-display text-5xl font-medium tracking-tight text-text sm:text-6xl lg:text-[5.2rem] lg:leading-[0.94]">
            I build products that earn <span className="text-accent">trust</span> before they ask for attention.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.06rem] leading-[1.86] text-muted sm:text-[1.17rem] sm:leading-[1.9]">
            I work where product decisions become operating systems: clarifying what to build, shaping the constraints,
            and making sure the result feels calm, honest, and worth returning to.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#work"
              className="inline-flex items-center rounded-full bg-text px-5 py-3 text-sm font-medium text-bg transition duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              View selected work
            </Link>
            <Link
              href={`mailto:${contactEmail}`}
              className="group inline-flex items-center gap-2 px-1 py-3 text-sm font-medium text-muted transition hover:text-accent"
            >
              Start a conversation
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </MotionReveal>

        <MotionReveal className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:justify-self-end lg:max-w-md" delay={0.08}>
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-faint">Current focus</p>

          <MotionStagger className="mt-6 space-y-4" delayChildren={0.12}>
            {heroHighlights.map((item, index) => (
              <MotionStaggerItem key={item} className="flex items-start gap-4 rounded-2xl bg-surface-alt/70 px-4 py-4">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
                  0{index + 1}
                </span>
                <p className="text-sm leading-7 text-muted">{item}</p>
              </MotionStaggerItem>
            ))}
          </MotionStagger>

          <div className="mt-6 border-t border-line pt-6">
            <p className="text-sm leading-7 text-muted">
              Building for small teams, product-led operators, and founders who want fewer guesses and more systems.
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}