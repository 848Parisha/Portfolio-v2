import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { getCaseStudyBySlug, getCaseStudySlugs } from '@/lib/case-studies';

type WorkPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  const slugs = await getCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const study = await getCaseStudyBySlug(params.slug);

  if (!study) {
    return {
      title: 'Case study not found'
    };
  }

  return {
    title: `${study.title} — Case study`,
    description: study.summary
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const study = await getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  return (
    <section className="section-shell">
      <div className="container-grid">
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-line pb-6">
          <Link href="/#work" className="text-sm font-medium text-muted transition hover:text-accent">
            ← Back to work
          </Link>
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-faint">{study.category}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <aside className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-medium uppercase tracking-[0.26em] text-faint">Case study</p>
            <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-text sm:text-5xl">
              {study.title}
            </h1>
            <p className="mt-4 text-lg leading-8 text-muted">{study.headline}</p>

            <dl className="mt-8 space-y-5 border-t border-line pt-8 text-sm leading-7 text-muted">
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-faint">Role</dt>
                <dd className="mt-2">{study.role}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-faint">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {study.stack.map((item) => (
                    <span key={item} className="rounded-full border border-line bg-surface-alt px-3 py-1 text-xs text-muted">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-faint">Result</dt>
                <dd className="mt-2">{study.result}</dd>
              </div>
            </dl>

            <div className="mt-8 grid gap-3">
              {study.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-line bg-surface-alt/70 p-4">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-faint">{metric.label}</p>
                  <p className="mt-2 text-sm leading-7 text-text">{metric.value}</p>
                </div>
              ))}
            </div>
          </aside>

          <article className="space-y-8 rounded-[2rem] border border-line bg-surface/70 p-6 shadow-soft backdrop-blur-xl sm:p-8 lg:p-10">
            <p className="max-w-3xl text-lg leading-8 text-muted">{study.summary}</p>

            <div className="prose-reset max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ children }) => <h2>{children}</h2>,
                  h3: ({ children }) => <h3>{children}</h3>,
                  p: ({ children }) => <p>{children}</p>,
                  ul: ({ children }) => <ul>{children}</ul>,
                  ol: ({ children }) => <ol className="my-6 list-decimal space-y-3 pl-5">{children}</ol>,
                  li: ({ children }) => <li>{children}</li>,
                  blockquote: ({ children }) => <blockquote>{children}</blockquote>,
                  a: ({ href, children }) => (
                    <a href={href ?? '#'} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {children}
                    </a>
                  )
                }}
              >
                {study.content}
              </ReactMarkdown>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}