'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { seasonOf } from '@/lib/liturgy';
import { londonNow } from '@/lib/schedule';

/**
 * Gentle falling snow for Advent and the Christmas season.
 * It switches itself on from the First Sunday of Advent and off after the
 * Baptism of the Lord (see seasonOf in lib/liturgy), so nobody has to remember it.
 * Never shown to people who ask their device to reduce motion, never on /admin,
 * and it never catches a click or a scroll (pointer-events: none).
 */
export function Snowfall() {
  const pathname = usePathname();
  const ref = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return setActive(false);
    const season = seasonOf(londonNow().date);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActive((season === 'advent' || season === 'christmas') && !reduce);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    type Flake = { x: number; y: number; r: number; vy: number; drift: number; phase: number; alpha: number };
    const flakes: Flake[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();

    const make = (top: boolean): Flake => {
      const r = 1.2 + Math.random() * 2.6;
      return {
        x: Math.random() * w,
        y: top ? -10 - Math.random() * 40 : Math.random() * h,
        r,
        vy: 18 + r * 9 + Math.random() * 10, // px per second: slow and soft
        drift: 8 + Math.random() * 14,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.55 + Math.random() * 0.4,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // A light scatter: about 35 flakes on a phone, up to 70 on a wide screen.
      const count = Math.round(Math.min(70, Math.max(30, w / 22)));
      while (flakes.length < count) flakes.push(make(false));
      flakes.length = count;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += dt * 0.8;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y > h + 10) Object.assign(f, make(true));
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        // Pale ice-blue flake with a bright centre: soft on the light mist sections, clear on the dark loch ones.
        ctx.fillStyle = `rgba(196,220,232,${f.alpha})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [active]);

  if (!active) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[60]" />;
}
