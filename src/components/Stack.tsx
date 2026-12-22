'use client';

import { Children, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * "Pages stacked on pages": each child sticks when its bottom reaches the bottom of the screen,
 * and the next child slides up over it while the one underneath sinks back and darkens.
 * Sections taller than the screen still scroll in full before they stick.
 * Children marked data-stack="off" (the pinned module tour) scroll normally.
 */
export default function Stack({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];

    // Stick at the point where the whole section has been seen.
    const place = () => {
      for (const it of items) {
        if (it.dataset.stack === 'off') continue;
        it.style.top = Math.min(0, window.innerHeight - it.offsetHeight) + 'px';
      }
    };
    const sizes = new ResizeObserver(place);
    items.forEach((it) => sizes.observe(it));
    place();

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      items.forEach((it, i) => {
        const next = items[i + 1];
        if (!next || it.dataset.stack === 'off') return;
        const shade = it.querySelector<HTMLElement>(':scope > .stack-shade');
        const tl = gsap.timeline({
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
        });
        tl.to(it, { scale: 0.94, transformOrigin: '50% 0%', ease: 'none' }, 0);
        if (shade) tl.to(shade, { opacity: 0.55, ease: 'none' }, 0);
      });
    });

    return () => {
      sizes.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <div ref={root} className="stack">
      {Children.map(children, (child) => child)}
    </div>
  );
}

/** A full-width page in the stack. */
export function StackPage({
  children,
  id,
  className = '',
  tone = 'dark',
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  tone?: 'dark' | 'light' | 'alt';
}) {
  return (
    <section id={id} className={`stack-page ${tone} ${className}`}>
      <div className="stack-shade" aria-hidden="true" />
      {children}
    </section>
  );
}
