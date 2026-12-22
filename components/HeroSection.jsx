'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import AdmissionForm from '@/components/AdmissionForm';
import { HERO_SLIDES } from '@/lib/siteData';

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="hero-section">
      <div
        id="mpsHeroCarousel"
        className="carousel slide carousel-fade hero-carousel"
      >
        <div className="carousel-indicators mb-3">
          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={index === activeSlide ? 'active' : undefined}
              aria-current={index === activeSlide ? 'true' : undefined}
              aria-label={`Slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.image}
              className={`carousel-item${index === activeSlide ? ' active' : ''}`}
            >
              <div className="hero-slide-bg">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  className="hero-slide-img"
                  priority={index === 0}
                />
              </div>
              <div className="hero-gradient-overlay" />
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev hero-carousel-control ms-2 ms-md-3"
          type="button"
          onClick={handlePrev}
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next hero-carousel-control me-2 me-md-3"
          type="button"
          onClick={handleNext}
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Foreground Hero Content & Floating Admission Enquiry Form */}
      <div className="hero-content-layer position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center mps-pointer-none">
        <div className="container mps-pointer-auto">
          <div className="row align-items-center g-4 g-lg-5">
            {/* Left Copy */}
            <div
              className="col-lg-7 text-white"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div className="hero-badge mb-3">
                <i className="fa-solid fa-award text-warning" />
                <span>
                  CBSE Affiliated Senior Secondary School • Est. 2011
                </span>
              </div>
              <h1 className="hero-headline mb-3">
                Beyond Your <span>Dreams</span>, Within Your <span>Reach</span>
              </h1>
              <p className="hero-subcopy mb-4">
                Empowering young minds in Mangadu, Chennai from Pre-KG to Grade
                XII with a harmonious blend of CBSE academic excellence, STEM
                innovation, cultural heritage, and compassionate mentorship.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link
                  href="#academics"
                  className="btn btn-mps-saffron px-4 py-2.5 rounded-pill"
                >
                  Explore Academic Wings{' '}
                  <i className="fa-solid fa-arrow-right ms-2" />
                </Link>
                <Link
                  href="#admissions-roadmap"
                  className="btn btn-outline-light fw-medium px-4 py-2.5 rounded-pill"
                >
                  <i className="fa-solid fa-route me-2" /> 4-Step Admission
                  Process
                </Link>
              </div>
            </div>

            {/* Right Floating Glassmorphic Admission Form */}
            <div
              className="col-lg-5"
              data-aos="fade-left"
              data-aos-duration="850"
            >
              <div id="admissionFormCard" className="enquiry-glass-card">
                <div className="text-center mb-3">
                  <span className="badge bg-mps-gold-soft text-mps-saffron border border-warning-subtle rounded-pill px-3 py-1 mb-1 fw-semibold mps-badge-xs">
                    ACADEMIC YEAR 2027-28
                  </span>
                  <h3 className="enquiry-card-title mb-1">
                    ADMISSION ENQUIRY FORM
                  </h3>
                  <p className="text-muted small mb-0">
                    Connect with our Mangadu Admissions Counselors
                  </p>
                </div>

                <AdmissionForm idPrefix="hero" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
