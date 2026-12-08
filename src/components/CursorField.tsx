'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], select, summary, label[for]';
const TEXT_INPUT_SELECTOR = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea';
const CARD_GLOW_SELECTOR = '.editorial-card-interactive, .editorial-card-elevated';
const CARD_SURFACE_SELECTOR =
  '.editorial-card, .editorial-card-interactive, .editorial-card-elevated, .services-hero';

export function CursorField() {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedColors = window.matchMedia('(forced-colors: active)');

    if (!finePointer.matches || forcedColors.matches) {
      return;
    }

    const spotlight = spotlightRef.current;
    const dot = dotRef.current;
    const reticle = reticleRef.current;
    if (!spotlight || !dot || !reticle) return;

    let targetX = -999;
    let targetY = -999;
    let currentX = -999;
    let currentY = -999;
    let visible = false;
    let rafId = 0;
    let activeCard: HTMLElement | null = null;

    const clearActiveCard = () => {
      if (activeCard) {
        activeCard.removeAttribute('data-pointer-glow');
        activeCard = null;
      }
    };

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      const val = next ? 'true' : 'false';
      spotlight.dataset.visible = val;
      dot.dataset.visible = val;
      reticle.dataset.visible = val;
      document.documentElement.classList.toggle('has-custom-cursor', next);
    };

    const tick = () => {
      if (reducedMotion.matches) {
        currentX = targetX;
        currentY = targetY;
        reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        rafId = 0;
        return;
      }

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.22;
      currentY += dy * 0.22;

      reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        reticle.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        setVisible(true);
      }

      spotlight.style.setProperty('--cursor-x', `${targetX}px`);
      spotlight.style.setProperty('--cursor-y', `${targetY}px`);
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      const el = event.target instanceof Element ? event.target : null;
      const isTextInput = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      const isInteractive = !isTextInput && Boolean(el?.closest(INTERACTIVE_SELECTOR));
      reticle.dataset.interactive = isInteractive ? 'true' : 'false';
      reticle.dataset.textInput = isTextInput ? 'true' : 'false';
      dot.dataset.interactive = isInteractive ? 'true' : 'false';
      dot.dataset.textInput = isTextInput ? 'true' : 'false';

      const isOverCard = Boolean(el?.closest(CARD_SURFACE_SELECTOR));
      spotlight.dataset.overCard = isOverCard ? 'true' : 'false';

      const nextCard = el?.closest<HTMLElement>(CARD_GLOW_SELECTOR) ?? null;
      if (nextCard !== activeCard) {
        clearActiveCard();
        activeCard = nextCard;
      }
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        activeCard.style.setProperty('--card-x', `${event.clientX - rect.left}px`);
        activeCard.style.setProperty('--card-y', `${event.clientY - rect.top}px`);
        activeCard.dataset.pointerGlow = 'true';
      }

      scheduleTick();
    };

    const handlePointerDown = () => {
      reticle.dataset.pressed = 'true';
      dot.dataset.pressed = 'true';
    };

    const handlePointerUp = () => {
      reticle.dataset.pressed = 'false';
      dot.dataset.pressed = 'false';
    };

    const handleLeave = () => {
      setVisible(false);
      spotlight.dataset.overCard = 'false';
      reticle.dataset.interactive = 'false';
      reticle.dataset.textInput = 'false';
      reticle.dataset.pressed = 'false';
      dot.dataset.interactive = 'false';
      dot.dataset.textInput = 'false';
      dot.dataset.pressed = 'false';
      clearActiveCard();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('blur', handleLeave);
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      clearActiveCard();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('blur', handleLeave);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="cursor-spotlight-layer"
        data-visible="false"
        data-over-card="false"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="cursor-dot"
        data-visible="false"
        data-interactive="false"
        data-text-input="false"
        data-pressed="false"
      />
      <div
        ref={reticleRef}
        aria-hidden="true"
        className="cursor-reticle"
        data-visible="false"
        data-interactive="false"
        data-text-input="false"
        data-pressed="false"
      >
        <span className="cursor-reticle-ring">
          <span className="cursor-reticle-tick cursor-reticle-tick-n" />
          <span className="cursor-reticle-tick cursor-reticle-tick-s" />
          <span className="cursor-reticle-tick cursor-reticle-tick-e" />
          <span className="cursor-reticle-tick cursor-reticle-tick-w" />
        </span>
      </div>
    </>
  );
}

export default CursorField;
