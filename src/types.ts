export type MenuCategory =
  | 'All Items'
  | 'Ganpat Special Chaat'
  | 'Golgappe & Chaat'
  | 'South Indian'
  | 'Chinese'
  | 'Momos'
  | 'Sweets'
  | 'Beverages';

export type CulinaryArtVariant =
  | 'chaat'
  | 'golgappe'
  | 'dosa'
  | 'momos'
  | 'chinese'
  | 'sweets'
  | 'beverages'
  | 'pavbhaji';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Items'>;
  description: string;
  price: number;
  servingNote?: string;
  isVeg: boolean;
  isBestseller?: boolean;
  isSignature?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Tangy' | 'Sweet';
  image?: string;
  imageAlt?: string;
  artVariant: CulinaryArtVariant;
  priceNote?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  packagingNote: number;
  estimatedTotal: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
  layoutSpan: 'tall' | 'wide' | 'standard';
}

export interface DemoCheckoutForm {
  customerName: string;
  phone: string;
  orderType: 'Dine-In' | 'Takeaway';
  notes: string;
}

export interface DemoCheckoutValidation {
  isValid: boolean;
  errors: Partial<Record<keyof DemoCheckoutForm, string>>;
}
