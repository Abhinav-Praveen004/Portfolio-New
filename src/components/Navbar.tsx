import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FilePdf, Moon, Sun } from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Honors', href: '#achievements' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent-fill)] z-50 pointer-events-none"
        aria-hidden="true"
      />

      <header className="fixed top-4 inset-x-0 z-50 px-4 md:px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Brand & Live Status Pill */}
          <a
            href="#top"
            className="pointer-events-auto inline-flex items-center gap-3 rounded-full px-4 py-2 bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border-hairline)] shadow-[var(--shadow-ambient)] hover:border-[var(--border-strong)] transition-colors duration-300 min-h-[44px]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-fill)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-fill)]" />
            </span>
            <span className="text-sm font-medium tracking-tight text-[var(--text-primary)]">
              Abhinav Praveen
            </span>
            <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)] border-l border-[var(--border-hairline)] pl-3">
              AI &amp; Full-Stack
            </span>
          </a>

          {/* Desktop Center Navigation Island */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border-hairline)] shadow-[var(--shadow-ambient)]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-full text-xs font-medium tracking-tight text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-mono-tech uppercase tracking-wider bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors duration-300 shadow-[var(--shadow-ambient)] min-h-[44px]"
            >
              <FilePdf size={15} weight="light" />
              <span>Resume</span>
              <ArrowUpRight size={13} weight="light" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="w-11 h-11 rounded-full flex items-center justify-center bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border-hairline)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors duration-300 shadow-[var(--shadow-ambient)] cursor-pointer active:scale-95"
            >
              {theme === 'dark' ? (
                <Sun size={18} weight="light" />
              ) : (
                <Moon size={18} weight="light" />
              )}
            </button>

            {/* Mobile morphing menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center bg-[var(--bg-elevated)] backdrop-blur-xl border border-[var(--border-hairline)] text-[var(--text-primary)] shadow-[var(--shadow-ambient)] cursor-pointer relative"
            >
              <span className="sr-only">Menu</span>
              <div className="w-4 h-3 relative flex flex-col justify-between items-center">
                <span
                  className={`block w-4 h-[1.5px] bg-current transition-transform duration-300 ease-[var(--ease-tactile)] ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block w-4 h-[1.5px] bg-current transition-transform duration-300 ease-[var(--ease-tactile)] ${
                    menuOpen ? '-translate-y-[5px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[var(--bg-canvas)]/95 backdrop-blur-2xl flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.05 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between py-3 border-b border-[var(--border-hairline)]"
                >
                  <span className="font-display text-4xl tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4 pt-6 border-t border-[var(--border-hairline)]">
              <div className="flex flex-wrap gap-4 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)]"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)]"
                >
                  Resume PDF ↗
                </a>
              </div>
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">{PROFILE.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
