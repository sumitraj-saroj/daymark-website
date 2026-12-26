import { Database, Fingerprint, KeyRound, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const PILLARS = [
  {
    icon: Database,
    title: 'Local-First SQLite Storage',
    description:
      'Your entire journal lives in a standard SQLite database (WAL mode, FTS5, sqlite-vec) on your Android phone and Linux desktop. Inspect, script, or back it up directly.',
  },
  {
    icon: Fingerprint,
    title: 'Argon2id App Lock & Biometrics',
    description:
      'Protect your journal with an Argon2id PIN stored in flutter_secure_storage, Android Biometrics, FLAG_SECURE screenshot blocking, and automatic privacy blur on backgrounding.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Subscriptions. Zero Telemetry.',
    description:
      'No accounts to create, no analytics SDKs, no paywalled sync tiers, and no required paid API keys. Daymark works completely offline out of the box.',
  },
  {
    icon: KeyRound,
    title: 'Zero Vendor Lock-In',
    description:
      'Entries are stored as clean CommonMark + HTML5 embeds with lossless JSON, Obsidian Markdown, and PDF Book exports—so your writing outlives any single app.',
  },
] as const;

export function PrivacySection() {
  return (
    <section
      id="privacy"
      className="border-t border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[var(--dm-accent-ink)] uppercase">
              Privacy &amp; Ownership
            </p>
            <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--dm-ink)] sm:text-[44px]">
              Your thoughts are not a{' '}
              <span className="font-serif font-medium italic">subscription.</span>
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[var(--dm-ink-secondary)]">
              A personal journal holds decades of private life. Daymark is architected
              so you never have to trust a third-party server with your memories.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-hairline)] sm:grid-cols-2">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delayMs={index * 60} className="h-full">
                <div className="flex h-full flex-col justify-between bg-[var(--dm-canvas)] p-7 sm:p-9">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] text-[var(--dm-accent-ink)]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 text-[19px] font-bold tracking-[-0.02em] text-[var(--dm-ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.62] text-[var(--dm-ink-secondary)]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
