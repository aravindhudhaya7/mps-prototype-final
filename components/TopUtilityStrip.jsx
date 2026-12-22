'use client';

import Link from 'next/link';
import { HEADER_SOCIALS, SCHOOL_INFO } from '@/lib/constants';
import { useSiteUI } from '@/components/SiteUIProvider';

export default function TopUtilityStrip() {
  const { openAdmissionModal } = useSiteUI();

  return (
    <div className="top-utility-strip d-none d-md-block">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div className="d-flex align-items-center gap-3">
            <span className="text-white-50 d-none d-xl-inline">
              <i className="fa-solid fa-location-dot text-warning me-1" />{' '}
              {SCHOOL_INFO.addressShort}
            </span>
          </div>

          {/* Auto-Running Marquee Slide */}
          <div
            className="utility-marquee-box"
            aria-label="Admissions Announcement"
          >
            <a
              href="#admissionFormCard"
              onClick={openAdmissionModal}
              className="utility-marquee-track text-decoration-none text-white admission-popup-trigger"
            >
              <i className="fa-solid fa-bullhorn text-warning me-2" />{' '}
              {SCHOOL_INFO.admissionBannerText}
            </a>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span className="small fw-medium text-white-50">
              {SCHOOL_INFO.affiliation}
            </span>
            <div className="d-flex align-items-center gap-1">
              {HEADER_SOCIALS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="social-circle-btn"
                  aria-label={social.label}
                >
                  <i className={social.icon} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
