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
import AdminControls from './components/AdminControls.jsx';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext.jsx';

function PageContent() {
  const { content } = useSiteContent();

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
      <AdminControls />

      <main className="page-shell">
        <HeroSection data={content.hero} timeline={content.timeline} />

        <PinnedShowcase data={content.pinned} />

        {content.updates.map((update, index) => (
          <div key={update.id}>
            {index > 0 && <div className="chapter-divider" aria-hidden="true" />}
            <UpdateChapter update={update} />
          </div>
        ))}

        <div className="chapter-divider" aria-hidden="true" />
        <FaqSection items={content.faq} />

        <div className="chapter-divider" aria-hidden="true" />
        <OutroSection data={content.outro} />
      </main>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <SiteContentProvider>
      <PageContent />
    </SiteContentProvider>
  );
}
