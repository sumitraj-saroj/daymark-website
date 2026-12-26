import { useState } from 'react';
import { useTheme } from '../lib/theme-context';
import { REPO_URL } from '../lib/releases';
import logoLight from '../../public/daymark-horizontal-color.svg';
import logoDark from '../../public/daymark-horizontal-on-dark.svg';

const NAV_LINKS = [
  { label: 'Features', href: '#features', external: false },
  { label: 'Privacy', href: '#privacy', external: false },
  { label: 'GitHub', href: REPO_URL, external: true },
] as const;

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const logoSrc = theme === 'dark' ? logoDark : logoLight;
  const nextThemeLabel = theme === 'dark' ? 'Light' : 'Dark';

  return (
    <header className="nav-backdrop sticky top-0 z-50 border-b border-[var(--dm-hairline)]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6"
      >
        <a
          href="#"
          aria-label="Daymark home"
          className="inline-flex min-h-[44px] items-center rounded-lg px-1"
        >
          <img
            src={logoSrc}
            alt="Daymark"
            className="h-6 w-auto select-none"
            width={92}
            height={24}
          />
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-[14px] font-normal text-[var(--dm-text-secondary)] transition-colors duration-150 hover:text-[var(--dm-text)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextThemeLabel.toLowerCase()} mode`}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 text-[14px] font-normal text-[var(--dm-text-secondary)] transition-colors duration-150 hover:text-[var(--dm-text)]"
          >
            {nextThemeLabel}
          </button>

          <a
            href="#download"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--dm-blue)] px-5 text-[14px] font-medium text-[var(--dm-blue-text)] transition-colors duration-150 hover:bg-[var(--dm-blue-hover)]"
          >
            Download
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg px-2.5 text-[14px] font-normal text-[var(--dm-text-secondary)] transition-colors duration-150 hover:text-[var(--dm-text)] md:hidden"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[var(--dm-hairline)] bg-[var(--dm-bg)] px-4 py-2 md:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center px-2 text-[16px] text-[var(--dm-text)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
