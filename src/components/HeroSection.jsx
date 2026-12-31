import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import TimelineStrip from './TimelineStrip.jsx';
import { EditButton } from './AdminControls.jsx';

export default function HeroSection({ data, timeline }) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Apple-style scrubbed hero motion
  const titleScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.9]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.15]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], [0, -34]);

  const timelineOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 1, 0.35]);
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
            className="hero-heading-group"
          >
            <h1 className="hero-logo-heading">
              <img
                src={data.logo}
                alt={data.logoAlt}
                className="hero-logo"
                loading="eager"
                decoding="async"
              />
            </h1>

            <p className="hero-subtitle">{data.subtitle}</p>
            <div className="admin-edit-row">
              <EditButton target={{ type: 'hero' }} label="Modifica logo / testo" />
              <EditButton target={{ type: 'timeline' }} label="Modifica timeline" />
            </div>
          </motion.div>

          <motion.div
            className="hero-timeline-wrap"
            style={{ opacity: timelineOpacity }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            <TimelineStrip items={timeline} />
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
