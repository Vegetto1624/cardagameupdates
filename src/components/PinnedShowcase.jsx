import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MediaFrame from './MediaFrame.jsx';

export default function PinnedShowcase({ data }) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Media zooms subtly and stays anchored while captions cross-fade
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1.0, 1.06]);
  const mediaRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [6, 0, -3]);
  const mediaOpacity = useTransform(scrollYProgress, [0, 0.14, 0.9, 1], [0.35, 1, 1, 0.55]);

  // Three staggered caption windows across [0, 1]
  const cap0Opacity = useTransform(scrollYProgress, [0.02, 0.14, 0.28, 0.36], [0, 1, 1, 0]);
  const cap0Y = useTransform(scrollYProgress, [0.02, 0.14, 0.36], [26, 0, -22]);

  const cap1Opacity = useTransform(scrollYProgress, [0.34, 0.46, 0.62, 0.7], [0, 1, 1, 0]);
  const cap1Y = useTransform(scrollYProgress, [0.34, 0.46, 0.7], [26, 0, -22]);

  const cap2Opacity = useTransform(scrollYProgress, [0.68, 0.8, 0.94, 1], [0, 1, 1, 0.2]);
  const cap2Y = useTransform(scrollYProgress, [0.68, 0.8, 1], [26, 0, -14]);

  const captionStyles = [
    { opacity: cap0Opacity, y: cap0Y },
    { opacity: cap1Opacity, y: cap1Y },
    { opacity: cap2Opacity, y: cap2Y },
  ];

  return (
    <section ref={trackRef} className="pinned-track">
      <div className="pinned-sticky">
        <div className="pinned-stage">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="glass-pill">
              <span className={`glass-pill__dot glass-pill__dot--${data.accent || 'cyan'}`} />
              {data.badge}
            </span>
          </div>

          <motion.div
            className="pinned-media glass-card"
            style={{
              scale: mediaScale,
              rotateX: mediaRotateX,
              opacity: mediaOpacity,
              transformPerspective: 1100,
            }}
          >
            <MediaFrame media={data.media} />
          </motion.div>

          <div className="pinned-captions">
            {data.captions.slice(0, 3).map((caption, idx) => (
              <motion.div
                key={caption.title}
                className="pinned-caption"
                style={captionStyles[idx]}
              >
                <h3 className={idx === 1 ? 'gradient-text--warm' : 'gradient-text'}>
                  {caption.title}
                </h3>
                <p>{caption.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
