import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { DataService } from '../../core/services/data.service';
import { SectionLabel } from '../../shared/components/section-label/section-label';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  selector: 'app-our-story',
  standalone: true,
  imports: [RouterLink, SectionLabel, Icon],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <app-section-label text="Our Story" tone="dark" />
        <h1 class="display-h1" style="margin-top: 1.15rem; color: var(--color-cream);">
          Crafted in Sourdough.<br />
          <em class="editorial-italic" style="color: #E7BA85;">Made with Love.</em>
        </h1>
        <p class="lead-copy text-cream-soft" style="margin-top: 1.25rem; max-width: 54ch;">
          A quiet devotion to honest baking, warm spaces, and 100% pure vegetarian hospitality.
        </p>
      </div>
    </section>

    <section class="story-intro surface-cream section-pad">
      <div class="container">
        <div class="story-split">
          <div class="story-split__copy">
            <app-section-label text="The Beginning" />
            <h2 class="display-h2">
              A Little More<br />
              <em class="editorial-italic accent-tomato">Than Pizza.</em>
            </h2>
            <p class="lead-copy">
              Pizza Trevia was imagined as a welcoming pause from hurried fast-food counters — a neighbourhood table where artisan sourdough bread and vegetarian pizzas share the spotlight.
            </p>
            <p class="text-muted">
              Update this narrative inside <code>src/app/pages/our-story/our-story.ts</code> with your founding story, baker names, and favourite milestones whenever ready. No fictional timelines or fermentation claims are stated here.
            </p>
          </div>
          <figure class="story-split__img media-frame">
            <img
              src="/assets/real/counter-sign-archive.jpg"
              alt="Pizza Trevia backlit counter sign reading Crafted in Sourdough, Pure Vegetarian"
              width="960"
              height="786"
              loading="lazy"
            />
            <figcaption class="story-cap">Authentic Pizza Trevia counter sign</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="surface-wheat section-pad">
      <div class="container">
        <div class="story-grid">
          <figure class="media-frame story-grid__tall">
            <img
              src="/assets/real/botanical-sconce-panel.jpg"
              alt="Wood-framed botanical leaf panel and warm brass globe sconce inside Pizza Trevia"
              width="800"
              height="960"
              loading="lazy"
            />
          </figure>
          <div class="story-grid__mid">
            <app-section-label text="What Guides Us" />
            <h2 class="display-h2">
              Simple Principles.<br />
              <em class="editorial-italic accent-sage">Warm Hospitality.</em>
            </h2>
            <div class="story-list hairline-top">
              <div class="story-list__item hairline-bottom">
                <h3>100% Pure Vegetarian</h3>
                <p class="text-muted">Every pizza, bread, and accompaniment comes from a completely vegetarian kitchen.</p>
              </div>
              <div class="story-list__item hairline-bottom">
                <h3>Sourdough at Heart</h3>
                <p class="text-muted">Our identity centres on artisan sourdough pizza crusts and house loaves displayed fresh in-store.</p>
              </div>
              <div class="story-list__item hairline-bottom">
                <h3>Built for Togetherness</h3>
                <p class="text-muted">Designed around conversation, shared boards, and evening calm.</p>
              </div>
            </div>
            <div style="display: flex; gap: 1rem; flex-wrap: wrap; padding-top: 0.5rem;">
              <a routerLink="/menu" class="btn btn--primary">Explore Menu <app-icon name="arrow-right" [size]="16" /></a>
              <a routerLink="/visit-us" class="btn btn--outline-dark">Visit Us</a>
            </div>
          </div>
          <figure class="media-frame story-grid__tall">
            <img
              src="/assets/real/sourdough-shelf.jpg"
              alt="Packaged sourdough loaves in woven baskets at Pizza Trevia"
              width="600"
              height="1081"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </section>
  `,
  styles: `
    .story-split {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: clamp(2.5rem, 6vw, 5rem);
      align-items: center;
    }
    .story-split__copy { display: flex; flex-direction: column; align-items: flex-start; gap: 1.25rem; }
    .story-split__copy code { font-size: 0.85em; background: rgba(35,35,33,0.06); padding: 0.1rem 0.35rem; }
    .story-split__img { margin: 0; aspect-ratio: 4 / 3; }
    .story-cap {
      position: absolute;
      left: 0;
      bottom: 0;
      padding: 0.55rem 0.9rem;
      background: var(--color-cream);
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    .story-grid {
      display: grid;
      grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.2fr) minmax(0, 0.72fr);
      gap: clamp(1.5rem, 3vw, 2.75rem);
      align-items: center;
    }
    .story-grid__tall { margin: 0; aspect-ratio: 3 / 4; }
    .story-grid__mid { display: flex; flex-direction: column; align-items: flex-start; gap: 1.25rem; }
    .story-list { width: 100%; margin-top: 0.5rem; }
    .story-list__item { padding-block: 1.15rem; display: flex; flex-direction: column; gap: 0.35rem; }
    .story-list__item h3 { font-size: 1.25rem; }
    .story-list__item p { font-size: 0.9rem; }
    @media (max-width: 960px) {
      .story-split, .story-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class OurStory implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly site = inject(DataService).site;

  ngOnInit(): void {
    this.seo.updatePage({
      title: 'Our Story',
      description: 'Discover the story and values behind Pizza Trevia — Crafted in Sourdough. Made with Love.',
      path: '/our-story',
    });
  }
}
