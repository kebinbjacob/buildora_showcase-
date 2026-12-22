'use client';

import { Children, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Cards that pile up: each one sticks a little lower than the last, and the cards underneath
 * shrink back as the next one lands on top of them.
 */
export default function StackCards({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(':scope > .scard'));
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // Shrink and darken with an overlay (not opacity), so the card on top never shows the one beneath.
        const tl = gsap.timeline({ scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true } });
        tl.to(card, { scale: 1 - (cards.length - i) * 0.025, ease: 'none', transformOrigin: '50% 0%' }, 0);
        tl.to(card.querySelector('.scard-shade'), { opacity: 0.6, ease: 'none' }, 0);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="scards">
      {Children.map(children, (child, i) => (
        <div className="scard" style={{ top: `calc(96px + ${i * 18}px)`, zIndex: i + 1 }}>
          {child}
          <div className="scard-shade" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
