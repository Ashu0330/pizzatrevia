import {
  Component,
  ElementRef,
  afterNextRender,
  DestroyRef,
  inject,
  viewChild,
} from '@angular/core';
import { DataService } from '../../../../core/services/data.service';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';

/**
 * Displays ONLY real, verified customer reviews from `DataService.reviews`.
 * When empty, renders a refined, honest editorial invite rather than fake names,
 * fabricated star ratings, or invented quotes.
 */
@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [SectionLabel, Icon],
  template: `
    <section class="rev surface-wheat section-pad hairline-top" aria-labelledby="rev-heading">
      <div class="container">
        <div class="rev__head" data-reveal>
          <app-section-label text="Customer Experiences" />
          <h2 id="rev-heading" class="display-h2">
            Voices From<br />
            <em class="editorial-italic accent-sage">Our Tables.</em>
          </h2>
        </div>

        @if (reviews.length > 0) {
          <div class="swiper rev__swiper" #revSwiper>
            <div class="swiper-wrapper">
              @for (review of reviews; track review.id) {
                <div class="swiper-slide">
                  <figure class="rev__card">
                    <blockquote class="rev__quote">&ldquo;{{ review.quote }}&rdquo;</blockquote>
                    <figcaption class="rev__meta">
                      <span class="rev__author">{{ review.author }}</span>
                      <span class="rev__source">{{ review.source }} · {{ review.dateLabel }}</span>
                    </figcaption>
                  </figure>
                </div>
              }
            </div>
          </div>
          @if (reviews.length > 1) {
            <div class="rev__nav">
              <button type="button" class="rev__btn" #revPrev aria-label="Previous review">
                <app-icon name="chevron-left" [size]="18" />
              </button>
              <button type="button" class="rev__btn" #revNext aria-label="Next review">
                <app-icon name="chevron-right" [size]="18" />
              </button>
            </div>
          }
        } @else {
          <div class="rev__empty hairline-top hairline-bottom" data-reveal>
            <div class="rev__empty-copy">
              <p class="rev__empty-title">Real guest stories belong here.</p>
              <p class="text-muted rev__empty-desc">
                We only publish authentic words from Pizza Trevia guests — no placeholder names or fabricated ratings. Add verified reviews inside <code>src/app/core/services/data.service.ts</code> to activate the testimonial slider.
              </p>
            </div>
            <div class="rev__empty-actions">
              @if (site.googleReviewUrl) {
                <a
                  [href]="site.googleReviewUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--outline-dark"
                >
                  Share Your Experience <app-icon name="arrow-up-right" [size]="15" />
                </a>
              } @else {
                <span class="placeholder-tag">Google Review link pending confirmation</span>
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .rev__head {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1rem;
      margin-bottom: clamp(2.25rem, 4vw, 3.5rem);
    }
    .rev__card {
      margin: 0 auto;
      max-width: 720px;
      text-align: center;
      padding: clamp(2rem, 4vw, 3rem);
      background: var(--color-cream);
      border: 1px solid var(--color-rule-light);
      border-radius: var(--radius-card);
    }
    .rev__quote {
      margin: 0 0 1.5rem;
      font-family: var(--font-display);
      font-size: clamp(1.25rem, 1rem + 1vw, 1.75rem);
      font-style: italic;
      line-height: 1.45;
      color: var(--color-charcoal);
    }
    .rev__meta { display: flex; flex-direction: column; gap: 0.2rem; }
    .rev__author { font-weight: 600; font-size: 0.92rem; }
    .rev__source {
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-muted);
    }
    .rev__nav {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }
    .rev__btn {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid rgba(35, 35, 33, 0.25);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .rev__empty {
      padding: clamp(2rem, 4vw, 3rem) 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }
    .rev__empty-copy { max-width: 600px; display: flex; flex-direction: column; gap: 0.65rem; }
    .rev__empty-title {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(1.35rem, 1.15rem + 0.7vw, 1.75rem);
      color: var(--color-charcoal);
    }
    .rev__empty-desc { font-size: 0.94rem; }
    .rev__empty-desc code {
      font-size: 0.82em;
      background: rgba(35, 35, 33, 0.06);
      padding: 0.1rem 0.4rem;
    }
  `,
})
export class Testimonials {
  private readonly data = inject(DataService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly revSwiper = viewChild<ElementRef<HTMLElement>>('revSwiper');
  private readonly revPrev = viewChild<ElementRef<HTMLElement>>('revPrev');
  private readonly revNext = viewChild<ElementRef<HTMLElement>>('revNext');

  protected readonly site = this.data.site;
  protected readonly reviews = this.data.reviews;

  constructor() {
    afterNextRender(() => {
      if (this.reviews.length < 2 || !this.revSwiper()) return;
      let instance: { destroy: (d?: boolean, c?: boolean) => void } | undefined;
      Promise.all([import('swiper'), import('swiper/modules')]).then(
        ([{ default: Swiper }, { Navigation, A11y }]) => {
          instance = new Swiper(this.revSwiper()!.nativeElement, {
            modules: [Navigation, A11y],
            slidesPerView: 1,
            spaceBetween: 24,
            navigation: {
              prevEl: this.revPrev()?.nativeElement,
              nextEl: this.revNext()?.nativeElement,
            },
          });
        },
      );
      this.destroyRef.onDestroy(() => instance?.destroy(true, true));
    });
  }
}
