'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { departments } from '@/content/site';

/** Tabs for the six departments; the list of modules animates in for the one you pick. */
export default function Departments() {
  const [active, setActive] = useState(1);
  const d = departments[active];

  return (
    <div className="depts">
      <div className="dept-tabs" role="tablist" aria-label="Departments">
        {departments.map((dep, i) => (
          <button
            key={dep.name}
            type="button"
            role="tab"
            id={`dept-tab-${i}`}
            aria-selected={i === active}
            aria-controls="dept-panel"
            onClick={() => setActive(i)}
          >
            {i === active && <motion.span layoutId="dept-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span>{dep.name}</span>
            <em>{dep.items.length}</em>
          </button>
        ))}
      </div>
      <div className="dept-panel" id="dept-panel" role="tabpanel" aria-labelledby={`dept-tab-${active}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={d.name}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="dept-sum">{d.summary}</p>
            <ul>
              {d.items.map((m, i) => (
                <motion.li key={m.name} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <strong>{m.name}</strong>
                  <span>{m.what}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
