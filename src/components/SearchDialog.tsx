import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Currency, formatPieceSummary, formatPrice, JewelryPiece } from '../data/jewelry';
import { COPY } from '../data/translations';

interface SearchDialogProps {
  open: boolean;
  pieces: JewelryPiece[];
  currency: Currency;
  onClose: () => void;
  onSelectPiece: (piece: JewelryPiece) => void;
}

export function SearchDialog({
  open,
  pieces,
  currency,
  onClose,
  onSelectPiece,
}: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? pieces.filter((piece) => {
        const haystack = [
          piece.title,
          piece.category,
          COPY.categories[piece.category],
          formatPieceSummary(piece),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmed);
      })
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="search-dialog"
      aria-labelledby="search-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        setQuery('');
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <h1 id="search-dialog-title" className="visually-hidden">
        {COPY.search.title}
      </h1>

      <div className="search-dialog-header">
        <Search size={17} strokeWidth={1.4} color="var(--ink-muted)" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={COPY.search.placeholder}
          aria-label={COPY.search.title}
          autoFocus
        />
        <form method="dialog">
          <button type="submit" className="icon-button" aria-label={COPY.search.close}>
            <X size={17} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="search-results">
        {!trimmed ? (
          <p className="search-hint-text">{COPY.search.prompt}</p>
        ) : matches.length === 0 ? (
          <p className="search-hint-text">{COPY.search.noResults}</p>
        ) : (
          <ul className="search-result-list">
            {matches.map((piece) => (
              <li key={piece.id}>
                <button
                  type="button"
                  className="search-result-item"
                  onClick={() => {
                    dialogRef.current?.close();
                    onSelectPiece(piece);
                  }}
                >
                  <img
                    src={piece.images[0]}
                    alt=""
                    className="search-result-thumb"
                    width={52}
                    height={52}
                    fetchPriority="low"
                  />
                  <div className="search-result-info">
                    <div className="search-result-title">{piece.title}</div>
                    <div className="search-result-sub">
                      {COPY.categories[piece.category]} · {formatPieceSummary(piece)}
                    </div>
                  </div>
                  <span className="jewelry-price">{formatPrice(piece, currency)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
