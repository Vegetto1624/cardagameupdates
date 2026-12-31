import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MediaFrame from './MediaFrame.jsx';
import TextReveal from './TextReveal.jsx';

function ParallaxMediaCard({ media, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [34, -34]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);

  return (
    <motion.div
      ref={ref}
      className={`glass-card ${className}`}
      style={{ y, scale }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <MediaFrame media={media} />
    </motion.div>
  );
}

function ChapterMeta({ version, date, accent }) {
  return (
    <div className="section-meta">
      <span className="glass-pill">
        <span className={`glass-pill__dot glass-pill__dot--${accent || 'cyan'}`} />
        {version}
      </span>
      {date && <span className="section-date">{date}</span>}
    </div>
  );
}

export default function UpdateChapter({ update }) {
  if (update.layout === 'wide') {
    return (
      <section className="story-section">
        <TextReveal className="wide-header">
          <ChapterMeta version={update.version} date={update.date} accent={update.accent} />
          <h2 className="section-title gradient-text">{update.title}</h2>
          <p className="section-copy">{update.description}</p>
        </TextReveal>

        <ParallaxMediaCard media={update.media} className="wide-media" />
      </section>
    );
  }

  if (update.layout === 'gallery') {
    return (
      <section className="story-section">
        <TextReveal className="wide-header">
          <ChapterMeta version={update.version} date={update.date} accent={update.accent} />
          <h2 className="section-title">{update.title}</h2>
          <p className="section-copy">{update.description}</p>
        </TextReveal>

        <div className="gallery-grid">
          {update.items.map((item, idx) => (
            <motion.article
              key={item.title}
              className={`glass-card ${idx % 2 === 1 ? 'gallery-card--offset' : ''}`}
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <MediaFrame media={item.media} />
              <div className="gallery-caption">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    );
  }

  const isReverse = update.layout === 'split-right';

  return (
    <section className="story-section">
      <div className={`split-grid ${isReverse ? 'split-grid--reverse' : ''}`}>
        <ParallaxMediaCard media={update.media} className="split-media" />

        <TextReveal delay={0.08} className="glass-card split-text">
          <ChapterMeta version={update.version} date={update.date} accent={update.accent} />
          <h2 className="section-title">{update.title}</h2>
          <p className="section-copy">{update.description}</p>
        </TextReveal>
      </div>
    </section>
  );
}
