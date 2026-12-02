import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, GitBranch, TerminalWindow } from '@phosphor-icons/react';
import { PROJECTS } from '../data/resume';
import { ActionPill } from './ActionPill';

export function SelectedWork() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-24 md:py-36 border-b border-[var(--border-hairline)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-3 flex items-baseline gap-4">
            <span className="type-section-num font-semibold text-[var(--accent)]">02</span>
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Selected Work
            </span>
          </div>
          <div className="lg:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="work-heading"
              className="type-section-title font-semibold text-[var(--text-primary)]"
            >
              Engineered Systems &amp;{' '}
              <span className="font-display italic font-normal">AI Products</span>
            </h2>
            <p className="font-mono-tech text-xs text-[var(--text-muted)] uppercase tracking-widest whitespace-nowrap shrink-0">
              {PROJECTS.length} Featured Repositories · 2026
            </p>
          </div>
        </div>

        {/* Asymmetric Split: Interactive Project Index (7 cols) + Sticky System Blueprint (5 cols) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Project Ledger Rows */}
          <div className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
            {PROJECTS.map((project, idx) => {
              const isActive = project.id === activeId;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                  className={`group relative py-8 md:py-10 transition-colors duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Active indicator bar on desktop */}
                  <div
                    className={`hidden lg:block absolute left-0 top-8 bottom-8 w-[2px] rounded-full transition-all duration-300 ${
                      isActive ? 'bg-[var(--accent-fill)] opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="lg:pl-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tech text-xs text-[var(--accent)] font-medium">
                          {project.num}
                        </span>
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          {project.metricValue}
                        </span>
                      </div>
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        {project.year}
                      </span>
                    </div>

                    {/* Whole header row links directly to repository */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-300">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 focus-visible:outline-none"
                          >
                            <span>{project.title}</span>
                            <ArrowUpRight
                              size={20}
                              weight="light"
                              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-[var(--accent)]"
                            />
                          </a>
                        </h3>
                        <p className="font-display italic text-xl text-[var(--text-secondary)] mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveId(project.id)}
                        className="hidden lg:inline-flex font-mono-tech text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                        aria-label={`Preview ${project.title} architecture`}
                      >
                        {isActive ? 'Inspecting' : 'Preview'}
                      </button>
                    </div>

                    <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
                      {project.summary}
                    </p>

                    {/* Mono Stack Tags */}
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Mobile / Tablet Inline Architecture Strip + Direct Link */}
                    <div className="mt-6 lg:hidden bezel-outer !rounded-2xl">
                      <div className="bezel-inner !rounded-[calc(1rem-6px)] p-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.architecture.map((node) => (
                            <div
                              key={node.stage}
                              className="p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                            >
                              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent)]">
                                {node.stage}
                              </p>
                              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                                {node.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between">
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)] hover:text-[var(--accent)] min-h-[44px]"
                          >
                            <GitBranch size={15} weight="light" />
                            <span>View GitHub Repo</span>
                            <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Sticky Architectural System Blueprint Preview (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div className="bezel-outer">
              <div className="bezel-inner p-5 xl:p-6">
                <div className="flex items-center justify-between pb-3.5 border-b border-[var(--border-hairline)]">
                  <div className="flex items-center gap-2.5">
                    <TerminalWindow size={17} weight="light" className="text-[var(--accent)]" />
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      System Blueprint
                    </span>
                  </div>
                  <span className="font-mono-tech text-xs text-[var(--text-primary)]">
                    #{activeProject.num} · {activeProject.year}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="pt-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {activeProject.title}
                      </h4>
                      <span className="font-mono-tech text-[11px] text-[var(--accent)] uppercase tracking-wider whitespace-nowrap">
                        {activeProject.metricValue}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      {activeProject.subtitle}
                    </p>

                    {/* Connected 4-stage pipeline diagram */}
                    <div className="mt-4 space-y-2">
                      {activeProject.architecture.map((node, i) => (
                        <div
                          key={node.stage}
                          className="relative flex items-center gap-3 p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)]"
                        >
                          <span className="font-mono-tech text-[11px] font-medium px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] shrink-0">
                            {node.stage}
                          </span>
                          <span className="text-xs text-[var(--text-primary)] leading-snug">
                            {node.detail}
                          </span>
                          {i < activeProject.architecture.length - 1 && (
                            <span
                              className="absolute -bottom-2 left-7 w-px h-2 bg-[var(--border-strong)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Key engineering highlights */}
                    <ul className="mt-4 space-y-1.5 pt-4 border-t border-[var(--border-hairline)]">
                      {activeProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span
                            className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-fill)] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-4">
                      <ActionPill
                        href={activeProject.repoUrl}
                        external
                        variant="primary"
                        icon={<GitBranch size={15} weight="light" />}
                      >
                        Inspect Repository
                      </ActionPill>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        github.com
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
