'use client';

import { useEffect } from 'react';
import AdmissionForm from '@/components/AdmissionForm';

export default function AdmissionModal({ isOpen, resetKey, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="modal fade show d-block"
        id="admissionFormPopupModal"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admissionPopupTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
            <div className="modal-header bg-mps-navy text-white border-0">
              <div>
                <span className="badge bg-warning text-dark rounded-pill px-2.5 py-0.5 mb-1 fw-semibold mps-badge-modal">
                  ACADEMIC YEAR 2027-28
                </span>
                <h5
                  className="modal-title fw-bold fs-6 mb-0"
                  id="admissionPopupTitle"
                >
                  ADMISSION ENQUIRY FORM
                </h5>
              </div>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close"
                onClick={onClose}
              />
            </div>
            <div className="modal-body p-4">
              <p className="text-muted small text-center mb-3">
                Connect with our Mangadu Admissions Counselors
              </p>
              <AdmissionForm idPrefix="popup" resetKey={resetKey} />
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
