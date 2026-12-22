'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { modules } from '@/content/site';
import ModuleIcon from './ModuleIcon';

gsap.registerPlugin(ScrollTrigger);

/**
 * Module tour. On wide screens the section pins and the cards travel sideways as you scroll (GSAP).
 * On phones and for reduced motion it is a native swipe row with Previous / Next buttons and arrow keys.
 */
export default function Modules({ more = false }: { more?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 820px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => setPinned(false);
    });
    return () => mm.revert();
  }, []);

  const step = (dir: number) => {
    const s = scroller.current;
    const card = s?.querySelector('article');
    if (!s || !card) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    s.scrollBy({ left: dir * (card.clientWidth + 24), behavior: calm ? 'auto' : 'smooth' });
  };

  return (
    <section id="modules" ref={section} className="modules">
      <div className="mod-head">
        <div>
          <span className="tag">The product</span>
          <h2>One chain, from estimate to cash</h2>
          <p className="lede">Every module feeds the next, so a number entered once shows up everywhere it matters.</p>
          {more && (
            <Link className="more" href="/product">
              All 26 modules →
            </Link>
          )}
        </div>
        {!pinned && (
          <div className="navbtns">
            <button type="button" aria-label="Previous module" onClick={() => step(-1)}>
              ←
            </button>
            <button type="button" aria-label="Next module" onClick={() => step(1)}>
              →
            </button>
          </div>
        )}
      </div>
      <div
        ref={scroller}
        className={pinned ? 'scroller' : 'scroller swipe'}
        tabIndex={pinned ? -1 : 0}
        aria-label="Buildora modules"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <div ref={track} className="track">
          {modules.map((m, i) => (
            <article key={m.title} className="panel">
              <ModuleIcon kind={m.icon} />
              <span className="count">
                {i + 1} of {modules.length}
              </span>
              <h3>{m.title}</h3>
              <ul>
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <span className="route">{m.dept}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
