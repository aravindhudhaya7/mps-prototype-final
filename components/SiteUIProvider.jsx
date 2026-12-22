'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [admissionResetKey, setAdmissionResetKey] = useState(0);
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [enquiryDrawerResetKey, setEnquiryDrawerResetKey] = useState(0);
  const [galleryItem, setGalleryItem] = useState(null);
  const [wingItem, setWingItem] = useState(null);

  useEffect(() => {
    setEnquiryDrawerOpen(window.innerWidth >= 992);
  }, []);

  const openEnquiryDrawer = useCallback(() => {
    setEnquiryDrawerResetKey((prev) => prev + 1);
    setEnquiryDrawerOpen(true);
  }, []);

  const closeEnquiryDrawer = useCallback(() => {
    setEnquiryDrawerOpen(false);
  }, []);

  const toggleEnquiryDrawer = useCallback(() => {
    setEnquiryDrawerOpen((prev) => !prev);
  }, []);

  const openAdmissionModal = useCallback(
    (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      if (pathname === '/') {
        const homeEl = document.getElementById('home');
        if (homeEl) {
          homeEl.scrollIntoView({ behavior: 'smooth' });
        }
        setEnquiryDrawerResetKey((prev) => prev + 1);
        setEnquiryDrawerOpen(true);
        return;
      }
      setAdmissionResetKey((prev) => prev + 1);
      setAdmissionOpen(true);
    },
    [pathname]
  );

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
      enquiryDrawerOpen,
      enquiryDrawerResetKey,
      openEnquiryDrawer,
      closeEnquiryDrawer,
      toggleEnquiryDrawer,
      openGalleryModal,
      closeGalleryModal,
      openWingModal,
      closeWingModal,
    }),
    [
      openAdmissionModal,
      closeAdmissionModal,
      enquiryDrawerOpen,
      enquiryDrawerResetKey,
      openEnquiryDrawer,
      closeEnquiryDrawer,
      toggleEnquiryDrawer,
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
