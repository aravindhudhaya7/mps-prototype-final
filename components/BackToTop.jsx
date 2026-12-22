'use client';

import { useScrollUI } from '@/hooks/useScrollUI';

export default function BackToTop() {
  const { showBackToTop } = useScrollUI();

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      id="backToTopBtn"
      className={`back-to-top-btn${showBackToTop ? ' is-visible' : ''}`}
      aria-label="Back to top"
      onClick={handleClick}
    >
      <i className="fa-solid fa-arrow-up" />
    </button>
  );
}
