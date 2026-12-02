import { ArrowRight } from 'lucide-react';
import { COPY } from '../data/translations';

interface AboutViewProps {
  onGoToContact: () => void;
}

export function AboutView({ onGoToContact }: AboutViewProps) {
  const t = COPY.about;

  return (
    <section className="page-section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-column">
          <div className="about-image-frame">
            <img
              src="/images/mlk_in_studio.jpeg"
              alt={t.imageAlt}
              width={3258}
              height={2443}
              fetchPriority="high"
            />
          </div>

          <div className="about-copy">
            <h1 id="about-heading" className="about-heading">
              {t.heading}
            </h1>
            <p className="about-lead">{t.p1}</p>
            <p className="about-body">{t.p2}</p>

            <div className="about-link-row">
              <button type="button" className="about-contact-link" onClick={onGoToContact}>
                <span>{t.ctaButton}</span>
                <ArrowRight size={14} strokeWidth={1.3} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
