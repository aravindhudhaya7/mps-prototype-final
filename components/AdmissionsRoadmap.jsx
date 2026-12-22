'use client';

import { ADMISSION_STEPS } from '@/lib/siteData';
import { useSiteUI } from '@/components/SiteUIProvider';

export default function AdmissionsRoadmap() {
  const { openAdmissionModal } = useSiteUI();

  return (
    <section id="admissions-roadmap" className="py-5 bg-mps-sky-tint">
      <div className="container py-lg-3">
        <div className="text-center mb-5" data-aos="fade-up">
          <div className="section-eyebrow justify-content-center mb-2">
            SEAMLESS ENROLLMENT
          </div>
          <h2 className="h2 fw-bold text-mps-navy">
            4-Step Admissions Roadmap (2027-28)
          </h2>
          <p className="text-secondary small mx-auto mps-section-subtext-600">
            Joining the Mangadu Public School family for 2027-28 is simple,
            transparent, and personalized for every parent and child.
          </p>
        </div>

        <div className="row g-4 mb-5">
          {ADMISSION_STEPS.map((step) => (
            <div
              key={step.number}
              className="col-sm-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={step.delay}
            >
              <div className="roadmap-step-card">
                <div
                  className={`step-number-circle${
                    step.isFinal ? ' mps-step-final' : ''
                  }`}
                >
                  {step.number}
                </div>
                <h3 className="h6 fw-bold text-mps-navy mb-2">{step.title}</h3>
                <p className="small text-secondary mb-0">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* High-Contrast Navy & Saffron Guided Campus Tour Callout Banner */}
        <div className="campus-tour-cta-banner" data-aos="zoom-in">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <span className="badge bg-warning text-dark rounded-pill px-3 py-1 fw-semibold mb-2">
                EXPERIENCE MPS IN PERSON
              </span>
              <h3 className="h3 fw-bold mb-2">
                Book a Guided Campus Tour in Mangadu
              </h3>
              <p className="text-white-50 small mb-0 mps-section-subtext-640">
                Walk through our smart digital classrooms, AI &amp; Science
                labs, and 50,000 sq.ft sports arena with our academic team.
                Visits open Monday to Saturday, 9:00 AM – 4:00 PM.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a
                href="#admissionFormCard"
                onClick={openAdmissionModal}
                className="btn-header-admissions px-4 py-3 admission-popup-trigger"
              >
                <span className="adm-icon-badge">
                  <i className="fa-solid fa-calendar-check" />
                </span>
                <span>Schedule Campus Visit</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
