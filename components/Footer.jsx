'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_SOCIALS, NAV_LINKS, SCHOOL_INFO } from '@/lib/constants';
import { useSiteUI } from '@/components/SiteUIProvider';

export default function Footer() {
  const { openAdmissionModal } = useSiteUI();

  return (
    <footer id="contact" className="mps-footer">
      <div className="container">
        {/* Top Footer Row */}
        <div className="row align-items-center justify-content-between pb-4 mb-4 border-bottom border-white border-opacity-10 g-3">
          <div className="col-lg-5">
            <Link
              href="/"
              className="d-flex align-items-center gap-3 text-decoration-none"
            >
              <div className="bg-white rounded-circle p-1 d-inline-flex align-items-center justify-content-center shadow">
                <Image
                  src={SCHOOL_INFO.logoPath}
                  alt="Mangadu Public School Official Logo"
                  width={72}
                  height={72}
                  className="mps-logo-img"
                />
              </div>
              <div>
                <div className="fw-bold fs-5 text-white">
                  {SCHOOL_INFO.name}
                </div>
                <div className="small text-warning fw-medium">
                  {SCHOOL_INFO.motto}
                </div>
                <div className="small text-white-50">
                  {SCHOOL_INFO.affiliationShort}
                </div>
              </div>
            </Link>
          </div>

          <div className="col-lg-7">
            <div className="d-flex flex-wrap justify-content-lg-end align-items-center gap-3 gap-md-4">
              {NAV_LINKS.map((link) => (
                <Link key={link.id} href={link.href} className="footer-link">
                  {link.footerLabel}
                </Link>
              ))}
              <a
                href="#admissionFormCard"
                onClick={openAdmissionModal}
                className="btn-header-admissions admission-popup-trigger mps-btn-admissions-footer"
              >
                <span className="adm-icon-badge mps-adm-badge-compact">
                  <i className="fa-solid fa-graduation-cap" />
                </span>
                <span>Admissions {SCHOOL_INFO.admissionYear}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Middle Footer Row */}
        <div className="row g-4 pb-4">
          <div className="col-lg-4">
            <div className="text-uppercase small fw-semibold text-warning mb-2">
              OUR PROMISE
            </div>
            <h3 className="h4 fw-bold text-white mb-3">
              Inspiring Excellence.
              <br />
              Nurturing Character.
            </h3>
            <p className="small text-white-50 mb-4">
              Mangadu Public School combines holistic CBSE academics, STEM
              innovation, and timeless Indian values to shape confident,
              compassionate global citizens.
            </p>
            <div className="d-flex gap-2">
              {FOOTER_SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="footer-social-btn"
                  aria-label={social.label}
                >
                  <i className={social.icon} />
                </Link>
              ))}
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="footer-contact-card">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="badge bg-warning text-dark rounded-circle p-2">
                  <i className="fa-solid fa-location-dot" />
                </span>
                <h4 className="h6 fw-bold mb-0">Campus Location</h4>
              </div>
              <p className="small text-white-50 mb-3">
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
                className="btn btn-outline-light btn-sm rounded-pill px-3"
              >
                <i className="fa-solid fa-map-location-dot text-warning me-1" />{' '}
                Open Interactive Map
              </a>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="footer-contact-card">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="badge bg-warning text-dark rounded-circle p-2">
                  <i className="fa-solid fa-headset" />
                </span>
                <h4 className="h6 fw-bold mb-0">
                  Admissions &amp; School Timings
                </h4>
              </div>
              <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
                <li>
                  <i className="fa-solid fa-phone text-warning me-2" />
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="text-white text-decoration-none fw-medium"
                  >
                    {SCHOOL_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <i className="fa-solid fa-envelope text-warning me-2" />
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="text-white text-decoration-none fw-medium"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </li>
                <li className="text-white-50">
                  <i className="fa-solid fa-clock text-warning me-2" />
                  {SCHOOL_INFO.schoolHours}
                </li>
                <li className="text-white-50">
                  <i className="fa-solid fa-building text-warning me-2" />
                  {SCHOOL_INFO.officeDesk}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-3 border-top border-white border-opacity-10 d-flex flex-column flex-sm-row justify-content-between align-items-center small text-white-50 gap-2">
          <div>{SCHOOL_INFO.copyright}</div>
          <div>{SCHOOL_INFO.estLine}</div>
        </div>
      </div>
    </footer>
  );
}
