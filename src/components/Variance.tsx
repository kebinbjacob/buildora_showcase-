'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { costSample } from '@/content/site';
import { lakh } from '@/lib/money';

const max = Math.max(...costSample.flatMap((c) => [c.budget, c.committed, c.actual]));

/** Budget, committed and actual per cost code, with variance = budget − actual (sample figures). */
export default function Variance() {
  const calm = useReducedMotion();
  const grow = (w: number, d: number) =>
    calm
      ? { style: { width: `${w}%` } }
      : {
          initial: { width: 0 },
          whileInView: { width: `${w}%` },
          viewport: { once: true },
          transition: { duration: 1.1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="var">
      <div className="var-key">
        <span className="k-b">Budget</span>
        <span className="k-c">Committed (POs)</span>
        <span className="k-a">Actual (bills)</span>
      </div>
      {costSample.map((c, i) => {
        const variance = c.budget - c.actual;
        const over = c.committed > c.budget || variance < 0;
        return (
          <div key={c.code} className={`var-row ${over ? 'over' : ''}`}>
            <div className="var-head">
              <strong>{c.code}</strong>
              <span>
                Variance <b>{variance < 0 ? '− ' + lakh(-variance) : lakh(variance)}</b>
                {over && <em>Over budget</em>}
              </span>
            </div>
            <div className="var-bars">
              <motion.i className="b" {...grow((c.budget / max) * 100, i * 0.1)} />
              <motion.i className="c" {...grow((c.committed / max) * 100, i * 0.1 + 0.15)} />
              <motion.i className="a" {...grow((c.actual / max) * 100, i * 0.1 + 0.3)} />
            </div>
          </div>
        );
      })}
      <p className="note">Sample figures for illustration.</p>
    </div>
  );
}
