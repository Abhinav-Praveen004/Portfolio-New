import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, FilePdf, Phone } from '@phosphor-icons/react';
import { PROFILE } from '../data/resume';
import { ActionPill } from './ActionPill';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for non-clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="pt-24 md:pt-36 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Index + Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-[var(--border-hairline)]">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-4 mb-5">
              <span className="type-section-num font-semibold text-[var(--accent)]">07</span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
                About &amp; Contact
              </span>
            </div>

            <h2
              id="contact-heading"
              className="type-section-title font-semibold text-[var(--text-primary)]"
            >
              Let’s build something{' '}
              <span className="font-display italic font-normal">intelligent.</span>
            </h2>

            <p className="mt-5 text-base text-[var(--text-secondary)] leading-relaxed max-w-[44ch]">
              Currently pursuing B.Tech. in Artificial Intelligence &amp; Data Science at Sri
              Eshwar College of Engineering (2024–2028). Always open to software engineering, AI
              systems, and full-stack product opportunities.
            </p>

            {/* Portrait signature chip */}
            <div className="mt-8 inline-flex items-center gap-3.5 p-2 pr-5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-hairline)]">
              <img
                src={PROFILE.photoUrl}
                alt="Abhinav Praveen avatar"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {PROFILE.fullName}
                </p>
                <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] block mb-3">
                Direct Electronic Mail
              </span>

              <a
                href={`mailto:${PROFILE.email}`}
                className="type-email-giant font-display italic text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-300 break-all inline-block"
              >
                {PROFILE.email}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <ActionPill
                  onClick={handleCopyEmail}
                  variant="primary"
                  ariaLabel="Copy email address to clipboard"
                  icon={
                    <AnimatePresence mode="wait">
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                        >
                          <Check size={15} weight="bold" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                        >
                          <Copy size={15} weight="light" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  }
                >
                  {copied ? 'Copied to Clipboard' : 'Copy Email'}
                </ActionPill>

                <ActionPill
                  href={PROFILE.resumeUrl}
                  external
                  variant="secondary"
                  icon={<FilePdf size={15} weight="light" />}
                >
                  Download Resume
                </ActionPill>
              </div>
            </div>

            {/* Direct Channels Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--border-hairline)]">
              <a
                href={PROFILE.phoneHref}
                className="group p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] flex items-center gap-1.5">
                  <Phone size={12} weight="light" />
                  Phone
                </span>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {PROFILE.phoneDisplay}
                </p>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] flex items-center justify-between">
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </span>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                  @Abhinav-Praveen004
                </p>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent)] transition-colors"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] flex items-center justify-between">
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </span>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                  in/abhinav-praveen
                </p>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-tech text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} Abhinav Praveen · Crafted with precision</p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-2"
          >
            <span>Back to top</span>
            <ArrowUp size={13} weight="light" />
          </a>
        </div>
      </div>
    </footer>
  );
}
