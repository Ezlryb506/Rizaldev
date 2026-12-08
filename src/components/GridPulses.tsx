'use client';

import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface Comet {
  x: number;
  y: number;
  dir: 0 | 1 | 2 | 3; // 0: right, 1: down, 2: left, 3: up
  speed: number;
  maxTrailPoints: number;
  alpha: number;
  stepsUntilTurn: number;
  age: number;
  maxAge: number;
  trail: Point[];
}

interface Spark {
  x: number;
  y: number;
  life: number;
}

const GRID_SIZE = 32;
const DX = [1, 0, -1, 0] as const;
const DY = [0, 1, 0, -1] as const;

function parseHexToRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 6) {
    const n = Number.parseInt(clean, 16);
    if (!Number.isNaN(n)) {
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
  }
  return [52, 211, 153];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function GridPulses() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(forced-colors: active)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let accentRgb: [number, number, number] = [52, 211, 153];
    let isDark = false;

    const syncThemeColors = () => {
      isDark = document.documentElement.classList.contains('dark');
      const bodyStyle = getComputedStyle(document.body);
      const rawAccent =
        bodyStyle.getPropertyValue('--accent-primary') || (isDark ? '#34D399' : '#0B6E4F');
      accentRgb = parseHexToRgb(rawAccent);
    };

    const spawnComet = (staggerAge = false): Comet => {
      const cols = Math.max(4, Math.ceil(width / GRID_SIZE));
      const rows = Math.max(4, Math.ceil(height / GRID_SIZE));
      const dir = Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3;
      const slow = reducedMotion.matches;

      const x = (1 + Math.floor(Math.random() * Math.max(1, cols - 2))) * GRID_SIZE;
      const y = (1 + Math.floor(Math.random() * Math.max(1, rows - 2))) * GRID_SIZE;
      const maxAge = slow
        ? 420 + Math.floor(Math.random() * 280)
        : 240 + Math.floor(Math.random() * 220);

      return {
        x,
        y,
        dir,
        speed: slow ? 0.6 + Math.random() * 0.4 : 1.65 + Math.random() * 1.9,
        maxTrailPoints: slow ? 48 : 36 + Math.floor(Math.random() * 26),
        alpha: 0.5 + Math.random() * 0.4,
        stepsUntilTurn: 3 + Math.floor(Math.random() * 7),
        age: staggerAge ? Math.floor(Math.random() * maxAge * 0.65) : 0,
        maxAge,
        trail: [{ x, y }],
      };
    };

    let comets: Comet[] = [];
    const sparks: Spark[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? 12 : width < 1024 ? 18 : 26;
      if (comets.length < targetCount) {
        while (comets.length < targetCount) {
          comets.push(spawnComet(true));
        }
      } else if (comets.length > targetCount) {
        comets = comets.slice(0, targetCount);
      }
    };

    syncThemeColors();
    resize();

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    themeObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const [r, g, b] = accentRgb;
      const slow = reducedMotion.matches;
      const baseIntensity = isDark ? 0.92 : 0.72;

      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        c.age += 1;

        const prevGridX = Math.floor(c.x / GRID_SIZE);
        const prevGridY = Math.floor(c.y / GRID_SIZE);

        c.x += DX[c.dir] * c.speed;
        c.y += DY[c.dir] * c.speed;

        const nextGridX = Math.floor(c.x / GRID_SIZE);
        const nextGridY = Math.floor(c.y / GRID_SIZE);

        // Smooth 90-degree circuit turns at grid intersections (tail bends organically)
        if (prevGridX !== nextGridX || prevGridY !== nextGridY) {
          c.stepsUntilTurn -= 1;
          if (c.stepsUntilTurn <= 0) {
            const snapX = Math.round(c.x / GRID_SIZE) * GRID_SIZE;
            const snapY = Math.round(c.y / GRID_SIZE) * GRID_SIZE;
            c.x = snapX;
            c.y = snapY;
            c.trail.push({ x: snapX, y: snapY });

            const turnDelta = Math.random() < 0.5 ? 1 : 3;
            c.dir = ((c.dir + turnDelta) % 4) as 0 | 1 | 2 | 3;
            c.stepsUntilTurn = 3 + Math.floor(Math.random() * 7);

            if (!slow && sparks.length < 24) {
              sparks.push({ x: snapX, y: snapY, life: 1 });
            }
          }
        }

        c.trail.push({ x: c.x, y: c.y });
        if (c.trail.length > c.maxTrailPoints) {
          c.trail.shift();
        }

        // Smooth fade-in (first 15%) and long gentle fade-out (final 35%)
        const lifeProgress = c.age / c.maxAge;
        const fadeIn = smoothstep(0, 0.15, lifeProgress);
        const fadeOut = 1 - smoothstep(0.65, 1, lifeProgress);

        // Also fade gently when approaching viewport edges so it never clips abruptly
        const edgeDist = Math.min(c.x, width - c.x, c.y, height - c.y);
        const edgeFade = smoothstep(-24, 96, edgeDist);

        const envelope = fadeIn * fadeOut * edgeFade;

        if (c.age >= c.maxAge || edgeDist < -64) {
          comets[i] = spawnComet(false);
          continue;
        }

        if (envelope <= 0.005 || c.trail.length < 2) continue;

        const peakAlpha = c.alpha * baseIntensity * envelope;
        const len = c.trail.length;

        // Draw segmented tapered trail so 90-degree bends stay silky smooth
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let t = 1; t < len; t++) {
          const p0 = c.trail[t - 1];
          const p1 = c.trail[t];
          const ratio = t / (len - 1);
          const segAlpha = peakAlpha * ratio * ratio;

          if (segAlpha < 0.004) continue;

          // Soft electric aura
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(segAlpha * 0.36).toFixed(3)})`;
          ctx.lineWidth = isDark ? 4.8 : 3.8;
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();

          // Crisp core filament
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${segAlpha.toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }

        // Bright comet head spark (fades smoothly with envelope)
        ctx.beginPath();
        ctx.fillStyle = isDark
          ? `rgba(236, 253, 245, ${Math.min(1, peakAlpha * 1.15).toFixed(3)})`
          : `rgba(${r}, ${g}, ${b}, ${Math.min(1, peakAlpha * 1.2).toFixed(3)})`;
        ctx.arc(c.x, c.y, (isDark ? 2.1 : 1.9) * (0.65 + 0.35 * envelope), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle intersection turn sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= 0.04;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const radius = 2 + (1 - s.life) * 5.5;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(s.life * s.life * (isDark ? 0.5 : 0.38)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="grid-pulses-canvas"
    />
  );
}

export default GridPulses;
