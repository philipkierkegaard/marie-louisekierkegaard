import { ArrowRight } from 'lucide-react';
import { COPY } from '../data/translations';
import { CategoryFilter } from './GalleryView';
import { PageRoute } from './Header';

interface HomeViewProps {
  onExploreCategory: (category: CategoryFilter) => void;
  onOpenPieceById: (pieceId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function HomeView({
  onExploreCategory,
  onOpenPieceById,
  onNavigate,
}: HomeViewProps) {
  return (
    <div className="home-page">
      <h1 className="visually-hidden">Marie-Louise Kierkegaard</h1>

      {/* Two Large Hero Images */}
      <section className="home-diptych-section" aria-label={COPY.home.heroAria}>
        <div className="home-container">
          <div className="home-diptych">
            <figure className="home-figure">
              <button
                type="button"
                className="home-image-button"
                onClick={() => onExploreCategory('all')}
                aria-label={COPY.home.leftCaption}
              >
                <div className="home-diptych-frame">
                  <img
                    src="/images/frontpage_image_3.jpg"
                    alt={COPY.home.image3Alt}
                    width={755}
                    height={1139}
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="home-caption">
                  <span>{COPY.home.leftCaption}</span>
                  <ArrowRight size={13} strokeWidth={1.3} aria-hidden="true" />
                </figcaption>
              </button>
            </figure>

            <figure className="home-figure">
              <button
                type="button"
                className="home-image-button"
                onClick={() => onOpenPieceById('fiora')}
                aria-label={COPY.home.rightCaption}
              >
                <div className="home-diptych-frame">
                  <img
                    src="/images/frontpage_image_2.jpg"
                    alt={COPY.home.image2Alt}
                    width={2120}
                    height={2826}
                    fetchPriority="high"
                  />
                </div>
                <figcaption className="home-caption">
                  <span>{COPY.home.rightCaption}</span>
                  <ArrowRight size={13} strokeWidth={1.3} aria-hidden="true" />
                </figcaption>
              </button>
            </figure>
          </div>
        </div>
      </section>

      {/* Three Smaller Editorial Images Beneath */}
      <section className="home-triptych-section" aria-label={COPY.home.triptychAria}>
        <div className="home-container">
          <div className="home-triptych">
            <figure className="home-figure">
              <button
                type="button"
                className="home-image-button"
                onClick={() => onExploreCategory('necklaces')}
                aria-label={COPY.home.small1Caption}
              >
                <div className="home-triptych-frame">
                  <img
                    src="/images/frontpage_image_small_1.jpg"
                    alt={COPY.home.small1Alt}
                    width={2660}
                    height={3546}
                    loading="lazy"
                  />
                </div>
                <figcaption className="home-caption">
                  <span>{COPY.home.small1Caption}</span>
                  <ArrowRight size={13} strokeWidth={1.3} aria-hidden="true" />
                </figcaption>
              </button>
            </figure>

            <figure className="home-figure">
              <button
                type="button"
                className="home-image-button"
                onClick={() => onNavigate('about')}
                aria-label={COPY.home.small3Caption}
              >
                <div className="home-triptych-frame">
                  <img
                    src="/images/frontpage_image_small_3.jpg"
                    alt={COPY.home.small3Alt}
                    width={2075}
                    height={3130}
                    loading="lazy"
                  />
                </div>
                <figcaption className="home-caption">
                  <span>{COPY.home.small3Caption}</span>
                  <ArrowRight size={13} strokeWidth={1.3} aria-hidden="true" />
                </figcaption>
              </button>
            </figure>

            <figure className="home-figure">
              <button
                type="button"
                className="home-image-button"
                onClick={() => onOpenPieceById('fleur')}
                aria-label={COPY.home.small2Caption}
              >
                <div className="home-triptych-frame">
                  <img
                    src="/images/frontpage_image_small_2.jpg"
                    alt={COPY.home.small2Alt}
                    width={2621}
                    height={3494}
                    loading="lazy"
                  />
                </div>
                <figcaption className="home-caption">
                  <span>{COPY.home.small2Caption}</span>
                  <ArrowRight size={13} strokeWidth={1.3} aria-hidden="true" />
                </figcaption>
              </button>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
