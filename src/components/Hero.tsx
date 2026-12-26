import { AppScreenshot } from './AppScreenshot';
import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section className="bg-[var(--dm-bg)] px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <h1 className="mx-auto max-w-3xl text-[42px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--dm-text)] sm:text-[64px] lg:text-[72px]">
            Your journal.
            <br />
            Yours for good.
          </h1>
        </Reveal>

        <Reveal delayMs={60}>
          <p className="mx-auto mt-6 max-w-xl text-[19px] leading-[1.45] tracking-[-0.01em] text-[var(--dm-text-secondary)] sm:text-[24px]">
            Free and open source, for Android and Linux.
          </p>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-9 flex justify-center">
            <a
              href="#download"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--dm-blue)] px-8 text-[17px] font-medium text-[var(--dm-blue-text)] transition-colors duration-150 hover:bg-[var(--dm-blue-hover)]"
            >
              Download
            </a>
          </div>
        </Reveal>
      </div>

      <Reveal delayMs={180}>
        <AppScreenshot
          lightName="hero-light"
          darkName="hero-dark"
          alt="Daymark journal app"
          priority
        />
      </Reveal>
    </section>
  );
}
