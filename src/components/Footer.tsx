import { useTheme } from '../lib/theme-context';
import logoLight from '../../public/daymark-horizontal-color.svg';
import logoDark from '../../public/daymark-horizontal-on-dark.svg';

const REPO_URL = 'https://github.com/sumitraj-saroj/Daymark';

const FOOTER_LINKS = [
  { label: 'GitHub Repository', href: REPO_URL },
  { label: 'Releases', href: `${REPO_URL}/releases` },
  { label: 'System Design', href: `${REPO_URL}/blob/main/docs/SYSTEM_DESIGN.md` },
  { label: 'Design System', href: `${REPO_URL}/blob/main/docs/DESIGN_SYSTEM.md` },
  { label: 'Product Spec', href: `${REPO_URL}/blob/main/docs/PRD.md` },
] as const;

export function Footer() {
  const { theme } = useTheme();
  const logoSrc = theme === 'dark' ? logoDark : logoLight;

  return (
    <footer className="border-t border-[var(--dm-hairline)] bg-[var(--dm-surface)]">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2.5">
            <img
              src={logoSrc}
              alt="Daymark"
              className="h-5 w-auto select-none"
              width={72}
              height={20}
            />
            <p className="max-w-sm text-[13px] leading-relaxed text-[var(--dm-ink-tertiary)]">
              Personal, local-first daily journal for Android and Linux desktop.
              Zero subscriptions. Zero vendor lock-in.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-medium text-[var(--dm-ink-secondary)] transition-colors duration-150 hover:text-[var(--dm-ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--dm-hairline)] pt-6 text-[12px] text-[var(--dm-ink-tertiary)] sm:flex-row sm:items-center sm:justify-between">
          <p>Built with Flutter, SQLite, and open standards.</p>
          <p className="font-mono text-[11.5px]">sumitraj-saroj/Daymark</p>
        </div>
      </div>
    </footer>
  );
}
