import { useEffect, useRef, useState } from 'react';
import { JewelryPiece } from '../data/jewelry';
import { COPY } from '../data/translations';

interface ContactViewProps {
  pieces: JewelryPiece[];
  preselectedPieceId: string;
}

export function ContactView({ pieces, preselectedPieceId }: ContactViewProps) {
  const t = COPY.contact;
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedPieceId) return;
    const piece = pieces.find((p) => p.id === preselectedPieceId);
    if (piece) {
      setMessage(`Hello Marie-Louise, I would like to inquire about ${piece.title}.`);
      setSubmittedName(null);
      setSubmitError(null);
    }
  }, [pieces, preselectedPieceId]);

  // Synchronize aria-invalid, conditional aria-describedby, polite live announcements,
  // and fallback class for browsers lacking :user-invalid (modern-web-guidance: validate-input-after-interaction)
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<HTMLElement, { hasInteracted: boolean; hasBlurred: boolean }>();
    const flagged = new WeakSet<HTMLElement>();
    const announced = new WeakSet<HTMLElement>();
    let announceTimer: number | undefined;
    let announcedField: HTMLElement | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const labelText = el.labels?.[0]?.textContent?.trim();
      const prefix = labelText ? `${labelText}: ` : '';
      window.clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = `${prefix}${errorEl.textContent?.trim() || ''}`;
      }, 500);
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
      if (el.name === 'website') return;

      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          window.clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    const updateFallbackClass = (el: HTMLInputElement | HTMLTextAreaElement) => {
      if (supportsUserInvalid) return;
      const isValid = el.validity.valid;
      el.classList.toggle('user-invalid-fallback', !isValid);
    };

    form.querySelectorAll('input:not([name="website"]), textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const handleBlur = (e: FocusEvent) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (target.name === 'website') return;
        if (!supportsUserInvalid) {
          const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
          state.hasBlurred = true;
          dirtyState.set(target, state);
          if (state.hasInteracted) updateFallbackClass(target);
        }
        syncAria(target, true);
      }
    };

    const handleInput = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (target.name === 'website') return;
        if (!supportsUserInvalid) {
          const state = dirtyState.get(target) || { hasInteracted: false, hasBlurred: false };
          state.hasInteracted = true;
          dirtyState.set(target, state);
          if (state.hasBlurred) updateFallbackClass(target);
        }
        if (target.hasAttribute('aria-invalid')) syncAria(target, false);
      }
    };

    const handleInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        if (target.name === 'website') return;
        if (!supportsUserInvalid) {
          dirtyState.set(target, { hasInteracted: true, hasBlurred: true });
          updateFallbackClass(target);
        }
        announced.add(target);
        syncAria(target, false);
      }
    };

    form.addEventListener('blur', handleBlur, true);
    form.addEventListener('input', handleInput);
    form.addEventListener('invalid', handleInvalid, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', handleBlur, true);
      form.removeEventListener('input', handleInput);
      form.removeEventListener('invalid', handleInvalid, true);
    };
  }, [submittedName]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || isSubmitting) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setSubmitError(data.error || t.form.sendError);
        return;
      }

      setSubmittedName(name.trim());
    } catch {
      setSubmitError(t.form.sendError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-column">
          <header className="contact-header">
            <div className="eyebrow">{t.eyebrow}</div>
            <h1 id="contact-heading" className="page-heading">
              {t.heading}
            </h1>
            <p className="contact-intro">
              {t.intro}
              <a href={`mailto:${t.email}`} className="contact-inline-email">
                {t.email}
              </a>
              .
            </p>
          </header>

          <div>
            <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

            {submittedName ? (
              <div className="form-success" role="status">
                <h2>{t.form.successTitle}</h2>
                <p>{t.form.successBody(submittedName)}</p>
                <div className="form-success-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setSubmittedName(null);
                      setMessage('');
                    }}
                  >
                    {t.form.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} className="inquiry-form" onSubmit={handleSubmit} noValidate>
                {/* Invisible honeypot field to quietly catch spam bots */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    {t.form.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-input"
                    required
                    autoComplete="name"
                    placeholder={t.form.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    data-error="contact-name-error"
                    disabled={isSubmitting}
                  />
                  <div id="contact-name-error" className="form-error">
                    {t.form.nameError}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    {t.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-input"
                    required
                    autoComplete="email"
                    placeholder={t.form.emailPlaceholder}
                    data-error="contact-email-error"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                  />
                  <div id="contact-email-error" className="form-error">
                    {t.form.emailError}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    {t.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    required
                    minLength={10}
                    placeholder={t.form.messagePlaceholder}
                    data-error="contact-message-error"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                  />
                  <div id="contact-message-error" className="form-error">
                    {t.form.messageError}
                  </div>
                </div>

                {submitError && (
                  <p className="form-submit-error" role="alert">
                    {submitError}
                  </p>
                )}

                <div className="form-actions">
                  <button type="submit" className="btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? t.form.submitting : t.form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
