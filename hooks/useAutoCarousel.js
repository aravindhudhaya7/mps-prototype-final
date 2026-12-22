'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Reusable single-row auto-sliding carousel hook with pause-on-hover
 * and responsive visible-item calculation on resize.
 */
export function useAutoCarousel({
  totalItems,
  intervalMs = 2600,
  getVisibleCount,
}) {
  const viewportRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const computeVisible = useCallback(() => {
    const width = viewportRef.current?.clientWidth ?? window.innerWidth;
    return getVisibleCount(width);
  }, [getVisibleCount]);

  useEffect(() => {
    function handleResize() {
      const nextVisible = computeVisible();
      setVisibleCount(nextVisible);
      setIndex((prev) => {
        const maxIndex = Math.max(0, totalItems - nextVisible);
        return prev > maxIndex ? 0 : prev;
      });
    }

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [computeVisible, totalItems]);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      const visible = computeVisible();
      const maxIndex = Math.max(0, totalItems - visible);
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, intervalMs);

    return () => clearInterval(timer);
  }, [computeVisible, intervalMs, isPaused, totalItems]);

  const translatePercent = index * (100 / Math.max(1, visibleCount));

  return {
    viewportRef,
    trackStyle: {
      transform: `translateX(-${translatePercent}%)`,
    },
    onMouseEnter: () => setIsPaused(true),
    onMouseLeave: () => setIsPaused(false),
  };
}
