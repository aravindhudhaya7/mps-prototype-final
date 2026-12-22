'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SCHOOL_INFO } from '@/lib/constants';
import { useScrollUI } from '@/hooks/useScrollUI';
import { useSiteUI } from '@/components/SiteUIProvider';

export default function Navbar() {
  const pathname = usePathname();
  const { showStickyNav } = useScrollUI();
  const { openAdmissionModal } = useSiteUI();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href) => pathname === href;

  const handleCloseMobile = () => setMobileMenuOpen(false);

  return (
    <>
      {/* Scrolled White Stationed Navbar (Revealed smoothly on scroll > 135px) */}
      <nav
        id="scrolledNavbar"
        className={`scrolled-sticky-navbar navbar navbar-expand-lg bg-mps-sky-tint${
          showStickyNav ? ' is-visible' : ''
        }`}
      >
        <div className="container">
          <Link
            className="navbar-brand d-flex align-items-center gap-2 text-decoration-none"
            href="/"
            onClick={handleCloseMobile}
          >
            <Image
              src={SCHOOL_INFO.logoPath}
              alt="Mangadu Public School Logo"
              width={126}
              height={126}
              className="mps-logo-img"
              priority
            />
            <div>
              <div className="school-title-main h4 mb-0">
                {SCHOOL_INFO.name}
              </div>
              <div className="school-subtitle-sub mt-1">
                {SCHOOL_INFO.subtitle}
              </div>
              <div className="small text-secondary fw-medium mt-0 mps-brand-motto">
                {SCHOOL_INFO.motto}
              </div>
            </div>
          </Link>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-controls="stickyNavbarCollapse"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <i className="fa-solid fa-bars fs-4 text-mps-navy" />
          </button>

          <div
            className={`collapse navbar-collapse justify-content-end${
              mobileMenuOpen ? ' show' : ''
            }`}
            id="stickyNavbarCollapse"
          >
            <ul
              id="stickyNavLinks"
              className="navbar-nav align-items-lg-center gap-lg-1 mt-3 mt-lg-0"
            >
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.id}>
                  <Link
                    className={`nav-link${isActive(link.href) ? ' active' : ''}`}
                    href={link.href}
                    onClick={handleCloseMobile}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a
                  href="#admissionFormCard"
                  onClick={(e) => {
                    handleCloseMobile();
                    openAdmissionModal(e);
                  }}
                  className="btn btn-mps-saffron btn-sm rounded-pill px-3 py-2 admission-popup-trigger"
                >
                  <i className="fa-solid fa-graduation-cap me-1" /> Admissions{' '}
                  {SCHOOL_INFO.admissionYear}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Desktop Brand Header */}
      <header className="top-brand-header bg-mps-sky-tint py-3 d-none d-lg-block">
        <div className="container">
          <div className="row align-items-center">
            {/* Official MPS Crest & School Title */}
            <div className="col-lg-6">
              <Link
                href="/"
                className="d-flex align-items-center gap-3 text-decoration-none"
              >
                <Image
                  src={SCHOOL_INFO.logoPath}
                  alt="Mangadu Public School Logo"
                  width={126}
                  height={126}
                  className="mps-logo-img"
                  priority
                />
                <div>
                  <div className="school-title-main h4 mb-0">
                    {SCHOOL_INFO.name}
                  </div>
                  <div className="school-subtitle-sub mt-1">
                    {SCHOOL_INFO.subtitle}
                  </div>
                  <div className="small text-secondary fw-medium mt-0 mps-brand-motto">
                    {SCHOOL_INFO.motto}
                  </div>
                </div>
              </Link>
            </div>

            {/* Campus Contact & Saffron CTA */}
            <div className="col-lg-6">
              <div className="d-flex align-items-center justify-content-end gap-4">
                <div className="d-flex flex-column gap-2">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="contact-item d-flex align-items-center gap-2 text-decoration-none text-dark"
                  >
                    <span className="contact-pill-icon">
                      <i className="fa-solid fa-phone" />
                    </span>
                    <div className="lh-sm">
                      <div className="text-muted mps-contact-label">
                        Admissions Helpline
                      </div>
                      <div className="small fw-bold text-mps-navy">
                        {SCHOOL_INFO.phoneDisplay}
                      </div>
                    </div>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="contact-item d-flex align-items-center gap-2 text-decoration-none text-dark"
                  >
                    <span className="contact-pill-icon">
                      <i className="fa-solid fa-envelope" />
                    </span>
                    <div className="lh-sm">
                      <div className="text-muted mps-contact-label">
                        Official Email
                      </div>
                      <div className="small fw-bold text-mps-navy">
                        {SCHOOL_INFO.email}
                      </div>
                    </div>
                  </a>
                </div>

                <a
                  href="#admissionFormCard"
                  onClick={openAdmissionModal}
                  className="btn btn-mps-saffron rounded-pill px-4 py-2.5 admission-popup-trigger"
                >
                  <i className="fa-solid fa-pen-to-square me-1" /> Admissions{' '}
                  {SCHOOL_INFO.admissionYear}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Centered Floating Deep Navy Navigation Bar */}
      <div className="initial-nav-wrapper d-none d-lg-block text-center">
        <div className="container">
          <nav className="initial-royal-navbar" aria-label="Primary Navigation">
            <ul className="nav">
              {NAV_LINKS.map((link) => (
                <li className="nav-item" key={link.id}>
                  <Link
                    className={`nav-link${isActive(link.href) ? ' active' : ''}`}
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
