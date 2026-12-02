import { useEffect, useState } from 'react';
import { ArrowLeft } from '@phosphor-icons/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { ExperienceSection } from './components/ExperienceSection';
import { AchievementsAndProfiles } from './components/AchievementsAndProfiles';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { ActionPill } from './components/ActionPill';

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark';
  const stored = localStorage.getItem('ap-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const isNotFound =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ap-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0B0B0C' : '#F4F1EA');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  if (isNotFound) {
    return (
      <div className="min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <div className="grain-overlay" aria-hidden="true" />
        <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-4">
          404 · Route Not Found
        </span>
        <h1 className="type-hero font-display italic font-normal">Lost in space.</h1>
        <p className="mt-4 text-base text-[var(--text-secondary)] max-w-md">
          The page you requested does not exist on this portfolio.
        </p>
        <div className="mt-8">
          <ActionPill href="/" icon={<ArrowLeft size={15} weight="light" />}>
            Return Home
          </ActionPill>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[var(--bg-canvas)] text-[var(--text-primary)] relative">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[var(--accent-fill)] focus:text-[var(--accent-ink)] focus:font-mono-tech focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Fixed pointer-events-none architectural grain texture */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <SelectedWork />
        <ExperienceSection />
        <AchievementsAndProfiles />
        <CertificationsSection />
        <SkillsSection />
      </main>

      <ContactFooter />
    </div>
  );
}

export default App;
