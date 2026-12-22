'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { chain } from '@/content/site';

/**
 * The money chain, estimate to cash. The section is tall and its content sticks; scrolling
 * fills the line and lights each step in turn.
 */
export default function Chain() {
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const [lit, setLit] = useState(calm ? chain.length : 0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (!calm) setLit(Math.min(chain.length, Math.floor(v * (chain.length + 0.6))));
  });

  return (
    <section ref={ref} className="chain" style={{ height: calm ? 'auto' : `${chain.length * 45 + 100}vh` }}>
      <div className="chain-stick">
        <div className="wrap">
          <span className="tag">How the numbers flow</span>
          <h2>From estimate to cash, one chain</h2>
          <p className="lede">Each step reads from the one before it. Nothing is typed twice.</p>
          <div className="chain-track">
            <div className="chain-line">
              <motion.i style={{ scaleX: calm ? 1 : fill }} />
            </div>
            <ol>
              {chain.map((c, i) => (
                <li key={c.step} className={i < lit ? 'on' : ''}>
                  <motion.b animate={{ scale: i < lit ? 1 : 0.7 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} />
                  <strong>{c.step}</strong>
                  <span>{c.note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
