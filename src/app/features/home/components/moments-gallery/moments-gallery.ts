import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';

/**
 * Full-bleed dark editorial interlude breaking up the warm cream/wheat core
 * with dramatic restaurant contrast and shared-table storytelling.
 */
@Component({
  selector: 'app-moments-gallery',
  standalone: true,
  imports: [RouterLink, SectionLabel, Icon],
  template: `
    <section class="moments" aria-labelledby="moments-heading">
      <img
        class="moments__bg"
        src="/assets/editorial/hero-sourdough-pizza.jpg"
        alt="Freshly baked pure vegetarian sourdough pizza resting on a worn dark wooden peel (editorial mood visual)"
        width="1600"
        height="900"
        decoding="async"
        data-parallax="14"
      />
      <div class="moments__scrim"></div>

      <div class="container moments__inner">
        <div class="moments__copy" data-reveal>
          <app-section-label text="Moments at Trevia" tone="dark" />
          <h2 id="moments-heading" class="display-h1 moments__title">
            Good Food Is<br />
            Even Better<br />
            <em class="editorial-italic moments__italic">When Shared.</em>
          </h2>
          <p class="lead-copy text-cream-soft moments__lead">
            Warm crust torn by hand, quiet laughter around the table, and simple vegetarian plates meant to bring everyone closer.
          </p>
          <div class="moments__actions">
            <a routerLink="/menu" class="btn btn--ivory">
              Explore Our Menu
              <app-icon name="arrow-right" [size]="16" />
            </a>
            <a routerLink="/gallery" class="btn btn--outline-light">
              View Visual Archive
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .moments {
      position: relative;
      min-height: clamp(460px, 68vh, 680px);
      display: flex;
      align-items: center;
      overflow: hidden;
      background-color: var(--color-charcoal-deep);
      color: var(--color-cream);
    }
    .moments__bg {
      position: absolute;
      inset: -8% 0;
      z-index: 0;
      width: 100%;
      height: 116%;
      object-fit: cover;
      object-position: 68% center;
    }
    .moments__scrim {
      position: absolute;
      inset: 0;
      z-index: 1;
      background:
        linear-gradient(96deg, rgba(23,23,21,0.92) 0%, rgba(23,23,21,0.72) 48%, rgba(23,23,21,0.28) 100%),
        linear-gradient(180deg, rgba(23,23,21,0.28) 0%, rgba(23,23,21,0.45) 100%);
    }
    .moments__inner {
      position: relative;
      z-index: 2;
      padding-block: clamp(4.5rem, 8vw, 7rem);
    }
    .moments__copy {
      max-width: 650px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.4rem;
    }
    .moments__title { color: var(--color-cream); }
    .moments__italic { color: #E7BA85; }
    .moments__lead { max-width: 46ch; }
    .moments__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
      padding-top: 0.4rem;
    }
    @media (max-width: 640px) {
      .moments__actions { width: 100%; flex-direction: column; }
      .moments__actions .btn { width: 100%; }
    }
  `,
})
export class MomentsGallery {}
