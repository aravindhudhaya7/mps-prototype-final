'use client';

import { useCallback } from 'react';
import Image from 'next/image';
import { NEWS_EVENTS } from '@/lib/siteData';
import { useAutoCarousel } from '@/hooks/useAutoCarousel';

export default function NewsCarousel() {
  const getVisibleCount = useCallback((viewportWidth) => {
    if (viewportWidth >= 992) return 3;
    if (viewportWidth >= 768) return 2;
    return 1;
  }, []);

  const { viewportRef, trackStyle, onMouseEnter, onMouseLeave } =
    useAutoCarousel({
      totalItems: NEWS_EVENTS.length,
      intervalMs: 2600,
      getVisibleCount,
    });

  return (
    <section id="campus-life" className="py-5 news-carousel-section">
      <div className="container py-lg-3">
        <div className="text-center mb-4" data-aos="fade-up">
          <div className="section-eyebrow justify-content-center mb-2">
            Latest News
          </div>
          <h2 className="h2 fw-bold text-mps-navy mb-0">
            Explore Our Latest News &amp; Events
          </h2>
        </div>

        <div
          className="news-carousel-viewport"
          id="newsCarouselViewport"
          ref={viewportRef}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <div
            className="news-carousel-track"
            id="newsCarouselTrack"
            style={trackStyle}
          >
            {NEWS_EVENTS.map((event) => (
              <article key={event.title} className="news-slide-card">
                <div className="news-event-card">
                  <Image
                    src={event.image}
                    alt={event.alt}
                    width={420}
                    height={210}
                    className="news-event-img"
                  />
                  <div className="p-3">
                    <div className="news-date-meta mb-2">
                      <i className="fa-regular fa-calendar" /> {event.date}
                    </div>
                    <h3 className="news-headline-title">{event.title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
