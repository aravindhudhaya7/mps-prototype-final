import PageHeroHeader from '@/components/PageHeroHeader';
import AdmissionForm from '@/components/AdmissionForm';
import { SCHOOL_INFO } from '@/lib/constants';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Mangadu Public School in Chikkarayapuram, Mangadu, Chennai – 600128. Call our admissions helpline, email us, or submit an enquiry online.',
};

export default function ContactPage() {
  return (
    <>
      <PageHeroHeader
        eyebrow="Contact"
        title="Contact Mangadu Public School"
        description="Reach out to our Mangadu admissions desk for campus tours, enquiries, and academic guidance."
      />
      <section className="py-5 bg-mps-sky-tint">
        <div className="container py-lg-3">
          <div className="row g-4 align-items-stretch">
            <div className="col-lg-5 d-flex flex-column gap-4">
              <div className="quadrant-pillar-card h-auto">
                <div className="quadrant-icon q-navy">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <h2 className="h5 fw-bold text-mps-navy mb-2">
                  Campus Location
                </h2>
                <p className="small text-secondary mb-3">
                  {SCHOOL_INFO.fullAddressLines.map((line, idx) => (
                    <span key={line}>
                      {line}
                      {idx < SCHOOL_INFO.fullAddressLines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <a
                  href={SCHOOL_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-mps-navy btn-sm rounded-pill px-3"
                >
                  <i className="fa-solid fa-map-location-dot text-warning me-1" />{' '}
                  Open Interactive Map
                </a>
              </div>

              <div className="quadrant-pillar-card h-auto">
                <div className="quadrant-icon q-saffron">
                  <i className="fa-solid fa-headset" />
                </div>
                <h2 className="h5 fw-bold text-mps-navy mb-3">
                  Admissions &amp; School Timings
                </h2>
                <ul className="list-unstyled small mb-0 d-flex flex-column gap-2 text-secondary">
                  <li>
                    <i className="fa-solid fa-phone text-mps-saffron me-2" />
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="text-mps-navy text-decoration-none fw-semibold"
                    >
                      {SCHOOL_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <i className="fa-solid fa-envelope text-mps-saffron me-2" />
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="text-mps-navy text-decoration-none fw-semibold"
                    >
                      {SCHOOL_INFO.email}
                    </a>
                  </li>
                  <li>
                    <i className="fa-solid fa-clock text-mps-saffron me-2" />
                    {SCHOOL_INFO.schoolHours}
                  </li>
                  <li>
                    <i className="fa-solid fa-building text-mps-saffron me-2" />
                    {SCHOOL_INFO.officeDesk}
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-7">
              <div id="admissionFormCard" className="enquiry-static-card h-100">
                <div className="text-center mb-3">
                  <span className="badge bg-mps-gold-soft text-mps-saffron border border-warning-subtle rounded-pill px-3 py-1 mb-1 fw-semibold mps-badge-xs">
                    ACADEMIC YEAR 2027-28
                  </span>
                  <h2 className="enquiry-card-title mb-1">
                    ADMISSION ENQUIRY FORM
                  </h2>
                  <p className="text-muted small mb-0">
                    Connect with our Mangadu Admissions Counselors
                  </p>
                </div>
                <AdmissionForm idPrefix="contactPage" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
