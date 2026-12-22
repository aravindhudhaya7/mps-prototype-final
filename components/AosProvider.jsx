'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import AOS from 'aos';

export default function AosProvider({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    AOS.init({
      once: true,
      offset: 60,
      duration: 700,
      easing: 'ease-out-cubic',
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return children;
}
