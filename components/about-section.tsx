import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/motion';
import { SectionHeading } from '@/components/section-heading';

const principles = [
  {
    title: 'Clarity over decoration',
    body: 'I prefer decisions that reduce interpretation work for users and for the team building the product.'
  },
  {
    title: 'Systems before scale',
    body: 'A product gets easier to grow when the operating model is small enough to understand and repeat.'
  },
  {
    title: 'Respect user time',
    body: 'The best products do less, but they do it with more confidence and less friction.'
  }
] as const;

export function AboutSection() {
  return (
    <section id="about" className="section-shell">
      <div className="container-grid">
        <MotionReveal>
          <SectionHeading
            eyebrow="About"
            title="Human enough to explain, structured enough to ship."
            description="My work sits between product judgment and operational execution. I care about the reasoning behind a product as much as the interface people see."
          />
        </MotionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <MotionReveal className="space-y-6 text-lg leading-[1.88] text-muted" delay={0.08}>
            <p>
              I’m a co-founder and COO who spends a lot of time on the uncomfortable middle layer where priorities,
              user expectations, and execution limits all collide. That is usually where the real product decisions live.
            </p>
            <p>
              I like products that feel thoughtful because the underlying system is thoughtful. Clean structure, honest
              defaults, and restraint are not aesthetics to me. They are how you make software easier to trust.
            </p>
            <p>
              My best work tends to come from translating vague goals into a concrete operating shape: who the product is
              for, what it should not do, and what the smallest viable path to value looks like.
            </p>
          </MotionReveal>

          <MotionStagger className="grid gap-4" delayChildren={0.14}>
            {principles.map((principle) => (
              <MotionStaggerItem key={principle.title}>
                <article className="rounded-[1.6rem] border border-line/70 bg-surface-alt/55 p-5 transition duration-300 hover:border-accent/30">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-faint">Working principle</p>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-text">{principle.title}</h3>
                  <p className="mt-3 text-base leading-[1.82] text-muted">{principle.body}</p>
                </article>
              </MotionStaggerItem>
            ))}
          </MotionStagger>
        </div>
      </div>
    </section>
  );
}