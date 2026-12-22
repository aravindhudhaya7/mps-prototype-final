'use client';

import { useMemo } from 'react';
import { STATS_ITEMS } from '@/lib/siteData';
import { useCountUp } from '@/hooks/useCountUp';

export default function StatsCounter() {
  const targets = useMemo(() => STATS_ITEMS.map((item) => item.target), []);
  const { sectionRef, values } = useCountUp(targets);

  return (
    <section
      id="statsCounterSection"
      ref={sectionRef}
      className="stats-bar-wrapper"
    >
      <div className="container">
        <div className="row g-3 g-md-4 text-center">
          {STATS_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className="col-6 col-lg-3"
              data-aos="zoom-in"
              data-aos-delay={item.delay}
            >
              <div className="stat-card-mini">
                <div className="stat-number">
                  <span className="counter-value">
                    {values[idx].toLocaleString('en-IN')}
                  </span>
                  <span className="accent-plus">{item.suffix}</span>
                </div>
                <div className="stat-label mt-1">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
