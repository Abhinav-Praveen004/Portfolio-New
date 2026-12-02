import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Certificate } from '@phosphor-icons/react';
import { CERTIFICATIONS, type CertificationItem } from '../data/resume';

type FilterTab = 'All' | 'AI & Data' | 'Engineering';
const TABS: FilterTab[] = ['All', 'AI & Data', 'Engineering'];

export function CertificationsSection() {
  const [filter, setFilter] = useState<FilterTab>('All');

  const filtered: CertificationItem[] =
    filter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === filter);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-24 md:py-36 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-3 flex items-baseline gap-4">
            <span className="type-section-num font-semibold text-[var(--accent)]">05</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Credentials
            </span>
          </div>

          <div className="lg:col-span-9 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2
                id="certifications-heading"
                className="type-section-title font-semibold text-[var(--text-primary)]"
              >
                Verified{' '}
                <span className="font-display italic font-normal">Certifications</span>
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Direct credential links archived from resume records.
              </p>
            </div>

            {/* Interactive Tab Pill Filter */}
            <div
              role="tablist"
              aria-label="Filter certifications by domain"
              className="inline-flex items-center p-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] self-start md:self-auto"
            >
              {TABS.map((tab) => {
                const isSelected = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(tab)}
                    className={`relative px-4 py-2 rounded-full text-xs font-mono-tech uppercase tracking-wider transition-colors duration-200 cursor-pointer min-h-[40px] ${
                      isSelected
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-fill)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Certifications Ledger */}
        <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert) => (
              <motion.a
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                href={cert.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[var(--bg-surface)]/60 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors duration-200"
              >
                <div className="md:col-span-1 flex items-center gap-2 font-mono-tech text-xs text-[var(--text-muted)]">
                  <span>{cert.year}</span>
                </div>

                <div className="md:col-span-5">
                  <div className="flex items-start gap-2.5">
                    <Certificate
                      size={18}
                      weight="light"
                      className="text-[var(--accent)] mt-0.5 shrink-0"
                    />
                    <div>
                      <h3 className="text-lg font-medium tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">{cert.issuer}</p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row lg:items-center gap-2.5">
                  <span className="inline-flex self-start font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-primary)] whitespace-nowrap shrink-0">
                    {cert.badge}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate">
                    ID: {cert.credentialId}
                  </span>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors">
                    <span>Open File</span>
                    <ArrowUpRight
                      size={15}
                      weight="light"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
