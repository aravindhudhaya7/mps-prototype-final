import PageHeroHeader from '@/components/PageHeroHeader';
import AdmissionsRoadmap from '@/components/AdmissionsRoadmap';
import AdmissionForm from '@/components/AdmissionForm';

export const metadata = {
  title: 'Admissions 2027-28',
  description:
    'Apply for Admissions 2027-28 at Mangadu Public School, Chennai. Follow our simple 4-step enrollment roadmap and schedule a guided campus tour.',
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHeroHeader
        eyebrow="Admissions"
        title="Admissions Open for 2027-28"
        description="Joining the Mangadu Public School family for 2027-28 is simple, transparent, and personalized for every parent and child."
      />
      <AdmissionsRoadmap />
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div id="admissionFormCard" className="enquiry-static-card">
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
                <AdmissionForm idPrefix="admissionsPage" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
