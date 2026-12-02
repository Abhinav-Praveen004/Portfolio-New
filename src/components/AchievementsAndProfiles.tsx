import { motion } from 'framer-motion';
import { ArrowUpRight, Code, GraduationCap, Medal } from '@phosphor-icons/react';
import { ACHIEVEMENTS, CODING_PROFILES, EDUCATION } from '../data/resume';

export function AchievementsAndProfiles() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-24 md:py-36 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-3 flex items-baseline gap-4">
            <span className="type-section-num font-semibold text-[var(--accent)]">04</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Recognition
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="achievements-heading"
              className="type-section-title font-semibold text-[var(--text-primary)]"
            >
              Honors, Coding &amp;{' '}
              <span className="font-display italic font-normal">Academics</span>
            </h2>
            <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase tracking-widest">
              Verified Benchmarks
            </p>
          </div>
        </div>

        {/* Band A: Asymmetric National Achievements (7 / 5 split) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={idx === 0 ? 'lg:col-span-7 bezel-outer' : 'lg:col-span-5 bezel-outer'}
            >
              <div className="bezel-inner p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                      <Medal size={14} weight="light" />
                      {item.tag}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono-tech text-xs text-[var(--text-muted)] mt-1.5">
                    {item.organization}
                  </p>

                  <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                  <span className="font-display italic text-2xl text-[var(--text-primary)]">
                    {item.highlightMetric}
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors min-h-[44px]"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Band B: Competitive Coding Profiles (2x2 Asymmetric/Clean Matrix) */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 mb-6">
            <Code size={17} weight="light" className="text-[var(--accent)]" />
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Competitive Coding &amp; Platform Profiles
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CODING_PROFILES.map((profile, idx) => (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between min-h-[168px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    {profile.platform}
                  </span>
                  <ArrowUpRight
                    size={16}
                    weight="light"
                    className="text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {profile.metric}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                    {profile.subtext}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Band C: Academic Ledger */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 mb-6">
            <GraduationCap size={17} weight="light" className="text-[var(--accent)]" />
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Education Ledger
            </h3>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <span className="md:col-span-2 font-mono-tech text-xs text-[var(--text-muted)]">
                  {edu.period}
                </span>
                <div className="md:col-span-7">
                  <p className="text-base sm:text-lg font-medium tracking-tight text-[var(--text-primary)]">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mt-0.5">{edu.institution}</p>
                </div>
                <span className="md:col-span-3 md:text-right font-mono-tech text-sm font-medium text-[var(--accent)]">
                  {edu.score}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
