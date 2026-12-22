'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TESTIMONIALS } from '@/lib/siteData';

export default function TestimonialsSection() {
  const [imgErrors, setImgErrors] = useState({});

  return (
    <section id="testimonials" className="py-5 bg-mps-sky-tint">
      <div className="container py-lg-3">
        <div className="text-center mb-5" data-aos="fade-up">
          <div className="section-eyebrow justify-content-center mb-2">
            PARENTS &amp; ALUMNI
          </div>
          <h2 className="h2 fw-bold text-mps-navy">Community Testimonials</h2>
          <p className="text-secondary small mx-auto mps-section-subtext-620">
            Hear from parents and alumni in Chennai about academic mentorship,
            student care, and campus life at Mangadu Public School.
          </p>
        </div>

        <div className="row g-4">
          {TESTIMONIALS.map((item, idx) => {
            const fallbackUrl = `https://placehold.co/150x150/0b3975/ffffff?text=${encodeURIComponent(
              item.fallbackText
            )}`;
            const src = imgErrors[idx] ? fallbackUrl : item.image;

            return (
              <div
                key={item.name}
                className={item.colClass}
                data-aos="fade-up"
                data-aos-delay={item.delay}
              >
                <div className="testimonial-dial-card d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="mini-round-dial">
                        <Image
                          src={src}
                          alt={item.name}
                          width={60}
                          height={60}
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [idx]: true }))
                          }
                        />
                      </div>
                      <div>
                        <h3 className="h6 fw-bold text-mps-navy mb-0">
                          {item.name}
                        </h3>
                        <div className="small text-mps-saffron fw-medium">
                          {item.role}
                        </div>
                      </div>
                    </div>
                    <p className="small text-secondary mb-0">{item.quote}</p>
                  </div>
                  <div className="mt-3 pt-2 border-top border-light small text-warning">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
