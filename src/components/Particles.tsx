'use client';

import { useEffect, useRef } from 'react';

/** Slow site dust behind the page: warm sparks and pale motes that drift up and react to scrolling. */
export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    type P = { x: number; y: number; r: number; v: number; a: number; warm: boolean };
    let w = 0;
    let h = 0;
    let parts: P[] = [];
    let lastY = window.scrollY;
    let raf = 0;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      const count = Math.round(Math.min(72, window.innerWidth / 16));
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.4) * dpr,
        v: (Math.random() * 0.25 + 0.08) * dpr,
        a: Math.random() * 0.5 + 0.15,
        warm: Math.random() < 0.3,
      }));
    };

    const draw = () => {
      if (document.hidden && !calm) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const drift = (window.scrollY - lastY) * 0.003;
      lastY = window.scrollY;
      for (const p of parts) {
        p.y -= p.v + drift * p.r * 10;
        if (p.y < -5) p.y = h + 5;
        if (p.y > h + 5) p.y = -5;
        p.x += Math.sin((p.y + p.r * 50) / 140) * 0.12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.warm ? `rgba(255,150,70,${p.a})` : `rgba(235,232,225,${p.a * 0.7})`;
        ctx.fill();
      }
      if (!calm) raf = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (!calm && !document.hidden && !raf) {
        lastY = window.scrollY;
        raf = requestAnimationFrame(draw);
      }
    };

    const ro = new ResizeObserver(() => {
      size();
      if (calm) draw();
    });
    ro.observe(document.documentElement);
    document.addEventListener('visibilitychange', onVisibility);
    size();
    draw();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="dust" aria-hidden="true" />;
}
