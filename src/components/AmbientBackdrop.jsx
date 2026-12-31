import { motion, useScroll, useTransform } from 'framer-motion';

export default function AmbientBackdrop() {
  const { scrollYProgress } = useScroll();

  const orbCyanY = useTransform(scrollYProgress, [0, 1], ['0vh', '24vh']);
  const orbMagentaY = useTransform(scrollYProgress, [0, 1], ['0vh', '-26vh']);
  const orbVioletY = useTransform(scrollYProgress, [0, 1], ['0vh', '-14vh']);
  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.35, 0.85, 1], [0.5, 0.28, 0.42, 0.62]);

  return (
    <div className="ambient-backdrop" aria-hidden="true">
      <motion.div className="ambient-orb ambient-orb--cyan" style={{ y: orbCyanY }} />
      <motion.div className="ambient-orb ambient-orb--magenta" style={{ y: orbMagentaY }} />
      <motion.div className="ambient-orb ambient-orb--violet" style={{ y: orbVioletY }} />
      <motion.div
        className="ambient-grid"
        style={{
          y: gridY,
          opacity: gridOpacity,
        }}
      />
      <div className="ambient-grain" />
    </div>
  );
}
