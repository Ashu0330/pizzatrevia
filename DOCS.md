# Pizza Trevia — Website Customization & Replacement Guide

This Angular 22 (`@angular/ssr` prerendered) website uses a clean, local-data-first architecture so you can update branding, photography, video, menu data, reviews, and business details without touching layout code.

## 1. Update Business Details, Contact, Hours & Social Links
Edit **`src/app/core/config/site.config.ts`**:
- `domainUrl`: Set your live production domain (also update `public/sitemap.xml`, `public/robots.txt`, and `security.allowedHosts` in `angular.json` or set the `NG_ALLOWED_HOSTS` environment variable for SSR deployment).
- `addressLines`, `phoneDisplay`, `phoneHref`, `email`, `openingHours`, `googleMapsUrl`, `googleReviewUrl`.
- Set `businessDetailsConfirmed: true` once verified — this hides placeholder notices and enables full `Restaurant` JSON-LD contact/address markup.
- `instagramHandle` & `instagramUrl` → set `instagramConfirmed: true`. *(Note: `@PIZZATREVIA_KOTA` was visible on the QR card in your supplied interior photo and was intentionally left unconfirmed until you verify it.)*
- `whatsappNumber`: digits only with country code (e.g. `919876543210`) → set `whatsappConfigured: true` to activate live WhatsApp enquiries & menu ordering links.

## 2. Replace Menu Items, Pricing & Customer Reviews
Edit **`src/app/core/services/data.service.ts`**:
- `menuItems`: Replace placeholder names, descriptions, prices (`₹ —`), images, and set `isPlaceholder: false`.
- `reviews`: Currently **intentionally empty** (zero fabricated reviews). Add real verified Google reviews using the `CustomerReview` interface — the minimalist Swiper slider activates automatically when 2+ reviews exist.
- `storyChapters` & `galleryItems`: Swap captions, source flags (`'real' | 'editorial'`), or image paths.

## 3. Replace Photographs & Preserve Provenance
Keep original assets strictly separated from conceptual imagery:
- `public/assets/originals/` — **Untouched archive** of your uploaded raw photos & logo reference.
- `public/assets/real/` — Cropped, warm-graded derivatives of authentic Pizza Trevia photographs (`botanical-sconce-panel.jpg`, `sourdough-shelf.jpg`, `evening-dining-corner.jpg`, `counter-sign-archive.jpg`).
- `public/assets/editorial/` — Cohesive **conceptual 100% pure vegetarian sourdough** imagery. Replace each file with matching dimensions/orientation from real photoshoots whenever ready.

## 4. Replace Hero Video
Drop `pizza-trevia-hero.mp4` (and optional `.webm`) into `public/assets/video/` and update `SITE_CONFIG.heroVideo` (see `public/assets/video/README.md`).

## 5. Logo Suite (Scalable Vector SVGs)
Hand-crafted SVGs recreated from your botanical wreath reference live in **`public/assets/logo/`**:
- `pizza-trevia-emblem-dark.svg` (charcoal/dark backgrounds)
- `pizza-trevia-emblem-light.svg` (cream/light backgrounds)
- `pizza-trevia-horizontal-dark.svg` & `pizza-trevia-horizontal-light.svg` (navigation)
- `pizza-trevia-mark.svg` (icon-only crest for mobile/app use)
- `public/favicon.svg` (browser tab icon)

The Angular `<app-brand-logo>` component (`src/app/shared/components/brand-logo/brand-logo.ts`) renders crisp inline SVG so `Fraunces` and `Plus Jakarta Sans` webfonts apply directly.

## 6. Commands
- Dev server: `npm start`
- Production SSR build: `npm run build`
- Serve SSR build locally: `npm run serve:ssr:Restaurant`
- Unit tests: `npm test`
