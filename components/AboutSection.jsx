'use client';

import { useState } from 'react';
import Image from 'next/image';
import { SCHOOL_INFO } from '@/lib/constants';
import { ABOUT_PILLARS } from '@/lib/siteData';

const ABOUT_FALLBACK =
  'https://placehold.co/600x750/0b3975/ffffff?text=Mangadu+Public+School';

export default function AboutSection() {
  const [imgSrc, setImgSrc] = useState('/assets/img/sports_25/15.png');

  return (
    <section id="about" className="py-5">
      <div className="container py-lg-3">
        <div className="row align-items-center g-5">
          {/* Left Multi-Layered Campus Imagery */}
          <div
            className="col-lg-5"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <div className="about-showcase-wrapper">
              <div className="about-image-frame">
                <Image
                  src={imgSrc}
                  alt="Indian CBSE Classroom Learning at Mangadu Public School"
                  width={600}
                  height={750}
                  onError={() => setImgSrc(ABOUT_FALLBACK)}
                />
                <div className="accreditation-floating-badge">
                  <div className="d-flex align-items-center gap-3">
                    <div className="rounded-3 d-flex align-items-center justify-content-center mps-accreditation-icon">
                      <i className="fa-solid fa-school fs-5 text-white" />
                    </div>
                    <div>
                      <div className="fw-bold small">
                        CBSE Senior Secondary Campus
                      </div>
                      <div className="text-white-50 mps-accreditation-address">
                        {SCHOOL_INFO.campusBadgeAddress}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative & 3 Stacked Pillar Cards */}
          <div
            className="col-lg-7"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            <div className="section-eyebrow mb-2">
              ABOUT MANGADU PUBLIC SCHOOL
            </div>
            <h2 className="h2 fw-bold text-mps-navy mb-3">
              A Sanctuary for Holistic Learning &amp; Character
            </h2>
            <p className="text-secondary mb-3">
              Inspired by the four quadrants of our official crest—academic
              wisdom, national pride, ecological stewardship, and soaring
              aspiration—Mangadu Public School equips every student to turn
              ambitious dreams into reality.
            </p>
            <p className="text-secondary mb-4">
              Our lush 2.5-acre campus fosters joyful discovery through
              interactive digital classrooms, composite science &amp; AI labs,
              and expansive outdoor sports arenas.
            </p>

            <div className="d-flex flex-column gap-3">
              {ABOUT_PILLARS.map((pillar) => (
                <div key={pillar.title} className="pillar-feature-card">
                  <div className="pillar-icon-box">
                    <i className={pillar.icon} />
                  </div>
                  <div>
                    <h3 className="h6 fw-bold mb-1">{pillar.title}</h3>
                    <p className="small mb-0 text-secondary">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
