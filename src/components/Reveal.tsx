'use client';

import React from 'react';

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [isRevealed, setIsRevealed] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    // If already within or above the initial viewport, keep static without re-animating
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const classes = ['reveal-block', isRevealed ? 'is-revealed' : '', className]
    .filter(Boolean)
    .join(' ');

  const style: React.CSSProperties | undefined =
    isRevealed && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined;

  return (
    <div ref={ref} className={classes} style={style}>
      {children}
    </div>
  );
}

export default Reveal;
