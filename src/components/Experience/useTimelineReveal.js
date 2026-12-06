import { useEffect, useRef } from 'react';

// Fades timeline entries in as they scroll into view (skipped for reduced motion).
export default function useTimelineReveal() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!timeline || reduceMotion || !('IntersectionObserver' in window)) return undefined;

    timeline.classList.add('experience-motion-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    timeline.querySelectorAll('.experience-entry').forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  return timelineRef;
}
