import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MediaFrame from './MediaFrame.jsx';

export default function HeroSection({ data }) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Apple-style scrubbed hero motion
  const titleScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.88]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.48], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.55], [0, -48]);

  const mediaScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.92, 1.03, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 0.6], [14, -22]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [0.94, 1, 0.35]);

  const cueOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);

  return (
    <section ref={trackRef} className="hero-track">
      <div className="hero-sticky">
        <div className="hero-inner">
          <motion.div
            style={{ scale: titleScale, opacity: titleOpacity, y: titleY }}
            initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex-center-col"
          >
            <div style={{ marginBottom: '1rem' }}>
              <span className="glass-pill">
                <span className="glass-pill__dot" />
                {data.badge}
              </span>
            </div>

            <h1 className="hero-title gradient-text" style={{ margin: '0 auto' }}>
              {data.title}
            </h1>

            <p className="hero-subtitle" style={{ margin: '1.1rem auto 0' }}>
              {data.subtitle}
            </p>
          </motion.div>

          <motion.div
            className="hero-media-wrap glass-card"
            style={{ scale: mediaScale, y: mediaY, opacity: mediaOpacity }}
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 0.92 }}
            transition={{ duration: 1.15, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <MediaFrame media={{ ...data.media, priority: true }} className="hero-media-inner" />
          </motion.div>
        </div>

        <motion.div className="scroll-indicator" style={{ opacity: cueOpacity }} aria-hidden="true">
          <span className="scroll-indicator__label">Scroll</span>
          <motion.span
            className="scroll-indicator__line"
            animate={{ scaleY: [0.55, 1, 0.55], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
