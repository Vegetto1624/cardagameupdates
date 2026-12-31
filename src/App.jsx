import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import AmbientBackdrop from './components/AmbientBackdrop.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import HeroSection from './components/HeroSection.jsx';
import PinnedShowcase from './components/PinnedShowcase.jsx';
import UpdateChapter from './components/UpdateChapter.jsx';
import FaqSection from './components/FaqSection.jsx';
import OutroSection from './components/OutroSection.jsx';
import {
  HERO_DATA,
  TIMELINE_DATA,
  PINNED_SHOWCASE,
  UPDATES,
  FAQ_DATA,
  OUTRO_DATA,
} from './data/updates.js';

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackdrop />
      <ScrollProgress />

      <main className="page-shell">
        <HeroSection data={HERO_DATA} timeline={TIMELINE_DATA} />

        <PinnedShowcase data={PINNED_SHOWCASE} />

        {UPDATES.map((update, index) => (
          <div key={update.id}>
            {index > 0 && <div className="chapter-divider" aria-hidden="true" />}
            <UpdateChapter update={update} />
          </div>
        ))}

        <div className="chapter-divider" aria-hidden="true" />
        <FaqSection items={FAQ_DATA} />

        <div className="chapter-divider" aria-hidden="true" />
        <OutroSection data={OUTRO_DATA} />
      </main>
    </MotionConfig>
  );
}
