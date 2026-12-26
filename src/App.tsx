import { ThemeProvider } from './lib/theme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturesSection } from './components/FeaturesSection';
import { PrivacySection } from './components/PrivacySection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen flex-col bg-[var(--dm-canvas)] text-[var(--dm-ink)]">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <FeaturesSection />
          <PrivacySection />
          <DownloadSection />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
