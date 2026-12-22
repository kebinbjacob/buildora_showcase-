'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { BuildingSceneHandle } from './scene/BuildingScene';
import { heroFacts } from '@/content/site';
import styles from './Hero.module.css';

// Same loader as the login page: the scene only ever runs in the browser.
const BuildingScene = dynamic(() => import('./scene/BuildingScene'), { ssr: false });

/**
 * The login page's 3D background, used as the site's hero. Behaviour matches the login:
 * the baked photo shows first, the Three.js scene fades in over it on its first frame,
 * and phones or reduced-motion visitors keep the photo.
 */
export default function Hero() {
  const [use3D, setUse3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const sceneRef = useRef<BuildingSceneHandle | null>(null);

  // Same rule as the login page (read after mount so hydration matches).
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 861px)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setUse3D(wide && !calm);
  }, []);

  // The login plays the roof fly-over when you sign in; here it plays on the first scroll.
  // It only arms once the page has been seen at the top: arriving from another page, the old
  // scroll position can fire a scroll event before the reset, which used to rush the build.
  useEffect(() => {
    if (!sceneReady) return;
    let armed = false;
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.12) {
        armed = true;
        return;
      }
      if (!armed) return;
      window.removeEventListener('scroll', onScroll);
      void sceneRef.current?.flyover();
    };
    const first = window.setTimeout(onScroll, 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(first);
      window.removeEventListener('scroll', onScroll);
    };
  }, [sceneReady]);

  // The hero stays stuck under the page that slides over it. Once it is fully covered,
  // stop drawing the 3D scene so scrolling the rest of the page stays smooth.
  useEffect(() => {
    if (!sceneReady) return;
    let paused = false;
    const onScroll = () => {
      const covered = window.scrollY > window.innerHeight + 40;
      if (covered !== paused) {
        paused = covered;
        sceneRef.current?.setPaused(covered);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sceneReady]);

  return (
    <header id="top" className={`${styles.hero} stack-page`}>
      <div className="stack-shade" aria-hidden="true" />
      <div className={styles.photo} aria-hidden="true" />
      {use3D && (
        <BuildingScene
          className={`${styles.scene} ${sceneReady ? styles.sceneReady : ''}`}
          beamCount={0}
          handleRef={sceneRef}
          onReady={() => setSceneReady(true)}
          onError={() => setUse3D(false)}
        />
      )}

      <div className={styles.card} data-hero-copy>
        <span className={styles.tag}>Construction ERP</span>
        <h1 className={styles.title}>
          From the first column to the last <span className={styles.accent}>payment certificate</span>.
        </h1>
        <p className={styles.lede}>
          Buildora runs a construction company in one system: BOQ and budgets, cost control, subcontracts, client
          billing, purchase, people and payroll. Built for Indian contractors, in ₹ with GST.
        </p>
        <div className={styles.ctas}>
          <a className="btn" href="#contact">Book a demo</a>
          <a className="btn ghost" href="#modules">See the modules</a>
        </div>
        <dl className={styles.facts}>
          {heroFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {use3D && !sceneReady && <p className={styles.loading}>Raising the tower…</p>}
    </header>
  );
}
