export type MenuCategory = 'signature' | 'classics' | 'breads' | 'sides';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  priceLabel: string; // Placeholder until real menu pricing is supplied
  isPlaceholder: boolean;
  isBestseller?: boolean;
  isPureVeg: true;
  image: string;
  imageAlt: string;
  imageSource: 'real' | 'editorial';
  tags?: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'real' | 'pizzas' | 'craft' | 'ingredients' | 'moments';
  sourceType: 'real' | 'editorial';
  aspect: 'portrait' | 'landscape' | 'square' | 'wide';
}

export interface StoryChapter {
  id: string;
  step: string;
  title: string;
  italicWord?: string;
  body: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  sourceType: 'real' | 'editorial';
}

export interface CustomerReview {
  id: string;
  author: string;
  source: string;
  dateLabel: string;
  rating: number;
  quote: string;
}
