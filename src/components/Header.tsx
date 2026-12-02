import { useEffect, useRef } from 'react';
import { ChevronDown, Menu, Search } from 'lucide-react';
import { Currency } from '../data/jewelry';
import { COPY } from '../data/translations';

export type PageRoute = 'home' | 'works' | 'bespoke' | 'about' | 'contact';

interface HeaderProps {
  currentPage: PageRoute;
  currency: Currency;
  onNavigate: (page: PageRoute) => void;
  onToggleCurrency: () => void;
  onOpenSearch: () => void;
}

export function Header({
  currentPage,
  currency,
  onNavigate,
  onToggleCurrency,
  onOpenSearch,
}: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastCollapsedWidthRef = useRef(0);

  // Dynamically measure inline row fit and synchronize popover attribute (modern-web-guidance: navbar)
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    let rafId = 0;

    const updateLayout = (force = false) => {
      const currentWidth = header.clientWidth;
      const isCurrentlyWide = header.classList.contains('is-wide');

      // Avoid layout thrashing on shrink while collapsed; remeasure only when growing or forced
      if (!force && !isCurrentlyWide && currentWidth <= lastCollapsedWidthRef.current) {
        return;
      }

      const wasPopoverOpen =
        !isCurrentlyWide &&
        (menu.matches(':popover-open') || menu.classList.contains(':popover-open'));

      header.classList.add('is-measuring');

      let fitsInline = false;
      if (currentWidth >= 860) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
        fitsInline = inner.scrollWidth <= inner.clientWidth + 1;
      }

      if (fitsInline) {
        header.classList.add('is-wide');
        menu.removeAttribute('popover');
      } else {
        header.classList.remove('is-wide');
        menu.setAttribute('popover', 'auto');
        lastCollapsedWidthRef.current = currentWidth;
        if (wasPopoverOpen && typeof menu.showPopover === 'function') {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open or polyfill pending
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    updateLayout(true);

    const observer = new ResizeObserver(() => updateLayout(false));
    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    e.preventDefault();
    const menu = menuRef.current;
    if (menu && menu.hasAttribute('popover') && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
    onNavigate(page);
  };

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="container header-inner">
        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="menu-button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
            aria-label={COPY.nav.menu}
          >
            <Menu size={20} strokeWidth={1.35} aria-hidden="true" />
          </button>

          <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
            <li>
              <a
                href="#works"
                className="nav-link"
                aria-current={currentPage === 'works' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, 'works')}
              >
                {COPY.nav.works}
              </a>
            </li>
            <li>
              <a
                href="#bespoke"
                className="nav-link"
                aria-current={currentPage === 'bespoke' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, 'bespoke')}
              >
                {COPY.nav.bespoke}
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="nav-link"
                aria-current={currentPage === 'about' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, 'about')}
              >
                {COPY.nav.about}
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="nav-link"
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, 'contact')}
              >
                {COPY.nav.contact}
              </a>
            </li>
          </ul>
        </nav>

        <a
          href="#home"
          className="site-brand"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Marie-Louise Kierkegaard"
        >
          MARIE-LOUISE KIERKEGAARD
        </a>

        <div className="header-utilities">
          <button
            type="button"
            className="lang-button"
            onClick={onToggleCurrency}
            aria-label={COPY.nav.currencyLabel}
            title={currency === 'EUR' ? 'Switch prices to DKK' : 'Switch prices to EUR'}
          >
            <span>{currency}</span>
            <ChevronDown size={12} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="icon-button"
            onClick={onOpenSearch}
            aria-label={COPY.nav.searchLabel}
          >
            <Search size={17} strokeWidth={1.4} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
