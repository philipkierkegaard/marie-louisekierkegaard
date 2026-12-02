import { useEffect, useState } from 'react';
import { Currency, JEWELRY_PIECES, JewelryPiece } from './data/jewelry';
import { Header, PageRoute } from './components/Header';
import { HomeView } from './components/HomeView';
import { CategoryFilter, GalleryView } from './components/GalleryView';
import { BespokeView } from './components/BespokeView';
import { PieceDetailDialog } from './components/PieceDetailDialog';
import { SearchDialog } from './components/SearchDialog';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'works' || hash === 'jewelry' || hash === 'shop') return 'works';
  if (hash === 'bespoke') return 'bespoke';
  if (hash === 'about') return 'about';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export function App() {
  const [page, setPage] = useState<PageRoute>(parseHashRoute);
  const [currency, setCurrency] = useState<Currency>('EUR');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedPiece, setSelectedPiece] = useState<JewelryPiece | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync browser back/forward navigation with hash
  useEffect(() => {
    const onHashChange = () => setPage(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextPage: PageRoute) => {
    setPage(nextPage);
    const targetHash = nextPage === 'home' ? '' : `#${nextPage}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    navigate('works');
  };

  const handleOpenPieceById = (pieceId: string) => {
    const found = JEWELRY_PIECES.find((p) => p.id === pieceId);
    if (found) {
      setSelectedPiece(found);
    } else {
      navigate('works');
    }
  };

  const handleInquirePiece = () => {
    setSelectedPiece(null);
    navigate('contact');
  };

  const handleInquireBespoke = () => {
    navigate('contact');
  };

  return (
    <div className="app-shell">
      <Header
        currentPage={page}
        currency={currency}
        onNavigate={navigate}
        onToggleCurrency={() => setCurrency((prev) => (prev === 'EUR' ? 'DKK' : 'EUR'))}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="app-main">
        {page === 'home' && (
          <HomeView
            onExploreCategory={handleExploreCategory}
            onOpenPieceById={handleOpenPieceById}
            onNavigate={navigate}
          />
        )}

        {page === 'works' && (
          <GalleryView
            pieces={JEWELRY_PIECES}
            activeCategory={activeCategory}
            currency={currency}
            onSelectCategory={setActiveCategory}
            onSelectPiece={setSelectedPiece}
          />
        )}

        {page === 'bespoke' && <BespokeView onInquireBespoke={handleInquireBespoke} />}

        {page === 'about' && <AboutView onGoToContact={() => navigate('contact')} />}

        {page === 'contact' && <ContactView />}
      </main>

      <Footer />

      <PieceDetailDialog
        piece={selectedPiece}
        currency={currency}
        onClose={() => setSelectedPiece(null)}
        onInquire={handleInquirePiece}
      />

      <SearchDialog
        open={searchOpen}
        pieces={JEWELRY_PIECES}
        currency={currency}
        onClose={() => setSearchOpen(false)}
        onSelectPiece={(piece) => {
          setSearchOpen(false);
          setSelectedPiece(piece);
        }}
      />
    </div>
  );
}
export default App;
