import { useCallback, useEffect, useRef, useState } from 'react';

export default function TimelineStrip({ items }) {
  const scrollerRef = useRef(null);
  const itemRefs = useRef([]);
  const imgRefs = useRef([]);
  const dotRefs = useRef([]);
  const yearRefs = useRef([]);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0 });
  const rafRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const updateTransforms = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const containerCenter = scroller.scrollLeft + scroller.clientWidth / 2;
    const spread = Math.max(scroller.clientWidth * 0.42, 220);

    let closestIdx = 0;
    let closestDist = Infinity;

    itemRefs.current.forEach((node, idx) => {
      if (!node) return;
      const nodeCenter = node.offsetLeft + node.offsetWidth / 2;
      const dist = Math.abs(nodeCenter - containerCenter);

      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }

      const raw = Math.max(0, 1 - dist / spread);
      // Smooth ease-out curve so the centered item pops nicely
      const focus = raw * raw * (3 - 2 * raw);

      const imgWrap = imgRefs.current[idx];
      if (imgWrap) {
        const scale = 0.56 + focus * 0.44; // 0.56 → 1.0
        const translateY = (1 - focus) * 18;
        const opacity = 0.36 + focus * 0.64;
        imgWrap.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        imgWrap.style.opacity = opacity.toFixed(3);
      }

      const dot = dotRefs.current[idx];
      if (dot) {
        const dotScale = 0.78 + focus * 0.72;
        dot.style.transform = `scale(${dotScale.toFixed(3)})`;
        dot.style.opacity = (0.45 + focus * 0.55).toFixed(3);
      }

      const year = yearRefs.current[idx];
      if (year) {
        const yearScale = 0.9 + focus * 0.22;
        year.style.transform = `scale(${yearScale.toFixed(3)})`;
        year.style.opacity = (0.45 + focus * 0.55).toFixed(3);
      }
    });

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateTransforms);
  }, [updateTransforms]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Ensure initial centering on first item (2019)
    scroller.scrollLeft = 0;
    updateTransforms();

    const onResize = () => scheduleUpdate();
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleUpdate, updateTransforms]);

  // Smooth desktop click-and-drag scrolling
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: scroller.scrollLeft,
    };
    scroller.classList.add('timeline-scroller--dragging');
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
    scrollerRef.current?.classList.remove('timeline-scroller--dragging');
  };

  return (
    <div className="timeline-shell" aria-label="Timeline dal 2019 al 2027">
      <div className="timeline-viewport">
        {/* Continuous horizontal synthwave rail */}
        <div className="timeline-rail" aria-hidden="true" />
        {/* Soft edge fades */}
        <div className="timeline-fade timeline-fade--left" aria-hidden="true" />
        <div className="timeline-fade timeline-fade--right" aria-hidden="true" />

        <div
          ref={scrollerRef}
          className="timeline-scroller"
          onScroll={scheduleUpdate}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="timeline-track">
            {items.map((item, idx) => (
              <div
                key={item.year}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className={`timeline-node ${idx === activeIndex ? 'timeline-node--active' : ''}`}
              >
                <div
                  ref={(el) => {
                    imgRefs.current[idx] = el;
                  }}
                  className="timeline-card glass-card"
                >
                  <img
                    src={item.src}
                    alt={item.alt || item.year}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                  />
                </div>

                <div className="timeline-marker-wrap" aria-hidden="true">
                  <span
                    ref={(el) => {
                      dotRefs.current[idx] = el;
                    }}
                    className="timeline-dot"
                  />
                </div>

                <span
                  ref={(el) => {
                    yearRefs.current[idx] = el;
                  }}
                  className="timeline-year"
                >
                  {item.year}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="timeline-meta">
        <p className="timeline-caption">
          {items[activeIndex]?.caption || ''}
        </p>
        <p className="timeline-hint" aria-hidden="true">
          Scorri verso destra →
        </p>
      </div>
    </div>
  );
}
