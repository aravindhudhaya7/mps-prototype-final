'use client';

import { useEffect } from 'react';

export default function WingCurriculumModal({ item, onClose, onEnquireNow }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        id="wingCurriculumModal"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="wingModalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-4 shadow-lg">
            <div className="modal-header bg-mps-navy text-white border-0">
              <h5 className="modal-title fw-bold fs-6" id="wingModalTitle">
                {item.modalTitle}
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close"
                onClick={onClose}
              />
            </div>
            <div className="modal-body p-4">
              <p id="wingModalDesc" className="text-secondary small mb-3">
                {item.modalDesc}
              </p>
              <div className="bg-mps-sky-tint border border-info-subtle rounded-3 p-3 small mb-3">
                <div className="fw-bold text-mps-navy mb-1">
                  <i className="fa-solid fa-book text-mps-saffron me-1" /> Core
                  Subjects &amp; Streams:
                </div>
                <div id="wingModalSubjects" className="text-dark">
                  {item.modalSubjects}
                </div>
              </div>
              <div className="bg-mps-gold-soft rounded-3 p-3 small">
                <div className="fw-semibold text-mps-saffron mb-1">
                  <i className="fa-solid fa-calendar-check me-1" /> Admissions
                  Open 2027-28
                </div>
                <div className="text-muted">
                  Submit an online enquiry or visit our Mangadu campus office
                  for prospectus &amp; interaction scheduling.
                </div>
              </div>
            </div>
            <div className="modal-footer border-0 pt-0">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                onClick={onClose}
              >
                Close
              </button>
              <a
                href="#admissionFormCard"
                className="btn btn-mps-saffron btn-sm rounded-pill px-4 admission-popup-trigger"
                onClick={(e) => {
                  onClose();
                  onEnquireNow(e);
                }}
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal-backdrop fade show mps-modal-backdrop-show"
        onClick={onClose}
      />
    </>
  );
}
