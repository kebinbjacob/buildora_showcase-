'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navPages } from '@/content/site';

export default function Nav() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the phone menu after navigating, and let Escape close it.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <nav className={`nav ${solid || pathname !== '/' ? 'solid' : ''}`}>
        <div className="logo">
          <Link className="logo-main" href="/" aria-label="Buildora home">
            <b><img src="/logo-mark.png" alt="" width={22} height={30} /></b>
          </Link>
          <span className="logo-text">
            <Link className="logo-name" href="/">Buildora</Link>
            <a className="logo-by" href="https://appmatixsolutions.com" target="_blank" rel="noopener noreferrer">
              By Appmatix Solutions
            </a>
          </span>
        </div>
        <div className="links">
          {[{ href: '/', label: 'Home' }, ...navPages].map((p) => {
            const active = pathname === p.href;
            return (
              <Link key={p.href} href={p.href} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
                {active && <motion.span layoutId="nav-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span>{p.label}</span>
              </Link>
            );
          })}
        </div>
        <a className="btn" href="#contact">
          Book a demo
        </a>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="phone-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
          <motion.i animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
          <motion.i animate={open ? { opacity: 0 } : { opacity: 1 }} />
          <motion.i animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="phone-menu"
            className="phone-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
          >
            {[{ href: '/', label: 'Home' }, ...navPages].map((p, i) => (
              <motion.div key={p.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                <Link href={p.href} className={pathname === p.href ? 'active' : ''}>
                  {p.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
