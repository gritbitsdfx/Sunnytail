export type PetFilter = 'all' | 'dog' | 'cat';

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  summary: string;
  description: string;
  petType: PetFilter;
  imageUrl?: string;
  imageAlt: string;
  fallbackIcon: string;
  variants: string[];
  details: string[];
  isBundle?: boolean;
  savingsBadge?: string;
  ctaLabel?: string;
  includedItems?: string[];
}

export interface CartItem {
  cartKey: string;
  product: StoreProduct;
  variant: string;
  quantity: number;
}

export interface GroomingService {
  id: string;
  title: string;
  duration: string;
  price: number;
  petType: 'dog' | 'cat' | 'all';
  description: string;
  includes: string[];
}

export interface GroomingReservation {
  id: string;
  serviceTitle: string;
  price: number;
  duration: string;
  petName: string;
  petType: 'dog' | 'cat';
  date: string;
  timeSlot: string;
  ownerName: string;
  ownerContact: string;
  notes: string;
}

export interface ReviewItem {
  id: string;
  title: string;
  body: string;
  author: string;
  rating: number;
}
