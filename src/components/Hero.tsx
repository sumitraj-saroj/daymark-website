import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { ProductShowcase } from './ProductShowcase';

const REPO_URL = 'https://github.com/sumitraj-saroj/Daymark';

export function Hero() {
  return (
    <section className="relative overflow-x-clip px-6 pb-24 pt-16 sm:pb-32 sm:pt-24">
      {/* Subtle radial atmosphere — ultra-restrained Deep Sage wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] opacity-60 dark:opacity-35"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 0%, var(--dm-accent-soft) 0%, transparent 72%)',
        }}
      />

      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-3.5 py-1 text-[12.5px] font-medium text-[var(--dm-ink-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--dm-accent)]" />
            <span>Android &amp; Linux Desktop · Open-Source · Local-First</span>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <h1 className="mx-auto mt-6 max-w-3xl text-[40px] font-bold leading-[1.06] tracking-[-0.038em] text-[var(--dm-ink)] sm:text-[62px]">
            Your daily journal,{' '}
            <span className="font-serif font-medium italic text-[var(--dm-accent-ink)]">
              yours for good.
            </span>
          </h1>
        </Reveal>

        <Reveal delayMs={120}>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-[1.58] tracking-[-0.01em] text-[var(--dm-ink-secondary)] sm:text-[19px]">
            Daymark is a personal, zero-paywall replacement for Day One. Write in
            rich Markdown, sync end-to-end encrypted through your own cloud, and
            keep every memory in open SQLite on your devices.
          </p>
        </Reveal>

        <Reveal delayMs={180}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#download"
              className="tactile inline-flex h-11 items-center gap-2 rounded-full bg-[var(--dm-accent)] px-6 text-[14.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:bg-[var(--dm-accent-hover)]"
            >
              <ArrowDownToLine className="h-4 w-4" strokeWidth={2} />
              <span>Download Daymark</span>
            </a>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="tactile inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--dm-hairline-strong)] bg-[var(--dm-surface-elevated)] px-5 text-[14.5px] font-medium tracking-[-0.01em] text-[var(--dm-ink)] hover:bg-[var(--dm-surface)]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--dm-ink-tertiary)]" strokeWidth={1.9} />
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={240}>
          <ProductShowcase />
        </Reveal>
      </div>
    </section>
  );
}
