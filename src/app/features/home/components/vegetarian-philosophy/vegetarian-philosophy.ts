import { Component } from '@angular/core';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';

@Component({
  selector: 'app-vegetarian-philosophy',
  standalone: true,
  imports: [SectionLabel],
  template: `
    <section class="veg surface-wheat section-pad" aria-labelledby="veg-heading">
      <div class="container">
        <div class="veg__top" data-reveal>
          <app-section-label text="100% Pure Vegetarian" />
          <h2 id="veg-heading" class="display-h2 veg__title">
            Fresh Ingredients.<br />
            <em class="editorial-italic accent-sage">Thoughtfully Brought Together.</em>
          </h2>
          <p class="lead-copy text-muted veg__lead">
            From fragrant sweet basil and ripe tomatoes to creamy cheese, olives, and golden olive oil — our vegetarian kitchen focuses on balanced flavours that let every simple ingredient speak clearly.
          </p>
        </div>

        <div class="veg__grid">
          <figure class="veg__hero-figure" data-clip-reveal>
            <div class="veg__hero-frame media-frame">
              <img
                src="/assets/editorial/ingredients-basil-tomato.jpg"
                alt="Fresh sweet basil, ripe red tomatoes, garlic bulb, and golden olive oil arranged on oatmeal linen (editorial visual)"
                width="1200"
                height="900"
                loading="lazy"
              />
              <span class="veg__cap">Basil, ripe tomatoes &amp; olive oil</span>
            </div>
          </figure>

          <div class="veg__side">
            <figure class="veg__small-figure" data-clip-reveal>
              <div class="veg__small-frame media-frame">
                <img
                  src="/assets/editorial/ingredients-cheese-olives.jpg"
                  alt="Fresh mozzarella, dark olives, cherry tomatoes, and oregano on olivewood board (editorial visual)"
                  width="900"
                  height="900"
                  loading="lazy"
                />
              </div>
            </figure>

            <blockquote class="veg__quote hairline-top" data-reveal>
              <p class="veg__quote-text">
                “When every ingredient earns its place on the dough, simplicity becomes the greatest luxury.”
              </p>
              <footer class="veg__quote-foot">
                <span class="badge-veg">
                  <span class="veg-dot" aria-hidden="true"></span> Pure Vegetarian Kitchen
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .veg__top {
      max-width: 760px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.15rem;
      margin-bottom: clamp(2.5rem, 5vw, 3.75rem);
    }
    .veg__lead { max-width: 58ch; }
    .veg__grid {
      display: grid;
      grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.68fr);
      gap: clamp(1.5rem, 3vw, 2.75rem);
      align-items: start;
    }
    .veg__hero-figure,
    .veg__small-figure {
      margin: 0;
      min-width: 0;
    }
    .veg__hero-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
    }
    .veg__hero-frame img,
    .veg__small-frame img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .veg__cap {
      position: absolute;
      left: 0;
      bottom: 0;
      padding: 0.65rem 1.05rem;
      background: var(--color-cream);
      color: var(--color-charcoal);
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      font-weight: 600;
      z-index: 2;
    }
    .veg__side {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: clamp(1.4rem, 2.5vw, 2rem);
    }
    .veg__small-frame {
      position: relative;
      width: 100%;
      aspect-ratio: 1 / 1;
      overflow: hidden;
    }
    .veg__quote {
      margin: 0;
      padding-top: 1.25rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1.1rem;
    }
    .veg__quote-text {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(1.15rem, 1rem + 0.55vw, 1.42rem);
      line-height: 1.45;
      color: var(--color-charcoal);
    }
    @media (max-width: 900px) {
      .veg__grid { grid-template-columns: minmax(0, 1fr); }
      .veg__small-frame { aspect-ratio: 4 / 3; }
    }
  `,
})
export class VegetarianPhilosophy {}
