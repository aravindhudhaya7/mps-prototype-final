import { Poppins } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'aos/dist/aos.css';

import '@/styles/globals.css';
import '@/styles/navbar.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/carousels.css';
import '@/styles/footer.css';

import AosProvider from '@/components/AosProvider';
import SiteUIProvider from '@/components/SiteUIProvider';
import { MpsCrestSymbolDefs } from '@/components/MpsCrestSymbol';
import TopUtilityStrip from '@/components/TopUtilityStrip';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: {
    default:
      'Mangadu Public School, Chennai | Beyond Your Dreams Within Your Reach',
    template: '%s | Mangadu Public School, Chennai',
  },
  description:
    'Empowering young minds in Mangadu, Chennai from Pre-KG to Grade XII with a harmonious blend of CBSE academic excellence, STEM innovation, cultural heritage, and compassionate mentorship.',
  keywords: [
    'Mangadu Public School',
    'CBSE School Chennai',
    'Best School in Mangadu',
    'Admissions 2027-28',
    'Senior Secondary School Chennai',
    'Pre-KG to Grade XII',
  ],
  openGraph: {
    title:
      'Mangadu Public School, Chennai | Beyond Your Dreams Within Your Reach',
    description:
      'Founded in 2011 in Mangadu, Chennai, Mangadu Public School is a trusted CBSE Senior Secondary institution from Pre-KG through Grade XII.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Mangadu Public School',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <AosProvider>
          <SiteUIProvider>
            <MpsCrestSymbolDefs />
            <TopUtilityStrip />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <BackToTop />
          </SiteUIProvider>
        </AosProvider>
      </body>
    </html>
  );
}
