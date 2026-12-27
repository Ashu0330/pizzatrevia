import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { GalleryItem } from '../../core/models/content.models';
import { SectionLabel } from '../../shared/components/section-label/section-label';
import { Lightbox, LightboxImage } from '../../shared/components/lightbox/lightbox';

type GalleryFilter = 'all' | GalleryItem['category'];

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [SectionLabel, Lightbox],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <app-section-label text="Visual Archive" tone="dark" />
        <h1 class="display-h1" style="margin-top: 1.15rem; color: var(--color-cream);">
          Pizza Trevia,<br />
          <em class="editorial-italic" style="color: #E7BA85;">Through the Lens.</em>
        </h1>
        <p class="lead-copy text-cream-soft" style="margin-top: 1.25rem; max-width: 54ch;">
          Authentic photographs from the restaurant are clearly distinguished from conceptual editorial food photography.
        </p>
      </div>
    </section>

    <section class="surface-cream section-pad">
      <div class="container">
        <div class="gal-filters hairline-bottom" role="tablist" aria-label="Gallery filter">
          @for (f of filters; track f.key) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === f.key"
              class="gal-btn"
              [class.is-active]="activeFilter() === f.key"
              (click)="activeFilter.set(f.key)"
            >
              {{ f.label }}
            </button>
          }
        </div>

        <div class="gal-grid">
          @for (item of items(); track item.id) {
            <figure class="gal-item">
              <button
                type="button"
                class="gal-frame media-frame"
                (click)="openLightbox(item)"
                [attr.aria-label]="'Open preview: ' + item.caption"
              >
                <img [src]="item.src" [alt]="item.alt" loading="lazy" width="800" height="900" />
                <span class="gal-source" [class.gal-source--real]="item.sourceType === 'real'">
                  {{ item.sourceType === 'real' ? 'Real Photo' : 'Editorial Visual' }}
                </span>
              </button>
              <figcaption class="gal-cap">{{ item.caption }}</figcaption>
            </figure>
          }
        </div>
      </div>

      <app-lightbox [image]="selected()" (closed)="selected.set(null)" />
    </section>
  `,
  styles: `
    .gal-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
      padding-bottom: 1.4rem;
      margin-bottom: clamp(2rem, 4vw, 3rem);
    }
    .gal-btn {
      padding: 0.65rem 1.25rem;
      border: 1px solid rgba(35, 35, 33, 0.22);
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      transition: all var(--transition-fast);
    }
    .gal-btn.is-active,
    .gal-btn:hover {
      background: var(--color-charcoal);
      border-color: var(--color-charcoal);
      color: var(--color-cream);
    }
    .gal-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(1rem, 2vw, 1.65rem);
    }
    .gal-item { margin: 0; display: flex; flex-direction: column; gap: 0.55rem; }
    .gal-frame { width: 100%; aspect-ratio: 4 / 5; position: relative; display: block; }
    .gal-source {
      position: absolute;
      top: 0.7rem;
      left: 0.7rem;
      padding: 0.28rem 0.62rem;
      font-size: 0.6rem;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      background: rgba(35, 35, 33, 0.8);
      color: var(--color-cream);
    }
    .gal-source--real { background: rgba(67, 91, 76, 0.9); }
    .gal-cap {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-muted);
    }
    @media (max-width: 900px) { .gal-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 540px) { .gal-grid { grid-template-columns: 1fr; } }
  `,
})
export class GalleryPage implements OnInit {
  private readonly data = inject(DataService);
  private readonly seo = inject(SeoService);

  protected readonly filters: { key: GalleryFilter; label: string }[] = [
    { key: 'all', label: 'Everything' },
    { key: 'real', label: 'Real Restaurant' },
    { key: 'pizzas', label: 'Pizzas' },
    { key: 'craft', label: 'Sourdough Craft' },
    { key: 'ingredients', label: 'Ingredients' },
    { key: 'moments', label: 'Moments' },
  ];

  protected readonly activeFilter = signal<GalleryFilter>('all');
  protected readonly selected = signal<LightboxImage | null>(null);

  protected readonly items = computed(() => {
    const f = this.activeFilter();
    return f === 'all'
      ? this.data.galleryItems
      : this.data.galleryItems.filter((item) => item.category === f);
  });

  ngOnInit(): void {
    this.seo.updatePage({
      title: 'Gallery',
      description: 'Browse authentic interior photos and editorial sourdough pizza imagery from Pizza Trevia.',
      path: '/gallery',
    });
  }

  protected openLightbox(item: GalleryItem): void {
    this.selected.set({
      src: item.src,
      alt: item.alt,
      caption: item.caption,
      sourceLabel: item.sourceType === 'real' ? 'Actual restaurant photo' : 'Editorial conceptual visual',
    });
  }
}
