import { COPY } from '../data/translations';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand" aria-label="Marie-Louise Kierkegaard">
              <span>MARIE</span>
              <span className="brand-dash" aria-hidden="true" />
              <span>LOUISE KIERKEGAARD</span>
            </div>
            <p className="footer-tagline">{COPY.footer.tagline}</p>
          </div>

          <address className="footer-contact">
            <a href="tel:+4561696508">+45 61 69 65 08</a>
            <a href="mailto:info@marie-louisekierkegaard.com">
              info@marie-louisekierkegaard.com
            </a>
            <a
              href="https://www.instagram.com/marielouise_kierkegaard/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @marielouise_kierkegaard
            </a>
            <span>CVR 41941766</span>
          </address>
        </div>

        <div className="footer-bottom">
          <span>{COPY.footer.copyright}</span>
          <span>{COPY.footer.inquiryNotice}</span>
        </div>
      </div>
    </footer>
  );
}
