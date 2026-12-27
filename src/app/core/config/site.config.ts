export interface NavItem {
  label: string;
  route: string;
  exact?: boolean;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  primaryMessage: string;
  secondaryMessage: string;
  domainUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  instagramConfirmed: boolean;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // digits only with country code once confirmed
  whatsappConfigured: boolean;
  email: string;
  addressLines: string[];
  cityRegion: string;
  openingHours: { days: string; hours: string }[];
  googleMapsUrl: string;
  googleReviewUrl: string;
  businessDetailsConfirmed: boolean;
  heroVideo: {
    mp4: string | null;
    webm: string | null;
    poster: string;
    posterAlt: string;
  };
  navItems: NavItem[];
}

/**
 * CENTRALIZED PLACEHOLDER CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace values below once verified restaurant information is available.
 * Flags (`businessDetailsConfirmed`, `whatsappConfigured`, `instagramConfirmed`)
 * allow the UI to transparently label placeholder fields and never fabricate
 * real contact numbers, street addresses, or social profiles.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: 'Pizza Trevia',
  tagline: '100% Pure Vegetarian • Artisan Sourdough',
  primaryMessage: 'Crafted in Sourdough. Made with Love.',
  secondaryMessage: 'Where Good Food Meets Beautiful Moments.',
  domainUrl: 'https://pizzatrevia.example', // Replace with live production domain
  instagramHandle: '@your_instagram_handle', // Unconfirmed: QR in supplied photo shows @PIZZATREVIA_KOTA
  instagramUrl: 'https://www.instagram.com/',
  instagramConfirmed: false,
  phoneDisplay: '+91 00000 00000 (Placeholder)',
  phoneHref: '',
  whatsappNumber: '',
  whatsappConfigured: false,
  email: 'hello@pizzatrevia.example',
  addressLines: [
    'Street Address Placeholder',
    'Neighbourhood & Landmark',
    'City, State — PIN Code',
  ],
  cityRegion: 'Location Pending Confirmation',
  openingHours: [
    { days: 'Monday – Sunday', hours: 'Hours to be updated' },
  ],
  googleMapsUrl: '',
  googleReviewUrl: '',
  businessDetailsConfirmed: false,
  heroVideo: {
    // Muted looping editorial sourdough reel generated from project imagery.
    // Drop actual Pizza Trevia horizontal footage here anytime to replace seamlessly.
    mp4: '/assets/video/pizza-trevia-hero.mp4',
    webm: null,
    poster: '/assets/editorial/hero-sourdough-pizza.jpg',
    posterAlt: 'Artisan vegetarian sourdough pizza with blistered crust, fresh basil, and melted cheese in warm oven light (editorial visual)',
  },
  navItems: [
    { label: 'Home', route: '/', exact: true },
    { label: 'Our Story', route: '/our-story' },
    { label: 'Menu', route: '/menu' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Visit Us', route: '/visit-us' },
  ],
};
