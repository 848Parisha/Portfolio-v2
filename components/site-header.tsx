'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { navItems, siteMeta } from '@/lib/site';
import { ThemeToggle } from '@/components/theme-toggle';

const sectionIds = ['hero', ...navItems.map((item) => item.href.replace('#', ''))];

export function SiteHeader() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const syncWithHash = () => {
      const currentHash = window.location.hash.replace('#', '');

      if (currentHash && sectionIds.includes(currentHash)) {
        setActiveSection(currentHash);
      }
    };

    const observedSections = sectionIds
      .map((sectionId) => document.getElementById(sectionId))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6]
      }
    );

    observedSections.forEach((section) => observer.observe(section));
    syncWithHash();
    window.addEventListener('hashchange', syncWithHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', syncWithHash);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/92 backdrop-blur-xl">
      <div className="container-grid flex h-20 items-center justify-between gap-4">
        <div className="min-w-0">
          <Link href="/#hero" className="block font-display text-xl font-semibold tracking-tight text-text">
            {siteMeta.name}
          </Link>
          <p className="mt-1 hidden text-xs uppercase tracking-[0.26em] text-faint sm:block">
            {siteMeta.role} · {siteMeta.company}
          </p>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-6">
          <ul className="flex items-center gap-2 overflow-x-auto rounded-full border border-line bg-surface px-2 py-1 sm:gap-3 sm:px-3">
            {navItems.map((item) => {
              const itemId = item.href.replace('#', '');
              const isActive = activeSection === itemId;

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={[
                      'inline-flex items-center rounded-full px-3 py-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition',
                      isActive ? 'bg-text text-bg' : 'text-muted hover:bg-surface-alt hover:text-text'
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}