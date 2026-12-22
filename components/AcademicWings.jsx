'use client';

import { useState } from 'react';
import { ACADEMIC_WINGS, WING_FILTERS } from '@/lib/siteData';
import { useSiteUI } from '@/components/SiteUIProvider';

export default function AcademicWings() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { openWingModal } = useSiteUI();

  const visibleWings = ACADEMIC_WINGS.filter(
    (wing) => activeFilter === 'all' || wing.category === activeFilter
  );

  return (
    <section id="academics" className="py-5 bg-mps-sky-tint">
      <div className="container py-lg-3">
        <div className="row align-items-end justify-content-between g-3 mb-5">
          <div className="col-lg-6" data-aos="fade-up">
            <div className="section-eyebrow mb-2">
              CBSE CURRICULUM PATHWAYS
            </div>
            <h2 className="h2 fw-bold text-mps-navy mb-0">
              Academic Wings (Pre-KG to XII)
            </h2>
          </div>
          <div
            className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {WING_FILTERS.map((filter) => (
              <button
                key={filter.key}
                type="button"
                className={`wing-filter-btn${
                  activeFilter === filter.key ? ' active' : ''
                }`}
                onClick={() => setActiveFilter(filter.key)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4" id="academicWingsGrid">
          {visibleWings.map((wing) => (
            <div
              key={wing.id}
              className="col-md-6 col-lg-4 wing-item-col"
              data-aos="fade-up"
              data-aos-delay={wing.delay}
            >
              <div className="academic-wing-card d-flex flex-column">
                <div className="wing-card-top-banner">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="wing-age-chip">{wing.ageChip}</span>
                    <i className={`${wing.icon} fs-4 text-warning`} />
                  </div>
                  <h3 className="h5 fw-bold mb-1">{wing.title}</h3>
                  <div className="small text-white-50">{wing.subtitle}</div>
                </div>
                <div className="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                  <div>
                    <p className="small text-secondary mb-3">
                      {wing.description}
                    </p>
                    <ul className="list-unstyled small text-dark mb-4">
                      {wing.highlights.map((item, idx) => (
                        <li
                          key={item}
                          className={
                            idx < wing.highlights.length - 1 ? 'mb-2' : undefined
                          }
                        >
                          <i className="fa-solid fa-circle-check text-mps-saffron me-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className="btn btn-mps-navy w-100 rounded-pill btn-sm py-2.5 wing-detail-btn"
                    onClick={() => openWingModal(wing)}
                  >
                    Explore Syllabus{' '}
                    <i className="fa-solid fa-arrow-right ms-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
