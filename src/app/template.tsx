'use client';

import { motion } from 'framer-motion';

// Page transition. Opacity only: a transform here would break GSAP pinning (position: fixed) inside the page.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
