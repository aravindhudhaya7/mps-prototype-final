import { TRUST_CHIPS } from '@/lib/siteData';

export default function LegacyBanner() {
  return (
    <section className="legacy-section-wrapper">
      <div className="container">
        <div
          className="legacy-banner-card"
          data-aos="fade-up"
          data-aos-duration="750"
        >
          <div className="row align-items-center g-4">
            {/* Bespoke 15+ Years Laurel Badge */}
            <div className="col-lg-3 text-center">
              <svg
                width="180"
                height="160"
                viewBox="0 0 200 175"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="15+ Years of Educational Excellence"
              >
                <path
                  d="M50 135C26 115 18 80 30 50C36 35 47 24 60 18"
                  stroke="#0b3975"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray="10 6"
                />
                <path
                  d="M150 135C174 115 182 80 170 50C164 35 153 24 140 18"
                  stroke="#0b3975"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray="10 6"
                />
                <circle
                  cx="100"
                  cy="80"
                  r="57"
                  fill="#eef8fe"
                  stroke="#9cd6f7"
                  strokeWidth="4"
                />
                <circle
                  cx="100"
                  cy="80"
                  r="49"
                  stroke="#e38627"
                  strokeWidth="2"
                  strokeDasharray="5 3"
                />
                <text
                  x="100"
                  y="88"
                  textAnchor="middle"
                  fill="#0b3975"
                  fontSize="38"
                  fontWeight="700"
                >
                  15+
                </text>
                <text
                  x="100"
                  y="106"
                  textAnchor="middle"
                  fill="#e38627"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="1.6"
                >
                  YEARS
                </text>
                <path
                  d="M16 126H184L174 141L184 154H16L26 141L16 126Z"
                  fill="#0b3975"
                />
                <text
                  x="100"
                  y="143.5"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="7.5"
                  fontWeight="600"
                  letterSpacing="0.4"
                >
                  EXCELLENCE • EST. 2011
                </text>
              </svg>
            </div>

            {/* Motto & Trust Highlights */}
            <div className="col-lg-9">
              <div className="section-eyebrow mb-2">OUR GUIDING PHILOSOPHY</div>
              <h2 className="h3 fw-bold text-mps-navy mb-1">
                15+ YEARS OF EDUCATIONAL EXCELLENCE
              </h2>
              <h3 className="h6 fw-semibold text-mps-saffron mb-3">
                &ldquo;Beyond your Dreams within your Reach&rdquo; — Nurturing
                Leaders Since 2011
              </h3>
              <p className="text-secondary mb-3">
                Founded in 2011 in Mangadu, Chennai, Mangadu Public School
                stands as a trusted CBSE Senior Secondary institution dedicated
                to nurturing inquisitive minds, ethical values, and resilient
                character from Pre-KG through Grade XII.
              </p>
              <div className="d-flex flex-wrap gap-2 pt-1">
                {TRUST_CHIPS.map((chip) => (
                  <span key={chip.label} className="trust-chip">
                    <i className={`${chip.icon} text-mps-saffron`} />{' '}
                    {chip.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
