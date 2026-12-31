import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MediaFrame from './MediaFrame.jsx';

export default function VideoCarousel({ slides }) {
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const rafRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const updateActiveSlide = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const containerCenter = scroller.scrollLeft + scroller.clientWidth / 2;
    const spread = Math.max(scroller.clientWidth * 0.55, 280);

    let closestIdx = 0;
    let closestDist = Infinity;

    slideRefs.current.forEach((node, idx) => {
      if (!node) return;
      const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
      const dist = Math.abs(nodeCenter - containerCenter);

      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }

      const raw = Math.max(0, 1 - dist / spread);
      const focus = raw * raw * (3 - 2 * raw);
      const scale = 0.91 + focus * 0.09;
      const opacity = 0.5 + focus * 0.5;
      node.style.transform = `scale(${scale.toFixed(3)})`;
      node.style.opacity = opacity.toFixed(3);
    });

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateActiveSlide);
  }, [updateActiveSlide]);

  useEffect(() => {
    updateActiveSlide();
    const onResize = () => scheduleUpdate();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleUpdate, updateActiveSlide]);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: scroller.scrollLeft,
    };
    scroller.classList.add('video-carousel__scroller--dragging');
  };

  const onPointerMove = (e) => {
    if (!dragState.current.active) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const dx = e.clientX - dragState.current.startX;
    scroller.scrollLeft = dragState.current.startScrollLeft - dx * 1.1;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    scrollerRef.current?.classList.remove('video-carousel__scroller--dragging');
  };

  return (
    <div className="video-carousel">
      <div
        ref={scrollerRef}
        className="video-carousel__scroller"
        onScroll={scheduleUpdate}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="video-carousel__track">
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="video-carousel__slide glass-card"
            >
              <MediaFrame media={slide.media} />
            </div>
          ))}
        </div>
      </div>

      <div className="video-carousel__footer">
        <div className="video-carousel__dots" aria-hidden="true">
          {slides.map((slide, idx) => (
            <span
              key={slide.id}
              className={`video-carousel__dot ${idx === activeIndex ? 'video-carousel__dot--active' : ''}`}
            />
          ))}
        </div>

        <div className="video-carousel__caption-wrap">
          <AnimatePresence mode="wait">
            <motion.p
              key={slides[activeIndex]?.id}
              className="video-carousel__caption"
              initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {slides[activeIndex]?.caption}
            </motion.p>
          </AnimatePresence>
        </div>

        <p className="video-carousel__hint" aria-hidden="true">
          Scorri orizzontalmente per altri video →
        </p>
      </div>
    </div>
  );
}
