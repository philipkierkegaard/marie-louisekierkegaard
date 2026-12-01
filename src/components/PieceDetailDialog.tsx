import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  Currency,
  formatDiamondCount,
  formatGoldPurity,
  formatPrice,
  JewelryPiece,
} from '../data/jewelry';
import { COPY } from '../data/translations';

interface PieceDetailDialogProps {
  piece: JewelryPiece | null;
  currency: Currency;
  onClose: () => void;
  onInquire: (piece: JewelryPiece) => void;
}

export function PieceDetailDialog({
  piece,
  currency,
  onClose,
  onInquire,
}: PieceDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [piece?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (piece && !dialog.open) {
      dialog.showModal();
    } else if (!piece && dialog.open) {
      dialog.close();
    }
  }, [piece]);

  // Fallback for browsers without native <dialog closedby="any"> support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  const images = piece?.images ?? [];
  const hasMultipleAngles = images.length > 1;
  const currentImage = images[activeImageIdx] ?? images[0];

  const showPrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <dialog
      ref={dialogRef}
      className="piece-dialog"
      aria-labelledby="piece-dialog-title"
      onClose={handleNativeClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {piece && (
        <>
          <form method="dialog" className="dialog-close-form">
            <button
              type="submit"
              className="dialog-close-btn"
              aria-label={COPY.detail.close}
              autoFocus
            >
              <X size={18} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </form>

          <div className="piece-dialog-media">
            <div className="piece-dialog-stage">
              <img
                src={currentImage}
                alt={piece.alt}
                style={piece.imagePosition ? { objectPosition: piece.imagePosition } : undefined}
                width={1000}
                height={1000}
              />

              {hasMultipleAngles && (
                <>
                  <button
                    type="button"
                    className="piece-angle-arrow piece-angle-prev"
                    onClick={showPrev}
                    aria-label={COPY.detail.previousView}
                  >
                    <ChevronLeft size={18} strokeWidth={1.4} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="piece-angle-arrow piece-angle-next"
                    onClick={showNext}
                    aria-label={COPY.detail.nextView}
                  >
                    <ChevronRight size={18} strokeWidth={1.4} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {hasMultipleAngles && (
              <div className="piece-dialog-thumbs" role="group" aria-label="Viewing angles">
                {images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    className={`piece-thumb-btn ${idx === activeImageIdx ? 'is-active' : ''}`}
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={COPY.detail.viewAngle(idx + 1)}
                    aria-current={idx === activeImageIdx ? 'true' : undefined}
                  >
                    <img src={src} alt="" width={72} height={72} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="piece-dialog-content">
            <div className="piece-dialog-eyebrow">
              <span>{COPY.categories[piece.category]}</span>
            </div>

            <h1 id="piece-dialog-title" className="piece-dialog-title">
              {piece.title}
            </h1>

            <p className="piece-dialog-price">{formatPrice(piece, currency)}</p>

            <dl className="piece-specs">
              <div className="piece-spec-row">
                <dt>{COPY.detail.gold}</dt>
                <dd>{formatGoldPurity(piece)}</dd>
              </div>
              {formatDiamondCount(piece) && (
                <div className="piece-spec-row">
                  <dt>{COPY.detail.diamonds}</dt>
                  <dd>{formatDiamondCount(piece)}</dd>
                </div>
              )}
            </dl>

            <div className="piece-dialog-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  dialogRef.current?.close();
                  onInquire(piece);
                }}
              >
                <span>{COPY.detail.inquireButton}</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <p className="no-sale-note">{COPY.detail.noOnlineSaleNote}</p>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
