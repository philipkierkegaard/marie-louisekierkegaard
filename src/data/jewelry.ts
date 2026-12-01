export type JewelryCategory = 'earrings' | 'rings' | 'necklaces' | 'bracelets';

export type Currency = 'EUR' | 'DKK';

export interface JewelryPiece {
  id: string;
  title: string;
  category: JewelryCategory;
  /** Set to null to display "Price upon inquiry" */
  priceEur: number | null;
  priceDkk: number | null;
  /** Gold karat purity (e.g., 18 for 18k) */
  goldKarat: number;
  /** Total number of diamonds in the piece (0 if none) */
  diamonds: number;
  /** First image is head-on/primary; additional entries are alternate/side viewing angles */
  images: string[];
  /** Optional CSS object-position for fine-tuning focal framing */
  imagePosition?: string;
  alt: string;
}

/**
 * MARIE-LOUISE KIERKEGAARD — Collection Catalog
 * Update prices, `goldKarat`, or `diamonds` count below anytime.
 */
export const JEWELRY_PIECES: JewelryPiece[] = [
  {
    id: 'amalfi',
    title: 'Amalfi',
    category: 'earrings',
    priceEur: 2450,
    priceDkk: 18200,
    goldKarat: 18,
    diamonds: 20,
    images: ['/images/amalfi_1.jpg', '/images/amalfi_2.JPG'],
    alt: 'Amalfi 18k gold hoop earrings with diamonds',
  },
  {
    id: 'amalfi-ii',
    title: 'Amalfi II',
    category: 'earrings',
    priceEur: 2650,
    priceDkk: 19800,
    goldKarat: 18,
    diamonds: 24,
    images: ['/images/amalfi_II_2.jpg'],
    alt: 'Amalfi II 18k gold hoop earrings with diamonds',
  },
  {
    id: 'roccia',
    title: 'Roccia',
    category: 'earrings',
    priceEur: 980,
    priceDkk: 7300,
    goldKarat: 18,
    diamonds: 0,
    images: ['/images/roccia.jpg'],
    alt: 'Roccia 18k gold hoop earrings',
  },
  {
    id: 'amalfi-ring',
    title: 'Amalfi Ring',
    category: 'rings',
    priceEur: 2200,
    priceDkk: 16400,
    goldKarat: 18,
    diamonds: 16,
    images: ['/images/amalfi_ring.jpg'],
    alt: 'Amalfi Ring in 18k gold with diamonds',
  },
  {
    id: 'etna',
    title: 'Etna',
    category: 'rings',
    priceEur: 1950,
    priceDkk: 14500,
    goldKarat: 18,
    diamonds: 1,
    images: ['/images/etna_2.jpg'],
    alt: 'Etna 18k gold ring with 1 diamond',
  },
  {
    id: 'fiora',
    title: 'Fiora',
    category: 'rings',
    priceEur: 2850,
    priceDkk: 21200,
    goldKarat: 18,
    diamonds: 6,
    images: ['/images/fiora_1.jpg', '/images/fiora_2.jpg', '/images/fiora_3.jpg'],
    alt: 'Fiora 18k gold floral ring with diamonds',
  },
  {
    id: 'fleur',
    title: 'Fleur',
    category: 'rings',
    priceEur: 2100,
    priceDkk: 15600,
    goldKarat: 18,
    diamonds: 3,
    images: ['/images/fleur_1.jpg', '/images/fleur_2.jpg'],
    alt: 'Fleur 18k gold floral ring with 3 diamonds',
  },
  {
    id: 'jasmine',
    title: 'Jasmine',
    category: 'rings',
    priceEur: 2450,
    priceDkk: 18200,
    goldKarat: 18,
    diamonds: 6,
    images: ['/images/jasmine_1.jpg', '/images/jasmine_2.jpg'],
    alt: 'Jasmine 18k gold ring with diamonds',
  },
  {
    id: 'paeonia',
    title: 'Paeonia',
    category: 'rings',
    priceEur: 2300,
    priceDkk: 17100,
    goldKarat: 18,
    diamonds: 6,
    images: ['/images/paeonia.jpg'],
    alt: 'Paeonia 18k gold ring with diamonds',
  },
  {
    id: 'palma',
    title: 'Palma',
    category: 'rings',
    priceEur: 1450,
    priceDkk: 10800,
    goldKarat: 18,
    diamonds: 5,
    images: ['/images/palma_1.JPG'],
    alt: 'Palma 18k gold ring with diamonds',
  },
  {
    id: 'roma',
    title: 'Roma',
    category: 'necklaces',
    priceEur: 1850,
    priceDkk: 13800,
    goldKarat: 18,
    diamonds: 1,
    images: ['/images/roma.jpg'],
    imagePosition: 'center 75%',
    alt: 'Roma 18k gold cross necklace with 1 diamond',
  },
];

export function formatPrice(piece: JewelryPiece, currency: Currency): string {
  if (currency === 'DKK') {
    if (piece.priceDkk === null) return 'Price upon inquiry';
    return `${piece.priceDkk.toLocaleString('da-DK')} DKK`;
  }
  if (piece.priceEur === null) return 'Price upon inquiry';
  return `€${piece.priceEur.toLocaleString('en-US')}`;
}

export function formatGoldPurity(piece: JewelryPiece): string {
  return `${piece.goldKarat}k gold`;
}

export function formatDiamondCount(piece: JewelryPiece): string | null {
  if (piece.diamonds <= 0) return null;
  return piece.diamonds === 1 ? '1 diamond' : `${piece.diamonds} diamonds`;
}

export function formatPieceSummary(piece: JewelryPiece): string {
  const gold = formatGoldPurity(piece);
  const diamonds = formatDiamondCount(piece);
  return diamonds ? `${gold} · ${diamonds}` : gold;
}
