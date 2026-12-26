import { AppScreenshot } from './AppScreenshot';
import { Reveal } from './Reveal';

interface StorySectionProps {
  id?: string;
  surface: 'default' | 'alt';
  headline: string;
  subhead: string;
  body?: string;
  screenshot?: {
    lightName: string;
    darkName: string;
    alt: string;
  };
}

export function StorySection({
  id,
  surface,
  headline,
  subhead,
  body,
  screenshot,
}: StorySectionProps) {
  const bgClass =
    surface === 'alt' ? 'bg-[var(--dm-bg-alt)]' : 'bg-[var(--dm-bg)]';

  return (
    <section
      id={id}
      className={`${bgClass} scroll-mt-16 px-6 py-24 sm:py-36`}
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--dm-text)] sm:text-[52px] lg:text-[56px]">
            {headline}
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <p className="mx-auto mt-5 max-w-2xl text-[20px] font-medium leading-[1.38] tracking-[-0.015em] text-[var(--dm-text-secondary)] sm:text-[26px]">
            {subhead}
          </p>
        </Reveal>

        {body && (
          <Reveal delayMs={100}>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.55] text-[var(--dm-text-tertiary)] sm:text-[18px]">
              {body}
            </p>
          </Reveal>
        )}
      </div>

      {screenshot && (
        <Reveal delayMs={140}>
          <AppScreenshot
            lightName={screenshot.lightName}
            darkName={screenshot.darkName}
            alt={screenshot.alt}
          />
        </Reveal>
      )}
    </section>
  );
}
