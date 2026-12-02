import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, EnvelopeSimple, FilePdf } from '@phosphor-icons/react';
import { MARQUEE_STACK, PROFILE } from '../data/resume';
import { ActionPill } from './ActionPill';

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-24 md:pt-26 pb-6 overflow-hidden"
    >
      {/* Subtle architectural background hairline grid */}
      <div
        className="absolute inset-0 bg-hairline-grid opacity-[0.28] pointer-events-none [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto py-4 md:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 8 Columns: Asymmetric Editorial Typographic Lockup */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2.5 rounded-2xl sm:rounded-full px-3.5 py-2 sm:py-1.5 border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 mb-7"
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)] font-medium">
                01 / Portfolio
              </span>
              <span className="hidden sm:inline text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                B.Tech. AI &amp; Data Science · 2024–2028
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="type-hero font-semibold text-[var(--text-primary)] tracking-[-0.045em]"
            >
              <span className="block">Abhinav</span>
              <span className="block font-display italic font-normal text-[var(--text-primary)] pl-0 md:pl-14 lg:pl-20">
                Praveen<span className="text-[var(--accent)]">.</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 md:mt-9 grid grid-cols-1 sm:grid-cols-12 gap-6 w-full items-start"
            >
              <div className="sm:col-span-8">
                <p className="text-lg sm:text-xl text-[var(--text-secondary)] leading-relaxed max-w-[54ch]">
                  {PROFILE.summary}
                </p>
              </div>
              <div className="sm:col-span-4 flex flex-col gap-1.5 font-mono-tech text-xs text-[var(--text-muted)] border-l border-[var(--border-hairline)] pl-4">
                <span className="uppercase tracking-widest text-[10px]">Focus</span>
                <span className="text-[var(--text-primary)]">Machine Learning &amp; LLMs</span>
                <span className="text-[var(--text-primary)]">Full-Stack Systems</span>
                <span className="text-[var(--text-primary)]">Cloud &amp; Data Pipelines</span>
              </div>
            </motion.div>

            {/* Primary CTAs + Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 md:mt-10 flex flex-wrap items-center gap-3.5"
            >
              <ActionPill
                href="#work"
                variant="primary"
                icon={<ArrowDown size={15} weight="regular" />}
              >
                Explore Selected Work
              </ActionPill>

              <ActionPill
                href={PROFILE.resumeUrl}
                variant="secondary"
                external
                icon={<FilePdf size={15} weight="regular" />}
              >
                Resume PDF
              </ActionPill>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-1"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href="https://leetcode.com/u/abhinav_praveen06/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-1"
              >
                <span>LeetCode · 1,934</span>
                <ArrowUpRight size={13} />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-1"
              >
                <EnvelopeSimple size={14} />
                <span>{PROFILE.email}</span>
              </a>
            </motion.div>
          </div>

          {/* Right 4 Columns: Machined Double-Bezel Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 w-full max-w-[380px] lg:max-w-none mx-auto"
          >
            <div className="relative">
              {/* Subtle architectural offset corner accent */}
              <div
                className="hidden sm:block absolute -top-3 -right-3 w-20 h-20 border-t border-r border-[var(--accent)]/60 rounded-tr-[2.25rem] pointer-events-none"
                aria-hidden="true"
              />

              <div className="bezel-outer group">
                <div className="bezel-inner overflow-hidden relative">
                  <div className="aspect-[3/4] w-full overflow-hidden relative bg-[var(--bg-surface)]">
                    <img
                      src={PROFILE.photoUrl}
                      alt="Portrait of Abhinav Praveen, B.Tech. AI and Data Science undergraduate and full-stack developer"
                      width={960}
                      height={1280}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                    />
                    {/* Subtle editorial bottom gradient for clean metadata legibility */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between text-[#F4F1EA]">
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F4F1EA]/75">
                          Sri Eshwar College
                        </p>
                        <p className="text-sm font-medium tracking-tight">
                          {PROFILE.location}
                        </p>
                      </div>
                      <span className="font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                        2024–2028
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Kinetic Stack Marquee Strip */}
      <div className="relative z-10 w-full border-y border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 py-3.5 marquee-wrap overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-6 px-3">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)] whitespace-nowrap">
                {item}
              </span>
              <span className="w-1 h-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
