'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import AdmissionModal from '@/components/AdmissionModal';
import GalleryLightboxModal from '@/components/GalleryLightboxModal';
import WingCurriculumModal from '@/components/WingCurriculumModal';

const SiteUIContext = createContext(null);

export function useSiteUI() {
  const context = useContext(SiteUIContext);
  if (!context) {
    throw new Error('useSiteUI must be used within a SiteUIProvider');
  }
  return context;
}

export default function SiteUIProvider({ children }) {
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [admissionResetKey, setAdmissionResetKey] = useState(0);
  const [galleryItem, setGalleryItem] = useState(null);
  const [wingItem, setWingItem] = useState(null);

  const openAdmissionModal = useCallback((event) => {
    if (event && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    setAdmissionResetKey((prev) => prev + 1);
    setAdmissionOpen(true);
  }, []);

  const closeAdmissionModal = useCallback(() => {
    setAdmissionOpen(false);
  }, []);

  const openGalleryModal = useCallback((item) => {
    setGalleryItem(item);
  }, []);

  const closeGalleryModal = useCallback(() => {
    setGalleryItem(null);
  }, []);

  const openWingModal = useCallback((item) => {
    setWingItem(item);
  }, []);

  const closeWingModal = useCallback(() => {
    setWingItem(null);
  }, []);

  const value = useMemo(
    () => ({
      openAdmissionModal,
      closeAdmissionModal,
      openGalleryModal,
      closeGalleryModal,
      openWingModal,
      closeWingModal,
    }),
    [
      openAdmissionModal,
      closeAdmissionModal,
      openGalleryModal,
      closeGalleryModal,
      openWingModal,
      closeWingModal,
    ]
  );

  return (
    <SiteUIContext.Provider value={value}>
      {children}

      <AdmissionModal
        isOpen={admissionOpen}
        resetKey={admissionResetKey}
        onClose={closeAdmissionModal}
      />

      <GalleryLightboxModal
        item={galleryItem}
        onClose={closeGalleryModal}
        onBookTour={openAdmissionModal}
      />

      <WingCurriculumModal
        item={wingItem}
        onClose={closeWingModal}
        onEnquireNow={openAdmissionModal}
      />
    </SiteUIContext.Provider>
  );
}
