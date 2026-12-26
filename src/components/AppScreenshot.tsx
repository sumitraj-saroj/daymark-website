import { useTheme } from '../lib/theme-context';

const screenshotModules = import.meta.glob<string>(
  '../assets/screenshots/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' },
);

function resolveScreenshot(name: string): string | null {
  for (const [path, url] of Object.entries(screenshotModules)) {
    const file = path.split('/').pop()?.replace(/\.(png|jpe?g|webp)$/i, '');
    if (file === name) return url;
  }
  return null;
}

interface AppScreenshotProps {
  /** Base filename without extension in `src/assets/screenshots/`, e.g. `hero-light`. */
  lightName: string;
  /** Base filename without extension in `src/assets/screenshots/`, e.g. `hero-dark`. */
  darkName: string;
  alt: string;
  priority?: boolean;
}

export function AppScreenshot({
  lightName,
  darkName,
  alt,
  priority = false,
}: AppScreenshotProps) {
  const { theme } = useTheme();
  const src =
    theme === 'dark'
      ? (resolveScreenshot(darkName) ?? resolveScreenshot(lightName))
      : (resolveScreenshot(lightName) ?? resolveScreenshot(darkName));

  if (!src) {
    return null;
  }

  return (
    <div className="mx-auto mt-14 w-full max-w-5xl sm:mt-16">
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="mx-auto block w-full rounded-[20px] shadow-[var(--dm-shot-shadow)] sm:rounded-[28px]"
      />
    </div>
  );
}
