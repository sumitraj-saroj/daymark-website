import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../lib/theme-context';
import logoLight from '../../public/daymark-horizontal-color.svg';
import logoDark from '../../public/daymark-horizontal-on-dark.svg';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Download', href: '#download' },
] as const;

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const logoSrc = theme === 'dark' ? logoDark : logoLight;

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-13 max-w-5xl items-center justify-between rounded-full px-4 sm:px-5 transition-[background-color,box-shadow,border-color] duration-200 ${
          scrolled
            ? 'liquid-glass'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <a
          href="#"
          className="tactile flex items-center rounded-full focus-visible:outline-offset-4"
          aria-label="Daymark home"
        >
          <img
            src={logoSrc}
            alt="Daymark"
            className="h-6 w-auto select-none sm:h-[26px]"
            width={90}
            height={26}
          />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium tracking-[-0.01em] text-[var(--dm-ink-secondary)] transition-colors duration-150 hover:text-[var(--dm-ink)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/sumitraj-saroj/Daymark"
            target="_blank"
            rel="noreferrer"
            className="text-[13.5px] font-medium tracking-[-0.01em] text-[var(--dm-ink-secondary)] transition-colors duration-150 hover:text-[var(--dm-ink)]"
          >
            GitHub
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="tactile inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] text-[var(--dm-ink-secondary)] hover:border-[var(--dm-hairline-strong)] hover:text-[var(--dm-ink)] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.9} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.9} />
            )}
          </button>

          <a
            href="#download"
            className="tactile inline-flex h-8 items-center rounded-full bg-[var(--dm-accent)] px-3.5 text-[13px] font-semibold tracking-[-0.01em] text-white hover:bg-[var(--dm-accent-hover)]"
          >
            Download
          </a>
        </div>
      </nav>
    </header>
  );
}
