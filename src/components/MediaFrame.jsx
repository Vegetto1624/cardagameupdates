import { useEffect, useRef } from 'react';

export default function MediaFrame({ media, className = '' }) {
  const videoRef = useRef(null);
  const aspectClass = `media-frame--${media.aspect || '16x9'}`;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [media.src]);

  const hasSource = Boolean(media.src && media.src.trim().length > 0);

  return (
    <div className={`media-frame ${aspectClass} ${className}`}>
      {media.badge && <span className="media-badge">{media.badge}</span>}

      {!hasSource ? (
        <div className="media-placeholder" role="img" aria-label={media.alt}>
          <div className="media-placeholder__ring">{media.placeholderLabel || media.type}</div>
          <p className="media-placeholder__hint">{media.placeholderHint || media.alt}</p>
        </div>
      ) : media.type === 'video' ? (
        <video
          ref={videoRef}
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt}
        />
      ) : (
        <img
          src={media.src}
          alt={media.alt}
          loading={media.priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      )}
    </div>
  );
}
