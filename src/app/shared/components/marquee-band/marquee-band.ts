import { Component } from '@angular/core';

/**
 * Dual counter-scrolling editorial marquee ribbon bridging the dark hero
 * into the warm cream introduction section. Pure CSS transform animation.
 */
@Component({
  selector: 'app-marquee-band',
  standalone: true,
  template: `
    <div class="mq" aria-hidden="true">
      <div class="mq__track mq__track--right">
        @for (copy of [0, 1]; track copy) {
          <div class="mq__group">
            @for (item of rowTop; track item.text) {
              <span class="mq__serif">{{ item.text }}</span>
              <span class="mq__sep">·</span>
              <span class="mq__label">{{ item.tag }}</span>
              <span class="mq__sep">·</span>
            }
          </div>
        }
      </div>
      <div class="mq__track mq__track--left">
        @for (copy of [0, 1]; track copy) {
          <div class="mq__group">
            @for (item of rowBottom; track item.text) {
              <span class="mq__label">{{ item.tag }}</span>
              <span class="mq__sep">·</span>
              <span class="mq__serif">{{ item.text }}</span>
              <span class="mq__sep">·</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .mq {
      position: relative;
      overflow: hidden;
      padding-block: clamp(1.4rem, 2.6vw, 2.25rem);
      border-bottom: 1px solid var(--color-rule-light);
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
    }
    .mq__track {
      display: flex;
      width: max-content;
      will-change: transform;
    }
    .mq__group {
      display: flex;
      align-items: center;
      gap: clamp(1.1rem, 2vw, 1.85rem);
      padding-right: clamp(1.1rem, 2vw, 1.85rem);
    }
    .mq__track--left { animation: mq-left 42s linear infinite; }
    .mq__track--right { animation: mq-right 46s linear infinite; }
    .mq:hover .mq__track { animation-play-state: paused; }
    .mq__serif {
      font-family: var(--font-display);
      font-style: italic;
      font-weight: 300;
      font-size: clamp(1.25rem, 2vw, 1.75rem);
      color: var(--color-charcoal);
      white-space: nowrap;
      line-height: 1;
    }
    .mq__label {
      font-family: var(--font-sans);
      font-size: 0.65rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-tomato);
      white-space: nowrap;
    }
    .mq__sep {
      color: var(--color-ochre);
      font-size: 0.9rem;
    }
    @keyframes mq-left {
      from { transform: translate3d(0, 0, 0); }
      to { transform: translate3d(-50%, 0, 0); }
    }
    @keyframes mq-right {
      from { transform: translate3d(-50%, 0, 0); }
      to { transform: translate3d(0, 0, 0); }
    }
  `,
})
export class MarqueeBand {
  protected readonly rowTop = [
    { text: 'Crafted in Sourdough', tag: '100% Pure Vegetarian' },
    { text: 'Made with Love', tag: 'Artisan Dough' },
    { text: 'Pizza Trevia', tag: 'Good Food' },
    { text: 'Beautiful Moments', tag: 'Enjoyed Together' },
  ];

  protected readonly rowBottom = [
    { tag: 'Fresh Basil', text: 'Warm evenings' },
    { tag: 'Brick Oven Crust', text: 'Slowly crafted' },
    { tag: 'Pure Vegetarian', text: 'Shared tables' },
    { tag: 'Artisan Bread', text: 'Made to belong' },
  ];
}
