'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered animated number counter using IntersectionObserver
 * and cubic ease-out via requestAnimationFrame.
 */
export function useCountUp(targets, duration = 1800) {
  const sectionRef = useRef(null);
  const startedRef = useRef(false);
  const [values, setValues] = useState(() => targets.map(() => 0));

  useEffect(() => {
    const element = sectionRef.current;
    let rafId = null;

    function startAnimation() {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setValues(
          targets.map((target) =>
            progress < 1 ? Math.floor(eased * target) : target
          )
        );

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    if (element && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startAnimation();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(element);

      return () => {
        observer.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    startAnimation();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, targets]);

  return { sectionRef, values };
}
