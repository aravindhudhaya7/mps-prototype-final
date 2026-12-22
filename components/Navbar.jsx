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
      {/* Scrolled White Stationed Navbar & Mobile Slide-Out Drawer */}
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
              alt="Mangadu Public School Official Logo"
              width={70}
              height={70}
              className="mps-logo-img"
              priority
            />
            <div>
              <div className="school-title-main fs-6">{SCHOOL_INFO.name}</div>
              <div className="school-subtitle-sub d-none d-lg-block mps-sticky-subtitle-desktop">
                {SCHOOL_INFO.subtitleStickyDesktop}
              </div>
              <div className="school-subtitle-sub d-lg-none mps-sticky-subtitle-mobile">
                {SCHOOL_INFO.subtitle}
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
            <button
              type="button"
              id="mobileDrawerCloseBtn"
              className="mobile-drawer-close d-lg-none"
              aria-label="Close navigation"
              onClick={handleCloseMobile}
            >
              <i className="fa-solid fa-xmark" />
            </button>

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
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0 border-0">
                <a
                  href="#admissionFormCard"
                  onClick={(e) => {
                    handleCloseMobile();
                    openAdmissionModal(e);
                  }}
                  className="btn-header-admissions admission-popup-trigger mps-btn-admissions-compact"
                >
                  <span className="adm-icon-badge mps-adm-badge-compact">
                    <i className="fa-solid fa-graduation-cap" />
                  </span>
                  <span>Admissions {SCHOOL_INFO.admissionYear}</span>
                </a>
              </li>
            </ul>

            <a
              href={SCHOOL_INFO.phoneHref}
              className="mobile-drawer-call d-lg-none"
            >
              <i className="fa-solid fa-phone mobile-drawer-call-icon" />
              <div>
                <div className="mps-drawer-call-label">CALL NOW</div>
                <div className="mps-drawer-call-number">
                  {SCHOOL_INFO.phoneDisplay}
                </div>
              </div>
            </a>
          </div>
        </div>
      </nav>

      {/* Desktop Brand Header */}
      <header className="top-brand-header">
        <div className="header-main-grid">
          {/* Left Section: Official MPS Crest & School Branding */}
          <Link href="/" className="header-branding-link">
            <Image
              src={SCHOOL_INFO.logoPath}
              alt="Mangadu Public School Official Logo"
              width={225}
              height={225}
              className="header-crest-logo mps-logo-img"
              priority
            />
            <div className="header-brand-text">
              <div className="school-title-main">{SCHOOL_INFO.name}</div>
              <div className="school-subtitle-sub">{SCHOOL_INFO.subtitle}</div>
              <div className="school-tagline-sub">
                {SCHOOL_INFO.taglineWithPin}
              </div>
            </div>
          </Link>

          {/* Subtle Vertical Divider */}
          <div className="header-divider-v" aria-hidden="true" />

          {/* Right Section: Contact Information & Admission Button */}
          <div className="header-contact-col">
            <div className="header-contact-list">
              <a href={SCHOOL_INFO.phoneHref} className="contact-item">
                <span className="contact-pill-icon">
                  <i className="fa-solid fa-phone" />
                </span>
                <div className="contact-text-inline">
                  <span className="contact-label-sm">Admissions Helpline:</span>
                  <span className="contact-value-bold">
                    {SCHOOL_INFO.phoneDisplay}
                  </span>
                </div>
              </a>
              <a href={SCHOOL_INFO.emailHref} className="contact-item">
                <span className="contact-pill-icon">
                  <i className="fa-solid fa-envelope" />
                </span>
                <div className="contact-text-inline">
                  <span className="contact-label-sm">Official Email:</span>
                  <span className="contact-value-bold">
                    {SCHOOL_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            <div className="header-actions-row">
              <a
                href="#admissionFormCard"
                onClick={openAdmissionModal}
                className="btn-header-admissions admission-popup-trigger"
              >
                <span className="adm-icon-badge">
                  <i className="fa-solid fa-graduation-cap" />
                </span>
                <span>Admissions 2027–28</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom-Anchored Centered Royal-Blue Navigation Bar */}
        <div className="initial-nav-wrapper d-none d-lg-flex">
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
      </header>
    </>
  );
}
