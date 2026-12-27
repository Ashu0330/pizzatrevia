import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DataService } from '../../core/services/data.service';
import { SeoService } from '../../core/services/seo.service';
import { MenuCategory } from '../../core/models/content.models';
import { SectionLabel } from '../../shared/components/section-label/section-label';
import { Icon } from '../../shared/components/icon/icon';

interface FilterTab {
  key: 'all' | MenuCategory;
  label: string;
}

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [SectionLabel, Icon],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <app-section-label text="100% Pure Vegetarian • Artisan Sourdough" tone="dark" />
        <h1 class="display-h1" style="margin-top: 1.15rem; color: var(--color-cream);">
          Our <em class="editorial-italic" style="color: #E7BA85;">Menu</em>
        </h1>
        <p class="lead-copy text-cream-soft" style="margin-top: 1.25rem; max-width: 52ch;">
          Crafted in sourdough and prepared purely vegetarian. The items and prices below are structured placeholders ready to be swapped with your final Pizza Trevia menu.
        </p>
      </div>
    </section>

    <section class="menu-sec surface-cream section-pad">
      <div class="container">
        <div class="menu-bar hairline-bottom">
          <div class="menu-tabs" role="tablist" aria-label="Menu categories">
            @for (tab of tabs; track tab.key) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeCategory() === tab.key"
                class="menu-tab"
                [class.is-active]="activeCategory() === tab.key"
                (click)="activeCategory.set(tab.key)"
              >
                {{ tab.label }}
              </button>
            }
          </div>
          <span class="badge-veg">
            <span class="veg-dot" aria-hidden="true"></span> All Items Pure Vegetarian
          </span>
        </div>

        <div class="menu-grid">
          @for (item of filteredItems(); track item.id) {
            <article class="menu-card">
              <div class="menu-card__media media-frame">
                <img [src]="item.image" [alt]="item.imageAlt" width="720" height="900" loading="lazy" />
                @if (item.isBestseller) {
                  <span class="badge-pill-dark menu-card__badge">Signature</span>
                }
              </div>
              <div class="menu-card__body">
                <div class="menu-card__top">
                  <h2 class="menu-card__name">{{ item.name }}</h2>
                  <span class="menu-card__price">{{ item.priceLabel }}</span>
                </div>
                <p class="text-muted menu-card__desc">{{ item.description }}</p>
                <div class="menu-card__foot">
                  <span class="placeholder-tag">
                    {{ item.imageSource === 'real' ? 'Real photo · Price placeholder' : 'Editorial sample · Placeholder' }}
                  </span>
                  <button type="button" class="inline-link" (click)="orderItem(item.name)">
                    Enquire <app-icon name="message-circle" [size]="14" />
                  </button>
                </div>
              </div>
            </article>
          }
        </div>

        @if (orderFeedback()) {
          <div class="menu-notice" role="status">
            <app-icon name="info" [size]="18" />
            <span>{{ orderFeedback() }}</span>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .menu-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.25rem;
      padding-bottom: 1.35rem;
      margin-bottom: clamp(2rem, 4vw, 3rem);
    }
    .menu-tabs { display: flex; flex-wrap: wrap; gap: 0.55rem; }
    .menu-tab {
      padding: 0.65rem 1.25rem;
      border: 1px solid rgba(35, 35, 33, 0.22);
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--color-charcoal);
      transition: all var(--transition-fast);
    }
    .menu-tab.is-active,
    .menu-tab:hover {
      background: var(--color-charcoal);
      border-color: var(--color-charcoal);
      color: var(--color-cream);
    }
    .menu-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(1.25rem, 2.5vw, 2rem);
    }
    .menu-card {
      display: flex;
      flex-direction: column;
      background: var(--color-surface-card);
      border: 1px solid var(--color-rule-light);
      border-radius: var(--radius-card);
      overflow: hidden;
    }
    .menu-card__media { aspect-ratio: 4 / 5; }
    .menu-card__badge { position: absolute; top: 0.85rem; right: 0.85rem; }
    .menu-card__body { padding: 1.35rem; display: flex; flex-direction: column; gap: 0.75rem; flex: 1; }
    .menu-card__top { display: flex; justify-content: space-between; align-items: baseline; gap: 0.85rem; }
    .menu-card__name { font-size: 1.3rem; font-weight: 400; }
    .menu-card__price { font-weight: 600; color: var(--color-tomato); white-space: nowrap; }
    .menu-card__desc { font-size: 0.9rem; line-height: 1.6; flex: 1; }
    .menu-card__foot {
      padding-top: 0.85rem;
      border-top: 1px solid var(--color-rule-light);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .menu-notice {
      margin-top: 2rem;
      padding: 1rem 1.25rem;
      background: var(--color-wheat);
      border-left: 3px solid var(--color-ochre);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.88rem;
    }
    @media (max-width: 1000px) { .menu-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 600px) { .menu-grid { grid-template-columns: 1fr; } }
  `,
})
export class MenuPage implements OnInit {
  private readonly data = inject(DataService);
  private readonly seo = inject(SeoService);

  protected readonly tabs: FilterTab[] = [
    { key: 'all', label: 'All' },
    { key: 'signature', label: 'Signature Pizzas' },
    { key: 'classics', label: 'Classics' },
    { key: 'breads', label: 'Sourdough Breads' },
    { key: 'sides', label: 'Sides & Dips' },
  ];

  protected readonly activeCategory = signal<'all' | MenuCategory>('all');
  protected readonly orderFeedback = signal('');

  protected readonly filteredItems = computed(() => {
    const cat = this.activeCategory();
    return cat === 'all'
      ? this.data.menuItems
      : this.data.menuItems.filter((item) => item.category === cat);
  });

  ngOnInit(): void {
    this.seo.updatePage({
      title: 'Menu',
      description: 'Explore Pizza Trevia’s 100% pure vegetarian artisan sourdough pizzas, breads, and sides.',
      path: '/menu',
    });
  }

  protected orderItem(name: string): void {
    const url = this.data.buildWhatsAppUrl(`Hello Pizza Trevia! I would like to enquire about: ${name}.`);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      this.orderFeedback.set(
        `WhatsApp ordering link for "${name}" will activate once your verified number is added in src/app/core/config/site.config.ts.`,
      );
    }
  }
}
