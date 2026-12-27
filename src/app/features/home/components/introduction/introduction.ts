import { Component } from '@angular/core';
import { MarqueeBand } from '../../../../shared/components/marquee-band/marquee-band';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';

@Component({
  selector: 'app-introduction',
  standalone: true,
  imports: [MarqueeBand, SectionLabel],
  template: `
    <section id="intro" class="intro surface-cream">
      <app-marquee-band />

      <div class="container section-pad">
        <div class="intro__top">
          <app-section-label text="Our Philosophy" />

          <h2 class="display-xl intro__title" data-reveal>
            Not Just a Place to Eat.<br />
            <em class="editorial-italic accent-tomato">A Place to Belong.</em>
          </h2>

          <p class="lead-copy text-muted intro__lead" data-reveal>
            Pizza Trevia brings together the warmth of artisan sourdough baking,
            pure vegetarian hospitality, and unhurried evenings meant to be shared.
            Every visit is designed to feel calm, welcoming, and quietly memorable.
          </p>
        </div>

        <div class="intro__pillars hairline-top hairline-bottom">
          <div class="intro__pillar" data-reveal>
            <span class="intro__num">01</span>
            <h3 class="intro__pillar-title">Artisan Sourdough</h3>
            <p class="text-muted intro__pillar-copy">
              Crafted with care around a blistered, airy crust that celebrates simple baking traditions.
            </p>
          </div>
          <div class="intro__pillar" data-reveal>
            <span class="intro__num">02</span>
            <h3 class="intro__pillar-title">100% Pure Vegetarian</h3>
            <p class="text-muted intro__pillar-copy">
              A completely vegetarian kitchen focused on vibrant vegetables, fresh herbs, and comforting flavours.
            </p>
          </div>
          <div class="intro__pillar" data-reveal>
            <span class="intro__num">03</span>
            <h3 class="intro__pillar-title">Made to Be Shared</h3>
            <p class="text-muted intro__pillar-copy">
              Warm tables, unhurried conversations, and food meant to be enjoyed together slice by slice.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .intro__top {
      max-width: 980px;
      margin-inline: auto;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: clamp(1.35rem, 2.5vw, 2rem);
      padding-bottom: clamp(3rem, 6vw, 5rem);
    }
    .intro__title { text-wrap: balance; }
    .intro__lead { max-width: 60ch; }
    .intro__pillars {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .intro__pillar {
      padding: clamp(2rem, 3.5vw, 3rem) clamp(1.25rem, 2.5vw, 2.5rem);
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }
    .intro__pillar + .intro__pillar {
      border-left: 1px solid var(--color-rule-light);
    }
    .intro__num {
      font-family: var(--font-sans);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      color: var(--color-ochre);
    }
    .intro__pillar-title {
      font-size: clamp(1.35rem, 1.15rem + 0.6vw, 1.65rem);
      font-weight: 400;
    }
    .intro__pillar-copy { font-size: 0.94rem; line-height: 1.65; }
    @media (max-width: 820px) {
      .intro__pillars { grid-template-columns: 1fr; }
      .intro__pillar + .intro__pillar {
        border-left: 0;
        border-top: 1px solid var(--color-rule-light);
      }
      .intro__pillar { padding-inline: 0.25rem; }
    }
  `,
})
export class Introduction {}
