import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_CONFIG } from '../config/site.config';

export interface SeoPageData {
  title: string;
  description: string;
  path: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  updatePage(data: SeoPageData): void {
    const fullTitle = data.title.includes(SITE_CONFIG.brandName)
      ? data.title
      : `${data.title} — ${SITE_CONFIG.brandName}`;
    const canonicalUrl = `${SITE_CONFIG.domainUrl}${data.path === '/' ? '' : data.path}`;
    const imageUrl = data.image ?? SITE_CONFIG.heroVideo.poster;

    this.titleService.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: data.description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });

    this.setCanonical(canonicalUrl);
  }

  injectRestaurantSchema(): void {
    const id = 'pt-restaurant-jsonld';
    const existing = this.doc.getElementById(id);
    if (existing) existing.remove();

    const script = this.doc.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: SITE_CONFIG.brandName,
      description: `${SITE_CONFIG.primaryMessage} ${SITE_CONFIG.tagline}.`,
      servesCuisine: ['Sourdough Pizza', 'Artisan Bread', 'Vegetarian'],
      suitableForDiet: 'https://schema.org/VegetarianDiet',
      url: SITE_CONFIG.domainUrl,
      image: `${SITE_CONFIG.domainUrl}${SITE_CONFIG.heroVideo.poster}`,
    };
    // Only emit verified contact/address/social properties once confirmed
    if (SITE_CONFIG.businessDetailsConfirmed) {
      schema['telephone'] = SITE_CONFIG.phoneDisplay;
      schema['address'] = {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.addressLines.join(', '),
      };
      if (SITE_CONFIG.googleMapsUrl) {
        schema['hasMap'] = SITE_CONFIG.googleMapsUrl;
      }
    }
    if (SITE_CONFIG.instagramConfirmed) {
      schema['sameAs'] = [SITE_CONFIG.instagramUrl];
    }
    script.text = JSON.stringify(schema);
    this.doc.head.appendChild(script);
  }

  private setCanonical(href: string): void {
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', href);
    // Keep browser tab smooth if ever running client-side
    if (this.isBrowser) {
      this.doc.documentElement.lang = 'en';
    }
  }
}
