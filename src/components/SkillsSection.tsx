import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/resume';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 md:py-36 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-3 flex items-baseline gap-4">
            <span className="type-section-num font-semibold text-[var(--accent)]">06</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Capabilities
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="skills-heading"
              className="type-section-title font-semibold text-[var(--text-primary)]"
            >
              Technical{' '}
              <span className="font-display italic font-normal">Stack &amp; Core</span>
            </h2>
            <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase tracking-widest">
              6 Domains · Languages to ML
            </p>
          </div>
        </div>

        {/* Grouped Typographic Grid (Zero progress bars) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border-t border-l border-[var(--border-hairline)]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group p-6 sm:p-8 lg:p-10 border-r border-b border-[var(--border-hairline)] hover:bg-[var(--bg-surface)]/65 transition-colors duration-300"
            >
              <div className="flex items-baseline justify-between mb-6">
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {group.category}
                </h3>
                <span className="font-mono-tech text-xs text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                  /{group.code}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-tech text-xs px-3 py-1.5 rounded-lg bg-[var(--bg-surface-2)] border border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
