'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import { INFRASTRUCTURE_ITEMS } from '@/lib/siteData';
import { useAutoCarousel } from '@/hooks/useAutoCarousel';

export default function InfrastructureCarousel() {
  const [imgErrors, setImgErrors] = useState({});

  const getVisibleCount = useCallback((viewportWidth) => {
    if (viewportWidth >= 992) return 4;
    if (viewportWidth >= 576) return 2;
    return 1;
  }, []);

  const { viewportRef, trackStyle, onMouseEnter, onMouseLeave } =
    useAutoCarousel({
      totalItems: INFRASTRUCTURE_ITEMS.length,
      intervalMs: 2800,
      getVisibleCount,
    });

  return (
    <div
      className="infra-slider-viewport mb-5"
      id="infraSliderViewport"
      ref={viewportRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className="infra-slider-track"
        id="infraSliderTrack"
        style={trackStyle}
      >
        {INFRASTRUCTURE_ITEMS.map((item, idx) => {
          const fallbackUrl = `https://placehold.co/600x600/0b3975/ffffff?text=${encodeURIComponent(
            item.title
          )}`;
          const src = imgErrors[idx] ? fallbackUrl : item.image;

          return (
            <div key={item.title} className="infra-slide-item">
              <div className="infra-square-card">
                <div className="infra-square-box">
                  <Image
                    src={src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 992px) 25vw, (min-width: 576px) 50vw, 100vw"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [idx]: true }))
                    }
                  />
                </div>
                <div className="p-3">
                  <h3 className="h6 fw-bold text-mps-navy mb-1">
                    {item.title}
                  </h3>
                  <p className="small text-secondary mb-0">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
