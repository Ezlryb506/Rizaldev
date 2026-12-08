'use client';

import React from 'react';

export type RevealVariant = 'up' | 'subtle' | 'fade';
export type RevealElement = 'div' | 'section' | 'article' | 'li' | 'header' | 'aside';

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
  as?: RevealElement;
}

const MAX_REVEAL_DELAY_MS = 520;

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
  as = 'div',
}: RevealProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const clampedDelay = Math.max(0, Math.min(delayMs, MAX_REVEAL_DELAY_MS));

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
      delete el.dataset.reveal;
      el.style.transitionDelay = '';
      return;
    }

    // Never hide elements that are already in or above the initial viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      delete el.dataset.reveal;
      el.style.transitionDelay = '';
      return;
    }

    el.dataset.reveal = 'pending';

    let settled = false;
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target !== el) return;
      if (event.propertyName === 'opacity' || event.propertyName === 'transform') {
        el.style.transitionDelay = '';
        el.removeEventListener('transitionend', handleTransitionEnd);
      }
    };

    const show = () => {
      if (settled) return;
      settled = true;
      if (clampedDelay > 0 && !motionQuery.matches) {
        el.style.transitionDelay = `${clampedDelay}ms`;
        el.addEventListener('transitionend', handleTransitionEnd);
      } else {
        el.style.transitionDelay = '';
      }
      el.dataset.reveal = 'visible';
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            show();
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -64px 0px',
      }
    );

    observer.observe(el);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        observer.disconnect();
        el.style.transitionDelay = '';
        delete el.dataset.reveal;
        settled = true;
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
      el.removeEventListener('transitionend', handleTransitionEnd);
      el.style.transitionDelay = '';
    };
  }, [clampedDelay]);

  const classes = ['reveal-block', className].filter(Boolean).join(' ');

  return React.createElement(
    as,
    {
      ref,
      className: classes,
      'data-reveal-variant': variant,
    },
    children
  );
}

export default Reveal;
