import { DOCS_URL, RELEASES_URL, useLatestReleases } from '../lib/releases';
import { Reveal } from './Reveal';

export function DownloadSection() {
  const { android, linux } = useLatestReleases();

  return (
    <section
      id="download"
      className="scroll-mt-16 bg-[var(--dm-bg)] px-6 py-24 sm:py-36"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--dm-text)] sm:text-[52px] lg:text-[56px]">
            Download Daymark.
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <p className="mx-auto mt-5 max-w-xl text-[19px] leading-[1.45] text-[var(--dm-text-secondary)] sm:text-[22px]">
            Free and open source. No account required.
          </p>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mx-auto mt-14 grid max-w-xl grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
            <div className="flex flex-col items-center">
              <a
                href={android ? android.downloadUrl : RELEASES_URL}
                target={android ? undefined : '_blank'}
                rel={android ? undefined : 'noreferrer'}
                className="inline-flex min-h-[48px] w-full max-w-[240px] items-center justify-center rounded-full bg-[var(--dm-blue)] px-7 text-[17px] font-medium text-[var(--dm-blue-text)] transition-colors duration-150 hover:bg-[var(--dm-blue-hover)]"
              >
                Download for Android
              </a>
              <p className="mt-3 text-[14px] text-[var(--dm-text-tertiary)]">
                Requires Android 10 or later.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <a
                href={linux ? linux.downloadUrl : RELEASES_URL}
                target={linux ? undefined : '_blank'}
                rel={linux ? undefined : 'noreferrer'}
                className="inline-flex min-h-[48px] w-full max-w-[240px] items-center justify-center rounded-full bg-[var(--dm-blue)] px-7 text-[17px] font-medium text-[var(--dm-blue-text)] transition-colors duration-150 hover:bg-[var(--dm-blue-hover)]"
              >
                Download for Linux
              </a>
              <p className="mt-3 text-[14px] text-[var(--dm-text-tertiary)]">
                Requires 64-bit Linux.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={160}>
          <p className="mt-12 text-[15px] text-[var(--dm-text-tertiary)]">
            Looking for technical details or source builds?{' '}
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center text-[var(--dm-blue)] underline-offset-4 hover:underline"
            >
              Read the docs on GitHub
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
