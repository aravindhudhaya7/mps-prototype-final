'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { LEADERSHIP_SLIDES } from '@/lib/siteData';

export default function LeadershipSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LEADERSHIP_SLIDES.length);
    }, 6500);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + LEADERSHIP_SLIDES.length) % LEADERSHIP_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % LEADERSHIP_SLIDES.length);
  };

  return (
    <section id="leadership" className="py-5 bg-white">
      <div className="container">
        <div className="leadership-spotlight-box" data-aos="fade-up">
          <div className="text-center mb-4">
            <div className="section-eyebrow justify-content-center mb-1">
              SCHOOL MANAGEMENT
            </div>
            <h2 className="h3 fw-bold text-mps-navy">
              Leadership of Our Institution
            </h2>
          </div>

          <div id="leadershipCarousel" className="carousel slide">
            <div className="carousel-inner">
              {LEADERSHIP_SLIDES.map((leader, idx) => {
                const fallbackUrl = `https://placehold.co/400x450/0b3975/ffffff?text=${encodeURIComponent(
                  leader.fallbackText
                )}`;
                const src = imgErrors[idx] ? fallbackUrl : leader.image;

                return (
                  <div
                    key={leader.name}
                    className={`carousel-item${
                      idx === activeIndex ? ' active' : ''
                    }`}
                  >
                    <div className="row align-items-center justify-content-center g-4 px-lg-4">
                      <div className="col-md-4 col-lg-3">
                        <div className="leader-portrait-card">
                          <Image
                            src={src}
                            alt={leader.alt}
                            width={320}
                            height={265}
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [idx]: true }))
                            }
                          />
                        </div>
                      </div>
                      <div className="col-md-8 col-lg-8">
                        <span className="badge bg-mps-navy text-white rounded-pill px-3 py-1 mb-2 mps-badge-chip">
                          {leader.badge}
                        </span>
                        <p className="fs-6 text-dark fw-normal mb-3">
                          &ldquo;{leader.quotePrefix}
                          {leader.quoteEmphasis && (
                            <em>{leader.quoteEmphasis}</em>
                          )}
                          {leader.quoteSuffix}&rdquo;
                        </p>
                        <div className="fw-bold text-mps-navy">
                          {leader.name}
                        </div>
                        <div className="small text-secondary">{leader.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="d-flex justify-content-end gap-2 mt-3 px-lg-4">
              <button
                className="leader-nav-arrow"
                type="button"
                aria-label="Previous"
                onClick={handlePrev}
              >
                <i className="fa-solid fa-arrow-left" />
              </button>
              <button
                className="leader-nav-arrow"
                type="button"
                aria-label="Next"
                onClick={handleNext}
              >
                <i className="fa-solid fa-arrow-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
