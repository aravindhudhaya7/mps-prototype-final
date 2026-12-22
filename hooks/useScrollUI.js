'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks scroll position for the dual-state sticky navbar (>135px on desktop)
 * and the back-to-top button (>280px).
 */
export function useScrollUI() {
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      if (window.innerWidth >= 992) {
        setShowStickyNav(y > 135);
      } else {
        setShowStickyNav(true);
      }
      setShowBackToTop(y > 280);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return { showStickyNav, showBackToTop };
}
