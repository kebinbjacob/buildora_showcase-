'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { roadmap } from '@/content/site';
import StoryArt from './StoryArt';

function Chapter({ index, onActive }: { index: number; onActive: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  const c = roadmap[index];
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article ref={ref} id={`chapter-${c.art}`} className={`chapter ${inView ? 'on' : ''}`}>
      <span className="ch-num">
        {index + 1} of {roadmap.length}
      </span>
      <h2>{c.title}</h2>
      <div className="ch-block">
        <h3>Today</h3>
        <p>{c.pain}</p>
      </div>
      <div className="ch-block next">
        <h3>Next</h3>
        <p>{c.plan}</p>
      </div>
      <ol className="ch-how">
        {c.how.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ol>
    </article>
  );
}

/**
 * Roadmap as a scroll story: the stage on the left is sticky; as each chapter reaches the middle
 * of the screen the picture, the background colour and the progress rail change with it.
 */
export default function RoadmapStory() {
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const c = roadmap[active];

  return (
    <motion.section ref={ref} className="story" animate={{ backgroundColor: c.tint }} transition={{ duration: 0.8 }}>
      <motion.div className="story-progress" style={{ scaleX: calm ? 0 : progress }} />
      <div className="story-grid">
        <div className="story-stage">
          <div className="stage-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={c.art}
                className="stage-art"
                initial={calm ? false : { opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.04, rotate: 2 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <StoryArt art={c.art} />
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.p key={c.title} className="stage-title" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {c.title}
              </motion.p>
            </AnimatePresence>
          </div>
          <nav className="story-rail" aria-label="Roadmap chapters">
            {roadmap.map((r, i) => (
              <a key={r.art} href={`#chapter-${r.art}`} className={i === active ? 'on' : i < active ? 'done' : ''} aria-current={i === active ? 'step' : undefined}>
                <i />
                <span>{r.title}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="story-chapters">
          {roadmap.map((r, i) => (
            <Chapter key={r.art} index={i} onActive={setActive} />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
