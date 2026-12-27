import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-restaurant-experience',
  standalone: true,
  imports: [RouterLink, SectionLabel, Icon],
  template: `
    <section class="exp surface-wheat section-pad" aria-labelledby="exp-heading">
      <div class="container">
        <div class="exp__grid">
          <div class="exp__visuals">
            <figure class="exp__figure exp__figure--primary" data-clip-reveal>
              <div class="exp__frame exp__frame--primary media-frame">
                <img
                  src="/assets/editorial/moment-table-sharing.jpg"
                  alt="Warm candlelit wooden table with hands sharing pure vegetarian artisan sourdough pizza (editorial mood visual)"
                  width="1408"
                  height="768"
                  loading="lazy"
                  data-parallax="16"
                />
                <span class="exp__caption">Unhurried evenings</span>
              </div>
            </figure>

            <figure class="exp__figure exp__figure--secondary" data-clip-reveal>
              <div class="exp__frame exp__frame--secondary media-frame">
                <img
                  src="/assets/editorial/bread-focaccia.jpg"
                  alt="Freshly baked rosemary and olive oil sourdough focaccia on stoneware slab (editorial mood visual)"
                  width="1024"
                  height="1024"
                  loading="lazy"
                  data-parallax="-12"
                />
              </div>
            </figure>
          </div>

          <div class="exp__copy" data-reveal>
            <app-section-label text="The Atmosphere" />
            <h2 id="exp-heading" class="display-h2 exp__title">
              A Space Made for<br />
              <em class="editorial-italic accent-sage">Slowing Down.</em>
            </h2>
            <p class="lead-copy exp__lead">
              Warm lighting, wooden tables, and the scent of fresh sourdough set an intimate backdrop for evenings meant to linger.
            </p>
            <p class="text-muted exp__body">
              Whether you stop by for warm bread or gather around a table of pizzas with family and friends, Pizza Trevia is shaped around honest comfort rather than rush.
            </p>
            <div class="exp__links">
              <a routerLink="/our-story" class="btn btn--outline-dark">
                Read Our Story
                <app-icon name="arrow-right" [size]="16" />
              </a>
              <a routerLink="/gallery" class="inline-link">
                View real restaurant photos <app-icon name="arrow-up-right" [size]="14" />
              </a>
            </div>
            <p class="exp__authenticity">
              Editorial atmosphere visuals shown here — authentic venue photographs are preserved in our Gallery.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .exp__grid {
      display: grid;
      grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
      gap: clamp(2.5rem, 6vw, 5rem);
      align-items: center;
    }
    .exp__visuals {
      min-width: 0;
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
      align-items: end;
      gap: clamp(1rem, 2vw, 1.5rem);
    }
    .exp__figure {
      margin: 0;
      min-width: 0;
    }
    .exp__figure--secondary {
      margin-bottom: clamp(0rem, 2.5vw, 2rem);
    }
    .exp__frame {
      position: relative;
      width: 100%;
      overflow: hidden;
    }
    .exp__frame--primary { aspect-ratio: 4 / 5; }
    .exp__frame--secondary { aspect-ratio: 1 / 1; }
    .exp__frame img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .exp__caption {
      position: absolute;
      left: 0;
      bottom: 0;
      z-index: 2;
      background: var(--color-cream);
      color: var(--color-charcoal);
      padding: 0.6rem 1.05rem;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 0.92rem;
    }
    .exp__copy {
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.25rem;
    }
    .exp__title { text-wrap: balance; }
    .exp__lead { color: var(--color-charcoal); }
    .exp__body { max-width: 44ch; }
    .exp__links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.35rem;
      padding-top: 0.5rem;
    }
    .exp__authenticity {
      font-size: 0.72rem;
      letter-spacing: 0.04em;
      color: var(--color-muted);
      padding-top: 0.75rem;
      border-top: 1px solid var(--color-rule-light);
      width: 100%;
      max-width: 44ch;
    }
    @media (max-width: 960px) {
      .exp__grid { grid-template-columns: minmax(0, 1fr); }
      .exp__figure--secondary { margin-bottom: 0; }
    }
    @media (max-width: 560px) {
      .exp__visuals { grid-template-columns: minmax(0, 1fr); }
      .exp__frame--primary { aspect-ratio: 4 / 3; }
      .exp__frame--secondary { aspect-ratio: 4 / 3; }
    }
  `,
})
export class RestaurantExperience {}
