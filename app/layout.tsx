import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import type { ReactNode } from 'react';

import '@/app/globals.css';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { siteMeta } from '@/lib/site';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700']
});

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: `${siteMeta.name} — ${siteMeta.role}`,
  description: siteMeta.description,
  openGraph: {
    title: `${siteMeta.name} — ${siteMeta.role}`,
    description: siteMeta.description
  }
};

const themeBootstrap = `
(function() {
  try {
    var storedTheme = localStorage.getItem('theme');
    var preferredDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = storedTheme ? storedTheme : (preferredDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (error) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} bg-bg text-text`}>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <div className="min-h-screen">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}