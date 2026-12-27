import {
  Component,
  ElementRef,
  afterNextRender,
  DestroyRef,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../../core/services/data.service';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-signature-menu',
  standalone: true,
  imports: [RouterLink, SectionLabel, Icon],
  template: `
    <section class="sig surface-cream section-pad" aria-labelledby="sig-heading">
      <div class="container">
        <div class="sig__head" data-reveal>
          <div class="sig__head-left">
            <app-section-label text="Signature Pizzas" />
            <h2 id="sig-heading" class="display-h2">
              Baked Slowly.<br />
              <em class="editorial-italic accent-tomato">Enjoyed Together.</em>
            </h2>
          </div>
          <div class="sig__head-right">
            <p class="text-muted sig__intro">
              Sample menu showcase below — replace names, pricing, and descriptions with your final menu whenever ready.
            </p>
            <div class="sig__controls">
              <button type="button" class="sig__arrow" #prevBtn aria-label="Previous pizza">
                <app-icon name="chevron-left" [size]="18" />
              </button>
              <button type="button" class="sig__arrow" #nextBtn aria-label="Next pizza">
                <app-icon name="chevron-right" [size]="18" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="sig__track-wrap">
        <div class="swiper sig__swiper" #swiperEl>
          <div class="swiper-wrapper">
            @for (item of pizzas; track item.id) {
              <div class="swiper-slide sig__slide">
                <article class="pizza-card">
                  <div class="pizza-card__media media-frame">
                    <img
                      [src]="item.image"
                      [alt]="item.imageAlt"
                      width="720"
                      height="900"
                      loading="lazy"
                    />
                    <div class="pizza-card__badges">
                      <span class="badge-veg pizza-card__veg">
                        <span class="veg-dot" aria-hidden="true"></span> Pure Veg
                      </span>
                      @if (item.isBestseller) {
                        <span class="badge-pill-dark">Signature</span>
                      }
                    </div>
                  </div>
                  <div class="pizza-card__body">
                    <div class="pizza-card__row">
                      <h3 class="pizza-card__title">{{ item.name }}</h3>
                      <span class="pizza-card__price">{{ item.priceLabel }}</span>
                    </div>
                    <p class="text-muted pizza-card__desc">{{ item.description }}</p>
                    <div class="pizza-card__foot">
                      <span class="placeholder-tag">Placeholder item &amp; price</span>
                      <a routerLink="/menu" class="inline-link">
                        View Menu <app-icon name="arrow-right" [size]="13" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="container sig__cta-wrap">
        <a routerLink="/menu" class="btn btn--charcoal">
          Explore Full Menu
          <app-icon name="arrow-right" [size]="16" />
        </a>
      </div>
    </section>
  `,
  styles: `
    .sig { overflow: hidden; }
    .sig__head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 2rem;
      margin-bottom: clamp(2rem, 4vw, 3.25rem);
      flex-wrap: wrap;
    }
    .sig__head-left { display: flex; flex-direction: column; gap: 1rem; }
    .sig__head-right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1.15rem;
      max-width: 380px;
      text-align: right;
    }
    .sig__intro { font-size: 0.9rem; }
    .sig__controls { display: flex; gap: 0.65rem; }
    .sig__arrow {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid rgba(35, 35, 33, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-charcoal);
      transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
    }
    .sig__arrow:hover {
      background: var(--color-charcoal);
      border-color: var(--color-charcoal);
      color: var(--color-cream);
    }
    .sig__track-wrap {
      padding-left: max(var(--gutter), calc((100vw - var(--container-max)) / 2 + var(--gutter)));
      padding-right: var(--gutter);
    }
    .sig__swiper { overflow: visible; }
    .sig__slide { height: auto; display: flex; }
    .pizza-card {
      width: 100%;
      display: flex;
      flex-direction: column;
      background: var(--color-surface-card);
      border: 1px solid var(--color-rule-light);
      border-radius: var(--radius-card);
      overflow: hidden;
      transition: transform var(--transition-med), box-shadow var(--transition-med);
    }
    .pizza-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 18px 40px rgba(35, 35, 33, 0.08);
    }
    .pizza-card__media { aspect-ratio: 4 / 5; }
    .pizza-card__badges {
      position: absolute;
      top: 0.85rem;
      left: 0.85rem;
      right: 0.85rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }
    .pizza-card__veg { background: rgba(250, 246, 240, 0.92); backdrop-filter: blur(6px); }
    .pizza-card__body {
      padding: 1.35rem 1.35rem 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      flex: 1;
    }
    .pizza-card__row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 1rem;
    }
    .pizza-card__title { font-size: 1.35rem; font-weight: 400; }
    .pizza-card__price {
      font-family: var(--font-sans);
      font-size: 0.92rem;
      font-weight: 600;
      color: var(--color-tomato);
      white-space: nowrap;
    }
    .pizza-card__desc { font-size: 0.88rem; line-height: 1.58; flex: 1; }
    .pizza-card__foot {
      padding-top: 0.85rem;
      border-top: 1px solid var(--color-rule-light);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .sig__cta-wrap {
      margin-top: clamp(2.25rem, 4vw, 3.25rem);
      display: flex;
      justify-content: center;
    }
    @media (max-width: 767px) {
      .sig__head-right { align-items: flex-start; text-align: left; }
    }
  `,
})
export class SignatureMenu {
  private readonly data = inject(DataService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly swiperEl = viewChild.required<ElementRef<HTMLElement>>('swiperEl');
  private readonly prevBtn = viewChild.required<ElementRef<HTMLElement>>('prevBtn');
  private readonly nextBtn = viewChild.required<ElementRef<HTMLElement>>('nextBtn');

  protected readonly pizzas = this.data.getSignaturePizzas();

  constructor() {
    afterNextRender(() => {
      let instance: { destroy: (d?: boolean, c?: boolean) => void } | undefined;
      Promise.all([import('swiper'), import('swiper/modules')]).then(
        ([{ default: Swiper }, { Navigation, A11y, Keyboard }]) => {
          instance = new Swiper(this.swiperEl().nativeElement, {
            modules: [Navigation, A11y, Keyboard],
            slidesPerView: 1.15,
            spaceBetween: 18,
            keyboard: { enabled: true },
            navigation: {
              prevEl: this.prevBtn().nativeElement,
              nextEl: this.nextBtn().nativeElement,
            },
            breakpoints: {
              600: { slidesPerView: 1.85, spaceBetween: 22 },
              900: { slidesPerView: 2.55, spaceBetween: 24 },
              1240: { slidesPerView: 3.35, spaceBetween: 26 },
            },
          });
        },
      );
      this.destroyRef.onDestroy(() => instance?.destroy(true, true));
    });
  }
}
