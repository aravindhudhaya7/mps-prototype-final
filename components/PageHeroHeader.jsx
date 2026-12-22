import Link from 'next/link';

export default function PageHeroHeader({ eyebrow, title, description }) {
  return (
    <section className="page-hero-banner">
      <div className="container">
        <div className="mb-2">
          <Link
            href="/"
            className="text-white-50 text-decoration-none small"
          >
            <i className="fa-solid fa-house me-1" /> Home
          </Link>
          <span className="text-white-50 small mx-2">/</span>
          <span className="text-warning small fw-medium">{eyebrow}</span>
        </div>
        <h1 className="hero-headline mb-2">{title}</h1>
        <p className="hero-subcopy mb-0">{description}</p>
      </div>
    </section>
  );
}
