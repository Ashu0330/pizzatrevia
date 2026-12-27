import { Component, inject, signal } from '@angular/core';
import { DataService } from '../../../../core/services/data.service';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';
import { Lightbox, LightboxImage } from '../../../../shared/components/lightbox/lightbox';

interface IgTile {
  src: string;
  alt: string;
  caption: string;
  sourceLabel: string;
}

@Component({
  selector: 'app-instagram-gallery',
  standalone: true,
  imports: [SectionLabel, Icon, Lightbox],
  template: `
    <section class="ig surface-cream section-pad" aria-labelledby="ig-heading">
      <div class="container">
        <div class="ig__head" data-reveal>
          <div class="ig__head-left">
            <app-section-label text="From Our Journal" />
            <h2 id="ig-heading" class="display-h2">
              Pizza Trevia,<br />
              <em class="editorial-italic accent-tomato">In Its Own Light.</em>
            </h2>
          </div>

          <div class="ig__head-right">
            <a
              [href]="site.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--outline-dark"
            >
              <app-icon name="instagram" [size]="16" />
              Follow on Instagram
              <app-icon name="arrow-up-right" [size]="14" />
            </a>
            <span class="placeholder-tag">
              {{ site.instagramConfirmed ? site.instagramHandle : 'Handle pending confirmation' }}
            </span>
          </div>
        </div>

        <div class="ig__grid">
          @for (tile of tiles; track tile.src; let i = $index) {
            <button
              type="button"
              class="ig__tile media-frame"
              [attr.aria-label]="'Preview ' + tile.caption"
              (click)="openPreview(tile)"
              data-clip-reveal
            >
              <img [src]="tile.src" [alt]="tile.alt" loading="lazy" width="800" height="960" />
              <span class="ig__overlay">
                <span class="ig__cap">{{ tile.caption }}</span>
                <span class="ig__tag">{{ tile.sourceLabel }}</span>
              </span>
            </button>
          }

          <div class="ig__quote-tile">
            <span class="ig__quote-star" aria-hidden="true">✦</span>
            <p class="ig__quote-text">Crafted in Sourdough.<br /><em>Made with Love.</em></p>
            <span class="ig__quote-sub">100% Pure Vegetarian</span>
          </div>
        </div>
      </div>

      <app-lightbox [image]="selected()" (closed)="selected.set(null)" />
    </section>
  `,
  styles: `
    .ig__head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 2rem;
      margin-bottom: clamp(2.25rem, 4vw, 3.25rem);
      flex-wrap: wrap;
    }
    .ig__head-left { display: flex; flex-direction: column; gap: 1rem; }
    .ig__head-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.7rem;
    }
    .ig__grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-auto-rows: minmax(250px, 21vw);
      gap: clamp(0.65rem, 1.3vw, 1rem);
    }
    .ig__tile {
      position: relative;
      text-align: left;
      display: block;
      width: 100%;
      height: 100%;
    }
    .ig__tile img { width: 100%; height: 100%; object-fit: cover; }
    .ig__overlay {
      position: absolute;
      inset: 0;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      gap: 0.25rem;
      background: linear-gradient(180deg, transparent 48%, rgba(23,23,21,0.78) 100%);
      opacity: 0;
      transition: opacity var(--transition-fast);
      color: var(--color-cream);
    }
    .ig__tile:hover .ig__overlay,
    .ig__tile:focus-visible .ig__overlay { opacity: 1; }
    .ig__cap { font-family: var(--font-display); font-style: italic; font-size: 1rem; }
    .ig__tag { font-size: 0.62rem; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.85; }
    .ig__quote-tile {
      background: var(--color-wheat);
      border: 1px solid var(--color-rule-light);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 1.5rem;
      gap: 0.75rem;
    }
    .ig__quote-star { color: var(--color-ochre); font-size: 1.25rem; }
    .ig__quote-text {
      font-family: var(--font-display);
      font-size: clamp(1.1rem, 1.5vw, 1.45rem);
      line-height: 1.28;
      color: var(--color-charcoal);
    }
    .ig__quote-sub {
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-sage-dark);
    }
    @media (max-width: 960px) {
      .ig__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 220px; }
      .ig__head-right { align-items: flex-start; }
    }
    @media (max-width: 520px) {
      .ig__grid { grid-template-columns: 1fr 1fr; grid-auto-rows: 170px; }
      .ig__quote-tile { grid-column: span 2; }
    }
  `,
})
export class InstagramGallery {
  private readonly data = inject(DataService);
  protected readonly site = this.data.site;
  protected readonly selected = signal<LightboxImage | null>(null);

  // Curated mix preserving authentic photos separately from editorial visuals (no fake IG posts or stats)
  protected readonly tiles: IgTile[] = [
    {
      src: '/assets/real/sourdough-shelf.jpg',
      alt: 'Woven baskets of packaged sourdough loaves at Pizza Trevia',
      caption: 'Sourdough shelf at Trevia',
      sourceLabel: 'Real restaurant photo',
    },
    {
      src: '/assets/editorial/pizza-olives.jpg',
      alt: 'Artisan olive and roasted garlic sourdough pizza (editorial visual)',
      caption: 'Olive & roasted garlic',
      sourceLabel: 'Editorial visual',
    },
    {
      src: '/assets/real/counter-sign-archive.jpg',
      alt: 'Original Pizza Trevia backlit counter signage',
      caption: 'Crafted in Sourdough',
      sourceLabel: 'Real restaurant photo',
    },
    {
      src: '/assets/editorial/craft-dough-hands.jpg',
      alt: 'Hands stretching flour-dusted sourdough dough (editorial visual)',
      caption: 'Prepared by hand',
      sourceLabel: 'Editorial visual',
    },
    {
      src: '/assets/editorial/pizza-pesto.jpg',
      alt: 'Basil pesto and cherry tomato sourdough pizza (editorial visual)',
      caption: 'Basil pesto & tomato',
      sourceLabel: 'Editorial visual',
    },
    {
      src: '/assets/real/botanical-sconce-panel.jpg',
      alt: 'Wood-framed botanical leaf panel and warm brass globe sconce',
      caption: 'Botanical warmth',
      sourceLabel: 'Real restaurant photo',
    },
    {
      src: '/assets/editorial/craft-peel-oven.jpg',
      alt: 'Unbaked vegetarian sourdough pizza on wooden peel near glowing oven (editorial visual)',
      caption: 'Before the flame',
      sourceLabel: 'Editorial visual',
    },
  ];

  protected openPreview(tile: IgTile): void {
    this.selected.set(tile);
  }
}
