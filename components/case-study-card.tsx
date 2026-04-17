import Link from 'next/link';

import type { CaseStudyPreview } from '@/lib/case-studies';

type CaseStudyCardProps = {
  study: CaseStudyPreview;
  index: number;
};

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  return (
    <article className="group glass-panel rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/30 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-3xl leading-none text-faint transition duration-300 group-hover:text-accent">0{index + 1}</span>
            <span className="inline-flex rounded-full border border-line bg-surface-alt px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-accent">
              {study.category}
            </span>
            <span className="text-xs uppercase tracking-[0.24em] text-faint">{study.year}</span>
          </div>

          <h3 className="mt-5 font-display text-3xl font-medium tracking-tight text-text sm:text-[2.25rem]">
            {study.title}
          </h3>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">{study.headline}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{study.summary}</p>

          <Link
            href={`/work/${study.slug}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-text transition group-hover:text-accent"
          >
            Read case study
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="space-y-5 rounded-[1.6rem] border border-line/80 bg-surface-alt/55 p-5 transition duration-300 group-hover:border-accent/25">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-faint">Role</p>
            <p className="mt-2 text-sm leading-7 text-muted">{study.role}</p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-faint">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <li key={item} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-surface/90 px-4 py-3">
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-faint">{metric.label}</p>
                <p className="mt-2 text-sm leading-6 text-text">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}