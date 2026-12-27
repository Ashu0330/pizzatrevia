import { Injectable } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import {
  CustomerReview,
  GalleryItem,
  MenuItem,
  StoryChapter,
} from '../models/content.models';

/**
 * Local data layer shaped identically to a future REST API response.
 * Swap internals with `HttpClient` calls when an API is introduced.
 *
 * IMPORTANT:
 * - Menu names, descriptions, and prices below are clearly marked PLACEHOLDERS
 *   until verified Pizza Trevia menu data is supplied.
 * - Customer reviews array is intentionally EMPTY — zero fake names, ratings,
 *   or testimonials are fabricated. Add real verified Google reviews here.
 */
@Injectable({ providedIn: 'root' })
export class DataService {
  readonly site = SITE_CONFIG;

  readonly menuItems: MenuItem[] = [
    {
      id: 'sig-margherita',
      name: 'Classic Basil Margherita',
      category: 'signature',
      description: 'Placeholder description — blistered sourdough base, tomato sauce, melted mozzarella, and fresh basil leaves.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isBestseller: true,
      isPureVeg: true,
      image: '/assets/editorial/pizza-margherita.jpg',
      imageAlt: 'Artisan sourdough margherita pizza topped with fresh basil and melted mozzarella (editorial visual)',
      imageSource: 'editorial',
      tags: ['Sourdough', 'Sample Item'],
    },
    {
      id: 'sig-mushroom',
      name: 'Roasted Mushroom & Herb',
      category: 'signature',
      description: 'Placeholder description — earthy roasted mushrooms, garlic notes, creamy cheese, and fragrant garden thyme.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isBestseller: true,
      isPureVeg: true,
      image: '/assets/editorial/pizza-mushroom.jpg',
      imageAlt: 'Sourdough pizza topped with roasted mushrooms, cheese, and fresh herbs (editorial visual)',
      imageSource: 'editorial',
      tags: ['Sourdough', 'Sample Item'],
    },
    {
      id: 'sig-garden',
      name: 'Charred Garden Vegetable',
      category: 'signature',
      description: 'Placeholder description — colourful roasted peppers, courgette, red onion, olives, and house tomato base.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isPureVeg: true,
      image: '/assets/editorial/pizza-garden-veg.jpg',
      imageAlt: 'Vegetarian sourdough pizza topped with roasted bell peppers, olives, and herbs (editorial visual)',
      imageSource: 'editorial',
      tags: ['Sourdough', 'Sample Item'],
    },
    {
      id: 'sig-pesto',
      name: 'Basil Pesto & Cherry Tomato',
      category: 'signature',
      description: 'Placeholder description — vibrant basil pesto, blistered cherry tomatoes, and bubbling mozzarella on crisp crust.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isBestseller: true,
      isPureVeg: true,
      image: '/assets/editorial/pizza-pesto.jpg',
      imageAlt: 'Sourdough pizza with vibrant green basil pesto and roasted cherry tomatoes (editorial visual)',
      imageSource: 'editorial',
      tags: ['Sourdough', 'Sample Item'],
    },
    {
      id: 'sig-olive-garlic',
      name: 'Olive, Tomato & Garlic',
      category: 'classics',
      description: 'Placeholder description — warm crushed tomato sauce, briny black and green olives, and golden roasted garlic.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isPureVeg: true,
      image: '/assets/editorial/pizza-olives.jpg',
      imageAlt: 'Artisan vegetarian pizza with black olives, tomato slices, and herbs (editorial visual)',
      imageSource: 'editorial',
      tags: ['Classic', 'Sample Item'],
    },
    {
      id: 'bread-sourdough-loaf',
      name: 'House Sourdough Loaf',
      category: 'breads',
      description: 'Placeholder description — crusty artisan sourdough bread baked fresh and packaged in-house. Add exact weight & price.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isPureVeg: true,
      image: '/assets/real/sourdough-shelf.jpg',
      imageAlt: 'Packaged artisan sourdough loaves displayed in woven baskets inside Pizza Trevia',
      imageSource: 'real',
      tags: ['Real Photo', 'Sample Item'],
    },
    {
      id: 'bread-focaccia',
      name: 'Rosemary & Olive Focaccia',
      category: 'breads',
      description: 'Placeholder description — golden, dimpled flatbread finished with olive oil, sea salt, and sprigs of rosemary.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isPureVeg: true,
      image: '/assets/editorial/bread-focaccia.jpg',
      imageAlt: 'Golden baked rosemary and olive oil focaccia bread on wooden board (editorial visual)',
      imageSource: 'editorial',
      tags: ['Artisan Bread', 'Sample Item'],
    },
    {
      id: 'side-dips',
      name: 'Warm Garlic Bread & Herb Oil',
      category: 'sides',
      description: 'Placeholder description — crisp baked sourdough slices paired with house olive oil, flaky salt, and tomato dipping sauce.',
      priceLabel: '₹ —',
      isPlaceholder: true,
      isPureVeg: true,
      image: '/assets/editorial/ingredients-cheese-olives.jpg',
      imageAlt: 'Torn mozzarella, olives, cherry tomatoes, oregano, and olive oil on wood board (editorial visual)',
      imageSource: 'editorial',
      tags: ['To Share', 'Sample Item'],
    },
  ];

  readonly storyChapters: StoryChapter[] = [
    {
      id: 'chapter-flour',
      step: '01',
      title: 'Simple',
      italicWord: 'beginnings',
      body: 'Every pie starts with thoughtful essentials — flour, water, salt, and care. No shortcuts, no unnecessary noise, just honest craft carried forward batch by batch.',
      image: '/assets/editorial/craft-dough-hands.jpg',
      imageAlt: 'Baker hands gently shaping soft sourdough pizza dough dusted with flour (editorial visual)',
      imageNote: 'Editorial craft visual',
      sourceType: 'editorial',
    },
    {
      id: 'chapter-stretch',
      step: '02',
      title: 'Shaped',
      italicWord: 'by hand',
      body: 'Gentle stretching preserves the airy, rustic edge that gives each sourdough pizza its unmistakable texture — crisp on the outside, tender at the centre.',
      image: '/assets/editorial/craft-peel-oven.jpg',
      imageAlt: 'Artisan pizza dusted with flour resting on a wooden peel near a glowing oven (editorial visual)',
      imageNote: 'Editorial craft visual',
      sourceType: 'editorial',
    },
    {
      id: 'chapter-bake',
      step: '03',
      title: 'Baked until',
      italicWord: 'blistered',
      body: 'High, enveloping heat coaxes golden leopard spotting across the crust, melts cheese gently, and wakes up the aroma of fresh basil the moment it reaches your table.',
      image: '/assets/editorial/craft-crust-detail.jpg',
      imageAlt: 'Close-up of a freshly baked blistered sourdough pizza crust in warm golden light (editorial visual)',
      imageNote: 'Editorial craft visual',
      sourceType: 'editorial',
    },
    {
      id: 'chapter-loaves',
      step: '04',
      title: 'Beyond',
      italicWord: 'the slice',
      body: 'Alongside pizzas straight from the oven, our shelves hold baked sourdough loaves and flatbreads ready to carry a piece of Trevia home.',
      image: '/assets/real/sourdough-shelf.jpg',
      imageAlt: 'Woven baskets holding packaged Pizza Trevia sourdough loaves inside the restaurant',
      imageNote: 'Actual Pizza Trevia photograph',
      sourceType: 'real',
    },
  ];

  readonly galleryItems: GalleryItem[] = [
    // Real Pizza Trevia photos (cropped derivatives from untouched originals)
    {
      id: 'real-sconce',
      src: '/assets/real/botanical-sconce-panel.jpg',
      alt: 'Wood-framed sage botanical wall panel with warm fluted glass sconce inside Pizza Trevia',
      caption: 'Warm light & botanical trim',
      category: 'real',
      sourceType: 'real',
      aspect: 'portrait',
    },
    {
      id: 'real-shelf',
      src: '/assets/real/sourdough-shelf.jpg',
      alt: 'Woven baskets filled with Pizza Trevia packaged sourdough loaves',
      caption: 'House sourdough shelf',
      category: 'real',
      sourceType: 'real',
      aspect: 'portrait',
    },
    {
      id: 'real-dining',
      src: '/assets/real/evening-dining-corner.jpg',
      alt: 'Guests gathered around a wooden table by the storefront window at Pizza Trevia in the evening',
      caption: 'Evening tables',
      category: 'real',
      sourceType: 'real',
      aspect: 'portrait',
    },
    {
      id: 'real-sign',
      src: '/assets/real/counter-sign-archive.jpg',
      alt: 'Original Pizza Trevia backlit counter sign above the kitchen reading Crafted in Sourdough, Pure Vegetarian',
      caption: 'The counter sign',
      category: 'real',
      sourceType: 'real',
      aspect: 'landscape',
    },
    // Editorial conceptual photography (never misrepresented as real venue interior)
    {
      id: 'ed-hero',
      src: '/assets/editorial/hero-sourdough-pizza.jpg',
      alt: 'Warm-lit artisan vegetarian sourdough pizza on dark table (editorial visual)',
      caption: 'Fresh from the oven',
      category: 'pizzas',
      sourceType: 'editorial',
      aspect: 'wide',
    },
    {
      id: 'ed-margherita',
      src: '/assets/editorial/pizza-margherita.jpg',
      alt: 'Margherita sourdough pizza with basil leaves (editorial visual)',
      caption: 'Classic basil & tomato',
      category: 'pizzas',
      sourceType: 'editorial',
      aspect: 'square',
    },
    {
      id: 'ed-mushroom',
      src: '/assets/editorial/pizza-mushroom.jpg',
      alt: 'Roasted mushroom sourdough pizza with thyme (editorial visual)',
      caption: 'Mushroom & garden herbs',
      category: 'pizzas',
      sourceType: 'editorial',
      aspect: 'square',
    },
    {
      id: 'ed-dough',
      src: '/assets/editorial/craft-dough-hands.jpg',
      alt: 'Shaping flour-dusted sourdough pizza dough (editorial visual)',
      caption: 'Shaping the dough',
      category: 'craft',
      sourceType: 'editorial',
      aspect: 'portrait',
    },
    {
      id: 'ed-ing-1',
      src: '/assets/editorial/ingredients-basil-tomato.jpg',
      alt: 'Fresh basil, ripe tomatoes, garlic, and olive oil on linen (editorial visual)',
      caption: 'Basil, tomato & oil',
      category: 'ingredients',
      sourceType: 'editorial',
      aspect: 'landscape',
    },
    {
      id: 'ed-ing-2',
      src: '/assets/editorial/ingredients-cheese-olives.jpg',
      alt: 'Fresh mozzarella, black olives, and herbs on wooden board (editorial visual)',
      caption: 'Mozzarella & olives',
      category: 'ingredients',
      sourceType: 'editorial',
      aspect: 'square',
    },
    {
      id: 'ed-moments-1',
      src: '/assets/editorial/moment-table-sharing.jpg',
      alt: 'Hands sharing warm vegetarian sourdough pizza across a candlelit wooden table (editorial visual)',
      caption: 'Made for sharing',
      category: 'moments',
      sourceType: 'editorial',
      aspect: 'wide',
    },
    {
      id: 'ed-moments-2',
      src: '/assets/editorial/bread-focaccia.jpg',
      alt: 'Rosemary focaccia baked golden with olive oil (editorial visual)',
      caption: 'Golden focaccia',
      category: 'craft',
      sourceType: 'editorial',
      aspect: 'square',
    },
    {
      id: 'ed-moments-3',
      src: '/assets/editorial/pizza-garden-veg.jpg',
      alt: 'Charred garden vegetable sourdough pizza on ceramic plate (editorial visual)',
      caption: 'Charred garden harvest',
      category: 'pizzas',
      sourceType: 'editorial',
      aspect: 'portrait',
    },
    {
      id: 'ed-moments-4',
      src: '/assets/editorial/craft-crust-detail.jpg',
      alt: 'Close-up of blistered sourdough crust edge with basil leaf (editorial visual)',
      caption: 'Leopard-spotted crust',
      category: 'craft',
      sourceType: 'editorial',
      aspect: 'portrait',
    },
  ];

  /**
   * Intentionally empty until verified customer reviews are provided.
   * Example entry structure:
   * { id: 'rev-1', author: 'Real Name', source: 'Google Review', dateLabel: 'Month Year', rating: 5, quote: 'Exact review text...' }
   */
  readonly reviews: CustomerReview[] = [];

  buildWhatsAppUrl(message: string): string | null {
    if (!this.site.whatsappConfigured || !this.site.whatsappNumber) {
      return null;
    }
    return `https://wa.me/${this.site.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  getSignaturePizzas(): MenuItem[] {
    return this.menuItems.filter((item) => item.category === 'signature' || item.category === 'classics');
  }
}
