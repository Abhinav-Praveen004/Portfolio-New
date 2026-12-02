import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';

interface ActionPillProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  download?: string;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function ActionPill({
  href,
  onClick,
  children,
  variant = 'primary',
  external = false,
  download,
  icon,
  className = '',
  ariaLabel,
}: ActionPillProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group inline-flex items-center justify-between gap-3.5 rounded-full pl-5 pr-2 py-2 text-sm font-medium tracking-tight transition-colors duration-300 active:scale-[0.98] cursor-pointer select-none min-h-[44px]';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-ink)]'
      : 'bg-[var(--bg-surface-2)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--accent)]';

  const trailingCircleStyles =
    variant === 'primary'
      ? 'bg-[var(--bg-canvas)]/15 text-current group-hover:bg-[var(--accent-ink)]/15'
      : 'bg-[var(--bg-surface)] text-[var(--text-primary)] group-hover:bg-[var(--accent-fill)] group-hover:text-[var(--accent-ink)]';

  const innerContent = (
    <>
      <span>{children}</span>
      <span
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-500 ease-[var(--ease-tactile)] group-hover:scale-105 ${trailingCircleStyles}`}
        aria-hidden="true"
      >
        <span className="transition-transform duration-500 ease-[var(--ease-tactile)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          {icon ?? <ArrowUpRight size={15} weight="regular" />}
        </span>
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          download={download}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
