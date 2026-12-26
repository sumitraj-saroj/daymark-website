import { DOCS_URL, RELEASES_URL, REPO_URL } from '../lib/releases';

const FOOTER_LINKS = [
  { label: 'GitHub', href: REPO_URL },
  { label: 'Releases', href: RELEASES_URL },
  { label: 'Docs', href: DOCS_URL },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[var(--dm-hairline)] bg-[var(--dm-bg-alt)] px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-[14px] text-[var(--dm-text-tertiary)]">Daymark</p>

        <nav aria-label="Footer" className="flex items-center gap-2 sm:gap-4">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center px-3 text-[14px] text-[var(--dm-text-secondary)] transition-colors duration-150 hover:text-[var(--dm-text)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
