import {
  Currency,
  formatPrice,
  JewelryCategory,
  JewelryPiece,
} from '../data/jewelry';
import { COPY } from '../data/translations';

export type CategoryFilter = 'all' | JewelryCategory;

interface GalleryViewProps {
  pieces: JewelryPiece[];
  activeCategory: CategoryFilter;
  currency: Currency;
  onSelectCategory: (cat: CategoryFilter) => void;
  onSelectPiece: (piece: JewelryPiece) => void;
}

const CATEGORIES: CategoryFilter[] = ['all', 'earrings', 'rings', 'necklaces', 'bracelets'];

export function GalleryView({
  pieces,
  activeCategory,
  currency,
  onSelectCategory,
  onSelectPiece,
}: GalleryViewProps) {
  const filtered = pieces.filter((piece) => {
    return activeCategory === 'all' || piece.category === activeCategory;
  });

  const countText =
    filtered.length === 1
      ? COPY.gallery.pieceCountSingle
      : COPY.gallery.pieceCountPlural(filtered.length);

  return (
    <section className="gallery-section" aria-label={COPY.nav.works}>
      <div className="container">
        <header className="category-header">
          <h1 className="category-heading">{COPY.categories[activeCategory]}</h1>
          <p className="category-intro">{COPY.categoryDescriptions[activeCategory]}</p>
        </header>

        {/* Category Filter Menu */}
        <div className="category-bar">
          <div className="category-tabs" role="tablist" aria-label="Jewelry categories">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`category-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectCategory(category)}
                >
                  {COPY.categories[category]}
                </button>
              );
            })}
          </div>
          <span className="category-count" aria-live="polite">
            {countText}
          </span>
        </div>

        {/* Editorial Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>{COPY.gallery.empty}</p>
            <button type="button" onClick={() => onSelectCategory('all')}>
              {COPY.gallery.resetFilter}
            </button>
          </div>
        ) : (
          <div className="jewelry-grid">
            {filtered.map((piece, index) => {
              // Follow optimize-image-priority: fetchPriority="high" on first 2 LCP images,
              // standard priority on mid images, loading="lazy" alone on below-the-fold images.
              const isLcpCandidate = index < 2;
              const isBelowFold = index >= 6;
              const primaryImage = piece.images[0];
              const secondaryImage = piece.images[1];
              const imgStyle = piece.imagePosition
                ? { objectPosition: piece.imagePosition }
                : undefined;

              return (
                <article key={piece.id} className="jewelry-card">
                  <button
                    type="button"
                    className="jewelry-card-trigger"
                    onClick={() => onSelectPiece(piece)}
                    aria-label={`${piece.title} — ${formatPrice(piece, currency)}`}
                  >
                    <div
                      className={`jewelry-media ${secondaryImage ? 'has-alt-view' : ''} ${
                        piece.primaryImageFit === 'contain' ? 'is-contain-primary' : ''
                      }`}
                    >
                      <img
                        src={primaryImage}
                        alt={piece.alt}
                        className="jewelry-img-primary"
                        style={imgStyle}
                        width={900}
                        height={1080}
                        fetchPriority={isLcpCandidate ? 'high' : undefined}
                        loading={isBelowFold ? 'lazy' : undefined}
                      />
                      {secondaryImage && (
                        <img
                          src={secondaryImage}
                          alt=""
                          aria-hidden="true"
                          className="jewelry-img-secondary"
                          style={imgStyle}
                          width={900}
                          height={1080}
                          fetchPriority="low"
                          loading="lazy"
                        />
                      )}
                    </div>

                    <div className="jewelry-meta-top">
                      <h2 className="jewelry-title">{piece.title}</h2>
                      <span className="jewelry-price">{formatPrice(piece, currency)}</span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <p className="gallery-footnote">{COPY.gallery.priceNote}</p>
      </div>
    </section>
  );
}
