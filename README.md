# Mangadu Public School — Next.js (App Router)

Production-ready Next.js (App Router) conversion of the Mangadu Public School, Chennai website prototype, preserving the exact visual design, colors, Poppins typography, Bootstrap 5 layout, animations, and content.

## Project Structure

```text
├── app/
│   ├── layout.js                # Root layout (Poppins font, Bootstrap, Font Awesome, AOS, global providers)
│   ├── icon.svg                 # Favicon
│   ├── page.js                  # Home page (complete landing page matching original index.html)
│   ├── about/page.js            # About Us, Legacy Banner, Stats, 4 Pillars, Leadership & Testimonials
│   ├── academics/page.js        # Academic Wings (filterable + syllabus modal), 4 Pillars & News
│   ├── admissions/page.js       # 4-Step Admissions Roadmap, Campus Tour CTA & Enquiry Form
│   ├── gallery/page.js          # Infrastructure Carousel, Interactive Bento Gallery & News
│   └── contact/page.js          # Campus Location, Timings, Helpline & Enquiry Form
├── components/
│   ├── AboutSection.jsx
│   ├── AcademicWings.jsx
│   ├── AdmissionForm.jsx
│   ├── AdmissionModal.jsx
│   ├── AdmissionsRoadmap.jsx
│   ├── AosProvider.jsx
│   ├── BackToTop.jsx
│   ├── BentoGallery.jsx
│   ├── BeyondClassroom.jsx
│   ├── Footer.jsx
│   ├── GalleryLightboxModal.jsx
│   ├── HeroSection.jsx
│   ├── InfrastructureCarousel.jsx
│   ├── LeadershipSpotlight.jsx
│   ├── LegacyBanner.jsx
│   ├── MpsCrestSymbol.jsx
│   ├── Navbar.jsx
│   ├── NewsCarousel.jsx
│   ├── PageHeroHeader.jsx
│   ├── SiteUIProvider.jsx
│   ├── StatsCounter.jsx
│   ├── TestimonialsSection.jsx
│   ├── TopUtilityStrip.jsx
│   └── WingCurriculumModal.jsx
├── hooks/
│   ├── useAutoCarousel.js       # Single-row auto-sliding carousel with hover pause & resize handling
│   ├── useCountUp.js            # Scroll-triggered IntersectionObserver animated counter
│   └── useScrollUI.js           # Dual-state sticky navbar & back-to-top scroll tracking
├── lib/
│   ├── constants.js             # School contact info, nav links, socials & form options
│   └── siteData.js              # Structured content for slides, wings, news, leadership, gallery & steps
├── public/
│   └── assets/img/              # Static images referenced across the app (exact case-sensitive paths)
├── styles/
│   ├── globals.css              # Design tokens, Poppins rules, utilities, buttons & responsive rules
│   ├── navbar.css               # Utility strip, marquee, brand header, floating & sticky navbars
│   ├── hero.css                 # Hero fade carousel & glassmorphic admission card
│   ├── sections.css             # Legacy, about, stats, quadrants, wings, leadership, testimonials & roadmap
│   ├── carousels.css            # News carousel, 1:1 infrastructure slider & bento gallery
│   └── footer.css               # Deep navy footer & back-to-top button
├── jsconfig.json                # Path alias `@/*`
├── next.config.mjs              # Next.js configuration (remote image domains)
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18.18+ (Node.js 20/22/24 recommended)
- npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Key Features Preserved & Upgraded

- **Exact Visual Fidelity**: Same MPS crest color system (`#0b3975`, `#0f294a`, `#9cd6f7`, `#e38627`), Poppins weights (`300–700`), spacing, and Bootstrap 5 class names.
- **Native React Interactivity**: Navbar collapse, hero fade carousel, leadership spotlight carousel, academic wing filter tabs, syllabus modal, bento gallery lightbox modal, admission enquiry popup modal, validated enquiry forms, auto-sliding news & infrastructure carousels, and scroll-triggered counters all run on React state and hooks (no jQuery or Bootstrap JS DOM mutations).
- **Performance & Assets**: Self-hosted Google Fonts via `next/font/google`, npm-bundled Bootstrap 5, Font Awesome 6, and AOS, plus `next/image` and `next/link` throughout.
- **Case-Sensitive Production Paths**: Corrected image filename casing (`banner1.JPG`, `banner.JPG`, `annual-day/6.JPG`) so assets resolve reliably on Linux hosting (Vercel, Netlify, Docker).
- **SEO Ready**: Route-level metadata and Open Graph tags configured in App Router pages.
