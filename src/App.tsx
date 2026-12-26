import { ThemeProvider } from './lib/theme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-[var(--dm-bg)] text-[var(--dm-text)]">
        <Navbar />

        <main className="flex-1">
          <Hero />

          <StorySection
            id="features"
            surface="alt"
            headline="Just write."
            subhead="Text, photos, voice and sketches."
            body="A quiet space for daily thoughts, multi-page entries, and everything that goes with them."
            screenshot={{
              lightName: 'write-light',
              darkName: 'write-dark',
              alt: 'Writing an entry in Daymark',
            }}
          />

          <StorySection
            surface="default"
            headline="Look back."
            subhead="Rediscover what you wrote on this day."
            body="Revisit past years, trace your moods, and see your writing rhythm over time."
            screenshot={{
              lightName: 'look-back-light',
              darkName: 'look-back-dark',
              alt: 'Looking back at past entries in Daymark',
            }}
          />

          <StorySection
            id="privacy"
            surface="alt"
            headline="Private by design."
            subhead="No account. No tracking. Works offline."
            body="Everything stays on your device, protected by a PIN lock and biometrics on Android."
          />

          <StorySection
            surface="default"
            headline="Your cloud. Your keys."
            subhead="Optional end-to-end encrypted sync."
            body="Sync across your devices through Google Drive, Nextcloud, or your own storage—encrypted before it leaves your device."
          />

          <StorySection
            surface="alt"
            headline="Bring your past."
            subhead="Import from Day One. Export anytime."
            body="Bring your existing Day One entries with photos and dates intact, and export to PDF, plain text, or a full backup whenever you want."
          />

          <DownloadSection />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
