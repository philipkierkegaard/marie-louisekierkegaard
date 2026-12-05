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
  /** Total diamond carat weight formatted for display (null if no diamonds) */
  diamondCarat: string | null;
  /** First image is head-on/primary; additional entries are alternate/side viewing angles */
  images: string[];
  /** Optional CSS object-position for fine-tuning focal framing */
  imagePosition?: string;
  /** Optional object-fit override for primary grid image when subject sits close to horizontal edges */
  primaryImageFit?: 'cover' | 'contain';
  alt: string;
}

/**
 * MARIE-LOUISE KIERKEGAARD — Collection Catalog
 * Update prices, `goldKarat`, or `diamondCarat` below anytime.
 */
export const JEWELRY_PIECES: JewelryPiece[] = [
  {
    id: 'amalfi',
    title: 'Amalfi',
    category: 'earrings',
    priceEur: 5630,
    priceDkk: 42000,
    goldKarat: 18,
    diamondCarat: '0.90',
    images: ['/images/amalfi_2.JPG', '/images/amalfi_1.jpg'],
    primaryImageFit: 'contain',
    alt: 'Amalfi 18k gold hoop earrings with 0.90 carat diamonds',
  },
  {
    id: 'amalfi-ii',
    title: 'Amalfi II',
    category: 'earrings',
    priceEur: 10050,
    priceDkk: 75000,
    goldKarat: 18,
    diamondCarat: '2.60',
    images: ['/images/amalfi_II_2.jpg'],
    alt: 'Amalfi II 18k gold hoop earrings with 2.60 carat diamonds',
  },
  {
    id: 'roccia',
    title: 'Roccia',
    category: 'earrings',
    priceEur: 3550,
    priceDkk: 26500,
    goldKarat: 18,
    diamondCarat: null,
    images: ['/images/roccia.jpg'],
    alt: 'Roccia 18k gold hoop earrings',
  },
  {
    id: 'amalfi-ring',
    title: 'Amalfi Ring',
    category: 'rings',
    priceEur: 2780,
    priceDkk: 20750,
    goldKarat: 18,
    diamondCarat: '0.45',
    images: ['/images/amalfi_ring.jpg'],
    alt: 'Amalfi Ring in 18k gold with 0.45 carat diamonds',
  },
  {
    id: 'etna',
    title: 'Etna',
    category: 'rings',
    priceEur: 4960,
    priceDkk: 37000,
    goldKarat: 18,
    diamondCarat: '0.30',
    images: ['/images/etna_2.jpg'],
    alt: 'Etna 18k gold ring with 0.30 carat diamond',
  },
  {
    id: 'fiora',
    title: 'Fiora',
    category: 'rings',
    priceEur: 3320,
    priceDkk: 24750,
    goldKarat: 18,
    diamondCarat: '0.18',
    images: ['/images/fiora_1.jpg', '/images/fiora_2.jpg', '/images/fiora_3.jpg'],
    alt: 'Fiora 18k gold floral ring with 0.18 carat diamonds',
  },
  {
    id: 'fleur',
    title: 'Fleur',
    category: 'rings',
    priceEur: 2110,
    priceDkk: 15750,
    goldKarat: 18,
    diamondCarat: '0.05',
    images: ['/images/fleur_1.jpg', '/images/fleur_2.jpg'],
    alt: 'Fleur 18k gold floral ring with 0.05 carat diamonds',
  },
  {
    id: 'jasmine',
    title: 'Jasmine',
    category: 'rings',
    priceEur: 2940,
    priceDkk: 21900,
    goldKarat: 18,
    diamondCarat: '0.15',
    images: ['/images/jasmine_1.jpg', '/images/jasmine_2.jpg'],
    alt: 'Jasmine 18k gold ring with 0.15 carat diamonds',
  },
  {
    id: 'paeonia',
    title: 'Paeonia',
    category: 'rings',
    priceEur: 3450,
    priceDkk: 25750,
    goldKarat: 18,
    diamondCarat: '0.32',
    images: ['/images/paeonia.jpg'],
    alt: 'Paeonia 18k gold ring with 0.32 carat diamonds',
  },
  {
    id: 'palma',
    title: 'Palma',
    category: 'rings',
    priceEur: 1680,
    priceDkk: 12500,
    goldKarat: 18,
    diamondCarat: '0.075',
    images: ['/images/palma_1.JPG'],
    alt: 'Palma 18k gold ring with 0.075 carat diamonds',
  },
  {
    id: 'roma',
    title: 'Roma',
    category: 'necklaces',
    priceEur: 2510,
    priceDkk: 18750,
    goldKarat: 18,
    diamondCarat: '0.05',
    images: ['/images/roma.jpg'],
    imagePosition: 'center 75%',
    alt: 'Roma 18k gold cross necklace with 0.05 carat diamond',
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

export function formatPieceSummary(piece: JewelryPiece): string {
  if (piece.diamondCarat) {
    return `${piece.goldKarat}k gold · ${piece.diamondCarat} ct diamonds`;
  }
  return `${piece.goldKarat}k gold`;
}

export function formatPieceDetailLine(piece: JewelryPiece): string {
  if (piece.diamondCarat) {
    return `${piece.title} handcrafted in ${piece.goldKarat}k gold set with a total of ${piece.diamondCarat} carat diamonds.`;
  }
  return `${piece.title} handcrafted in ${piece.goldKarat}k gold.`;
}
