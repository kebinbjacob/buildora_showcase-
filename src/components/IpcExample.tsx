'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { inr, ipcLines } from '@/content/site';

gsap.registerPlugin(ScrollTrigger);

const max = ipcLines[ipcLines.length - 1].value;

/** The worked payment certificate. Final figures are in the HTML; the count-up only animates towards them. */
export default function IpcExample() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          el.querySelectorAll<HTMLElement>('b[data-v]').forEach((b) => {
            const target = Number(b.dataset.v);
            const sign = b.dataset.s ?? '';
            const o = { v: 0 };
            gsap.to(o, {
              v: target,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                b.textContent = sign + inr(Math.round(o.v));
              },
            });
          });
          gsap.from(el.querySelectorAll('.fill i'), {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 1.4,
            ease: 'power2.out',
            stagger: 0.12,
          });
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="bars" ref={root}>
      {ipcLines.map((l) => (
        <div key={l.label} className={`bar ${l.kind}`}>
          <div className="row">
            <span>{l.label}</span>
            <b data-v={l.value} data-s={l.sign}>
              {l.sign}
              {inr(l.value)}
            </b>
          </div>
          <div className="fill">
            <i style={{ width: `${(l.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
