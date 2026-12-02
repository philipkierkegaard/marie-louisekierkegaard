import { ArrowRight } from 'lucide-react';
import { COPY } from '../data/translations';

interface BespokeViewProps {
  onInquireBespoke: () => void;
}

export function BespokeView({ onInquireBespoke }: BespokeViewProps) {
  const t = COPY.bespoke;

  return (
    <section className="page-section bespoke-section" aria-labelledby="bespoke-heading">
      <div className="container">
        <div className="bespoke-column">
          <div className="bespoke-image-frame">
            <img
              src="/images/bespoke_image.jpg"
              alt={t.imageAlt}
              width={2075}
              height={3130}
              fetchPriority="high"
            />
          </div>

          <div className="bespoke-copy">
            <h1 id="bespoke-heading" className="about-heading bespoke-title">
              {t.heading}
            </h1>
            <p className="bespoke-subheading">{t.subheading}</p>
            <p className="about-body bespoke-intro">{t.intro}</p>

            <div className="bespoke-link-row">
              <button type="button" className="about-contact-link" onClick={onInquireBespoke}>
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
