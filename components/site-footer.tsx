import { siteMeta } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-6">
      <div className="container-grid flex flex-col gap-3 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {siteMeta.name}</p>
        <p>Built with intention, structure, and restraint.</p>
      </div>
    </footer>
  );
}