'use client';

import Image from 'next/image';
import InfrastructureCarousel from '@/components/InfrastructureCarousel';
import { BENTO_GALLERY_ROW_1, BENTO_GALLERY_ROW_2 } from '@/lib/siteData';
import { useSiteUI } from '@/components/SiteUIProvider';

function BentoTileCard({ tile }) {
  const { openGalleryModal } = useSiteUI();

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openGalleryModal(tile);
    }
  };

  return (
    <div
      className={tile.colClass}
      data-aos="fade-up"
      data-aos-delay={tile.delay}
    >
      <div
        className={`bento-tile${tile.tall ? ' bento-tall' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${tile.lightboxTitle}`}
        onClick={() => openGalleryModal(tile)}
        onKeyDown={handleKeyDown}
      >
        <Image
          src={tile.image}
          alt={tile.alt}
          fill
          sizes={
            tile.tall
              ? '(min-width: 992px) 33vw, (min-width: 768px) 50vw, 100vw'
              : '(min-width: 768px) 50vw, 100vw'
          }
        />
        <div className="bento-overlay">
          <span className="bento-pill">
            <i className={tile.icon} /> {tile.pillLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BentoGallery() {
  return (
    <section id="facilities" className="py-5 bg-white">
      <div className="container py-lg-3">
        <div className="text-center mb-5" data-aos="fade-up">
          <div className="section-eyebrow justify-content-center mb-2">
            CAMPUS FACILITIES &amp; SPACES
          </div>
          <h2 className="h2 fw-bold text-mps-navy">
            Institution Infrastructure
          </h2>
          <p className="text-secondary small mx-auto mps-section-subtext-640">
            Purpose-built academic blocks, laboratories, libraries, and sports
            spaces supporting CBSE learning in Mangadu, Chennai.
          </p>
        </div>

        {/* Multi-Image Infrastructure Cards Grid */}
        <InfrastructureCarousel />

        {/* Interactive Bento Campus Gallery */}
        <div className="text-center mb-4" data-aos="fade-up">
          <h3 className="h4 fw-bold text-mps-navy">
            Interactive Campus Highlights
          </h3>
          <p className="text-secondary small mx-auto mps-section-subtext-620">
            Click any tile to view enlarged details of our classrooms, labs,
            sports, library, and cultural programs.
          </p>
        </div>

        {/* Bento Grid Row 1 */}
        <div className="row g-4 mb-4">
          {BENTO_GALLERY_ROW_1.map((tile) => (
            <BentoTileCard key={tile.pillLabel} tile={tile} />
          ))}
        </div>

        {/* Bento Grid Row 2 */}
        <div className="row g-4">
          {BENTO_GALLERY_ROW_2.map((tile) => (
            <BentoTileCard key={tile.pillLabel} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
