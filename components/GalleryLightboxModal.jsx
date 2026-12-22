'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function GalleryLightboxModal({ item, onClose, onBookTour }) {
  const [imgSrc, setImgSrc] = useState('');

  useEffect(() => {
    if (item) {
      setImgSrc(item.lightboxImg);
    }
  }, [item]);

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
        id="galleryLightboxModal"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="galleryLightboxTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
            <div className="modal-header bg-mps-navy text-white border-0">
              <h5
                className="modal-title fw-bold fs-6"
                id="galleryLightboxTitle"
              >
                {item.lightboxTitle}
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                aria-label="Close"
                onClick={onClose}
              />
            </div>
            <div className="modal-body p-0 bg-dark">
              <div className="mps-lightbox-img-wrapper">
                <Image
                  id="galleryLightboxImg"
                  src={imgSrc || item.image}
                  alt={item.lightboxTitle}
                  fill
                  sizes="(min-width: 992px) 800px, 100vw"
                  className="mps-lightbox-img"
                  onError={() => setImgSrc(item.image)}
                />
              </div>
            </div>
            <div className="modal-footer bg-white justify-content-between">
              <p id="galleryLightboxDesc" className="small text-secondary mb-0">
                {item.lightboxDesc}
              </p>
              <a
                href="#admissionFormCard"
                className="btn btn-mps-saffron btn-sm rounded-pill px-3 admission-popup-trigger"
                onClick={(e) => {
                  onClose();
                  onBookTour(e);
                }}
              >
                Book Campus Tour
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
