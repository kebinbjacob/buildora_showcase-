'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

/** Rises and fades in once when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  const calm = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={calm ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </M>
  );
}

const list: Variants = { show: { transition: { staggerChildren: 0.08 } } };
const item: Variants = {
  hide: { opacity: 0, y: 28, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

/** A grid or list whose children come in one after another. */
export function Stagger({ children, className }: { children: React.ReactNode; className?: string }) {
  const calm = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={list}
      initial={calm ? false : 'hide'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

/** Page title for the inner pages: words rise in one by one. */
export function PageTitle({ tag, title, lede }: { tag: string; title: string; lede: string }) {
  const calm = useReducedMotion();
  const words = title.split(' ');
  return (
    <header className="page-head band">
      <div className="wrap">
        <motion.span className="tag" initial={calm ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          {tag}
        </motion.span>
        <h1>
          {words.map((w, i) => (
            <span key={i}>
              <span className="word">
                <motion.span
                  initial={calm ? false : { y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease, delay: 0.1 + i * 0.05 }}
                >
                  {w}
                </motion.span>
              </span>{' '}
            </span>
          ))}
        </h1>
        <motion.p className="lede" initial={calm ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.35 }}>
          {lede}
        </motion.p>
      </div>
    </header>
  );
}
