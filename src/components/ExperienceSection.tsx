import { motion } from 'framer-motion';
import { Briefcase, MapPin } from '@phosphor-icons/react';
import { EXPERIENCES } from '../data/resume';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-24 md:py-36 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Label Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-baseline gap-4 mb-4">
              <span className="type-section-num font-semibold text-[var(--accent)]">03</span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Experience
              </span>
            </div>
            <h2
              id="experience-heading"
              className="type-section-title font-semibold text-[var(--text-primary)]"
            >
              Industry{' '}
              <span className="font-display italic font-normal block sm:inline">
                Internships
              </span>
            </h2>
            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-[36ch]">
              Hands-on software engineering across full-stack MERN commerce systems and
              production AI assessment platforms built with Gemini, TypeScript, and Supabase.
            </p>

            <div className="mt-8 inline-flex items-center gap-2.5 font-mono-tech text-xs text-[var(--text-secondary)] px-3.5 py-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <Briefcase size={14} weight="light" className="text-[var(--accent)]" />
              <span>2 Completed Internships · 2025–2026</span>
            </div>
          </div>

          {/* Right Ledger Column */}
          <div className="lg:col-span-8 space-y-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="bezel-outer"
              >
                <div className="bezel-inner p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[var(--border-hairline)]">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono-tech text-xs text-[var(--accent)] font-medium">
                        {exp.num}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {exp.company}
                      </h3>
                    </div>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)] shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="font-display italic text-2xl text-[var(--text-primary)]">
                      {exp.role}
                    </p>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                      <MapPin size={13} weight="light" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {exp.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-base text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span
                          className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-fill)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
