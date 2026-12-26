import { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { RELEASES_URL, REPO_URL, useLatestReleases } from '../lib/releases';
import { Reveal } from './Reveal';

const LINUX_BUILD_COMMANDS = `git clone ${REPO_URL}.git
cd Daymark
flutter pub get
flutter build linux --release`;

export function DownloadSection() {
  const { status, android, linux } = useLatestReleases();
  const [showBuildSteps, setShowBuildSteps] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyBuild = async () => {
    try {
      await navigator.clipboard.writeText(LINUX_BUILD_COMMANDS);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
  };

  return (
    <section
      id="download"
      className="border-t border-[var(--dm-hairline)] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[var(--dm-accent-ink)] uppercase">
              Download
            </p>
            <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--dm-ink)] sm:text-[44px]">
              Start writing on{' '}
              <span className="font-serif font-medium italic">your devices.</span>
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[var(--dm-ink-secondary)]">
              Free, open-source, and offline-ready. Releases are fetched directly from
              GitHub with zero installers or tracking wrappers.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Android Download Card */}
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline-strong)] bg-[var(--dm-surface)] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--dm-accent-border)] bg-[var(--dm-accent-soft)] text-[var(--dm-accent-ink)]">
                    <Smartphone className="h-5 w-5" strokeWidth={1.85} />
                  </div>

                  <span className="rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface-elevated)] px-3 py-1 font-mono text-[11.5px] text-[var(--dm-ink-secondary)]">
                    {status === 'loading'
                      ? 'Checking releases…'
                      : android
                        ? android.releaseTag
                        : 'arm64 APK'}
                  </span>
                </div>

                <h3 className="mt-6 text-[24px] font-bold tracking-[-0.025em] text-[var(--dm-ink)]">
                  Android
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                  Native Flutter build with floating Liquid Glass navigation, Android
                  Biometrics, haptics, Home Screen widget, and quick shortcuts.
                </p>

                {android ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--dm-ink-tertiary)]">
                    <span className="font-mono text-[var(--dm-ink-secondary)]">
                      {android.fileName}
                    </span>
                    {android.sizeLabel && (
                      <span className="tabular-nums">· {android.sizeLabel}</span>
                    )}
                    {android.publishedLabel && (
                      <span>· {android.publishedLabel}</span>
                    )}
                  </div>
                ) : (
                  <p className="mt-5 text-[12.5px] text-[var(--dm-ink-tertiary)]">
                    Direct <code className="font-mono">daymark-release.apk</code> builds are
                    published on GitHub Releases.
                  </p>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={android ? android.downloadUrl : RELEASES_URL}
                  target={android ? undefined : '_blank'}
                  rel={android ? undefined : 'noreferrer'}
                  className="tactile flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--dm-accent)] px-5 text-[14.5px] font-semibold tracking-[-0.01em] text-white hover:bg-[var(--dm-accent-hover)]"
                >
                  {android ? (
                    <>
                      <ArrowDownToLine className="h-4 w-4" strokeWidth={2} />
                      <span>Download {android.fileName}</span>
                    </>
                  ) : (
                    <>
                      <span>Get Android APK on GitHub</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </>
                  )}
                </a>

                <div className="flex items-center justify-between text-[12.5px] text-[var(--dm-ink-tertiary)]">
                  <span>Android 10+ (arm64-v8a)</span>
                  <a
                    href={android ? android.releaseUrl : RELEASES_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[var(--dm-ink-secondary)] hover:text-[var(--dm-ink)]"
                  >
                    All releases →
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Linux Desktop Download Card */}
          <Reveal delayMs={80} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[26px] border border-[var(--dm-hairline)] bg-[var(--dm-surface)] p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--dm-hairline-strong)] bg-[var(--dm-surface-elevated)] text-[var(--dm-ink)]">
                    <Monitor className="h-5 w-5" strokeWidth={1.85} />
                  </div>

                  <span className="rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface-elevated)] px-3 py-1 font-mono text-[11.5px] text-[var(--dm-ink-secondary)]">
                    {status === 'loading'
                      ? 'Checking releases…'
                      : linux
                        ? linux.releaseTag
                        : 'GTK3 · x86_64'}
                  </span>
                </div>

                <h3 className="mt-6 text-[24px] font-bold tracking-[-0.025em] text-[var(--dm-ink)]">
                  Linux Desktop
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-[var(--dm-ink-secondary)]">
                  Resizable 3-pane split view, floating inset sidebar, keyboard
                  shortcuts (<code className="font-mono text-[13px]">Ctrl+K</code>,{' '}
                  <code className="font-mono text-[13px]">Ctrl+N</code>), and local HTTP
                  MCP server.
                </p>

                {linux ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--dm-ink-tertiary)]">
                    <span className="font-mono text-[var(--dm-ink-secondary)]">
                      {linux.fileName}
                    </span>
                    {linux.sizeLabel && (
                      <span className="tabular-nums">· {linux.sizeLabel}</span>
                    )}
                    {linux.publishedLabel && <span>· {linux.publishedLabel}</span>}
                  </div>
                ) : (
                  <p className="mt-5 text-[12.5px] text-[var(--dm-ink-tertiary)]">
                    Check GitHub Releases for packaged builds (<code className="font-mono">.AppImage</code>,{' '}
                    <code className="font-mono">.deb</code>, <code className="font-mono">.tar.gz</code>) or build
                    directly from source.
                  </p>
                )}
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={linux ? linux.downloadUrl : RELEASES_URL}
                  target={linux ? undefined : '_blank'}
                  rel={linux ? undefined : 'noreferrer'}
                  className="tactile flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--dm-hairline-strong)] bg-[var(--dm-surface-elevated)] px-5 text-[14.5px] font-semibold tracking-[-0.01em] text-[var(--dm-ink)] hover:bg-[var(--dm-canvas)]"
                >
                  {linux ? (
                    <>
                      <ArrowDownToLine className="h-4 w-4" strokeWidth={2} />
                      <span>Download {linux.fileName}</span>
                    </>
                  ) : (
                    <>
                      <span>View GitHub Releases</span>
                      <ArrowUpRight className="h-4 w-4 text-[var(--dm-ink-tertiary)]" strokeWidth={2} />
                    </>
                  )}
                </a>

                <button
                  type="button"
                  onClick={() => setShowBuildSteps((open) => !open)}
                  aria-expanded={showBuildSteps}
                  className="flex w-full items-center justify-between rounded-xl px-1 py-1 text-[12.5px] font-medium text-[var(--dm-ink-secondary)] transition-colors hover:text-[var(--dm-ink)] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-[var(--dm-accent-ink)]" />
                    Build Linux from source
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      showBuildSteps ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showBuildSteps && (
                  <div className="rounded-2xl border border-[var(--dm-hairline)] bg-[var(--dm-canvas)] p-4">
                    <div className="flex items-center justify-between gap-2 text-[11.5px] text-[var(--dm-ink-tertiary)]">
                      <span>Requires Flutter 3.50+, clang, cmake, ninja, gtk+-3.0, libsecret-1, sqlite3</span>
                      <button
                        type="button"
                        onClick={handleCopyBuild}
                        className="tactile inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--dm-hairline)] bg-[var(--dm-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--dm-ink-secondary)] hover:text-[var(--dm-ink)] cursor-pointer"
                      >
                        {copiedCmd ? (
                          <>
                            <Check className="h-3 w-3 text-[var(--dm-accent-ink)]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-2.5 overflow-x-auto rounded-xl bg-[var(--dm-surface)] p-3 font-mono text-[11.5px] leading-relaxed text-[var(--dm-ink-secondary)]">
                      <code>{LINUX_BUILD_COMMANDS}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
