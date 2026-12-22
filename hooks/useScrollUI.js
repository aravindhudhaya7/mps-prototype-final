'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks scroll position for the dual-state sticky navbar
 * (revealed once scrolled past `.top-brand-header` on desktop)
 * and the back-to-top button (>280px).
 */
export function useScrollUI() {
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      if (window.innerWidth >= 992) {
        const headerEl = document.querySelector('.top-brand-header');
        const headerBottom = headerEl ? headerEl.offsetHeight : 300;
        setShowStickyNav(y >= headerBottom);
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
