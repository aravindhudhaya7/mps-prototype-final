import { QUADRANT_PILLARS } from '@/lib/siteData';

export default function BeyondClassroom() {
  return (
    <section className="py-5 bg-white">
      <div className="container py-lg-3">
        <div className="text-center mb-5" data-aos="fade-up">
          <div className="section-eyebrow justify-content-center mb-2">
            INSPIRED BY OUR CREST
          </div>
          <h2 className="h2 fw-bold text-mps-navy">
            Beyond the Classroom: 4 Pillars of Growth
          </h2>
          <p className="text-secondary small mx-auto mps-section-subtext-640">
            Every symbol on the Mangadu Public School shield represents a core
            pillar of student formation—balancing scholastic depth with cultural
            pride, innovation, and leadership.
          </p>
        </div>

        <div className="row g-4">
          {QUADRANT_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="col-md-6 col-lg-3"
              data-aos="fade-up"
              data-aos-delay={pillar.delay}
            >
              <div className="quadrant-pillar-card">
                <span className="quadrant-badge-num">{pillar.number}</span>
                <div className={`quadrant-icon ${pillar.iconClass}`}>
                  <i className={pillar.icon} />
                </div>
                <h3 className="h6 fw-bold text-mps-navy mb-2">
                  {pillar.title}
                </h3>
                <p className="small text-secondary mb-0">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
