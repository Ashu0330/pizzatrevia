import {
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface AmbientPetal {
  left: string;
  delay: string;
  duration: string;
  size: number;
  rotate: number;
  drift: number;
  color: string;
  kind: 'basil' | 'crumb';
}

const SESSION_KEY = 'pt-intro-played';

/**
 * Original Pizza Trevia entrance screen inspired by boutique editorial hospitality craft:
 * - Warm Sourdough Cream parchment canvas with subtle radial depth
 * - Botanical basil wreath stems trace in via SVG stroke-dashoffset
 * - Artisan sourdough pizza slice descends cleanly into place
 * - Fraunces wordmark, ochre rules, diamond star, and bottom basil pair bloom in
 * - 12 drifting sage basil petals & warm crust/ochre flecks traverse the full viewport
 * - Soft opacity fade + 1.045× scale bloom exit (~2.5s, skips immediately on ANY input)
 * - Plays once per tab session; respects prefers-reduced-motion; SSR-safe.
 */
@Component({
  selector: 'app-intro-loader',
  standalone: true,
  template: `
    @if (mounted()) {
      <div
        class="pt-intro"
        [class.is-playing]="playing()"
        [class.is-done]="done()"
        [class.is-instant]="instant()"
        role="status"
        aria-live="polite"
        [attr.aria-hidden]="done()"
        aria-label="Loading Pizza Trevia"
      >
        <!-- Full-viewport drifting basil petals & warm flour/ochre crumbs -->
        <div class="pt-intro__ambient" aria-hidden="true">
          @for (p of petals; track $index) {
            <span
              class="pt-petal"
              [class.pt-petal--crumb]="p.kind === 'crumb'"
              [style.left]="p.left"
              [style.animation-delay]="p.delay"
              [style.animation-duration]="p.duration"
              [style.--drift]="p.drift + 'px'"
              [style.--rot]="p.rotate + 'deg'"
            >
              @if (p.kind === 'basil') {
                <svg [attr.width]="p.size" [attr.height]="p.size * 0.78" viewBox="0 0 24 18" fill="none">
                  <path
                    d="M2 15 C4 5, 13 1, 22 2 C20 11, 12 16, 2 15 Z"
                    [attr.fill]="p.color"
                  />
                  <path
                    d="M3 14 C8 10, 14 6, 20 3"
                    stroke="rgba(250,246,240,0.45)"
                    stroke-width="1"
                    stroke-linecap="round"
                  />
                </svg>
              } @else {
                <span
                  class="pt-crumb"
                  [style.width.px]="p.size"
                  [style.height.px]="p.size * 1.25"
                  [style.background]="p.color"
                ></span>
              }
            </span>
          }
        </div>

        <!-- Centered animated Pizza Trevia botanical emblem -->
        <div class="pt-intro__art">
          <svg viewBox="0 0 420 420" aria-hidden="true">
            <defs>
              <g id="pt-intro-branch">
                <path
                  class="draw-stem"
                  d="M180 356 C105 332, 54 276, 52 204 C50 138, 86 90, 146 66"
                  fill="none"
                  stroke="#435B4C"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  pathLength="100"
                />
                <g class="sprout sprout--1">
                  <path d="M150 344 C132 346, 118 354, 110 364 C126 364, 142 356, 150 344 Z" fill="#5C7A67" />
                  <path d="M132 334 C126 318, 114 306, 102 300 C106 316, 118 328, 132 334 Z" fill="#6F8A70" />
                </g>
                <g class="sprout sprout--2">
                  <path d="M116 324 C96 320, 78 326, 68 336 C86 339, 104 335, 116 324 Z" fill="#435B4C" />
                  <path d="M98 308 C98 288, 90 272, 82 264 C80 282, 86 298, 98 308 Z" fill="#5C7A67" />
                </g>
                <g class="sprout sprout--3">
                  <path d="M88 294 C66 286, 48 288, 36 296 C54 303, 74 304, 88 294 Z" fill="#5C7A67" />
                  <path d="M76 272 C82 252, 78 236, 72 226 C66 244, 66 260, 76 272 Z" fill="#6F8A70" />
                </g>
                <g class="sprout sprout--4">
                  <path d="M68 258 C46 244, 30 238, 18 242 C32 256, 50 264, 68 258 Z" fill="#435B4C" />
                  <path d="M60 232 C72 212, 72 194, 68 184 C58 200, 54 216, 60 232 Z" fill="#5C7A67" />
                </g>
                <g class="sprout sprout--5">
                  <path d="M54 216 C36 196, 26 184, 16 184 C24 202, 38 216, 54 216 Z" fill="#5C7A67" />
                  <path d="M56 188 C72 172, 78 156, 78 144 C64 156, 54 172, 56 188 Z" fill="#6F8A70" />
                </g>
                <g class="sprout sprout--6">
                  <path d="M56 172 C42 150, 38 134, 30 128 C34 148, 42 166, 56 172 Z" fill="#435B4C" />
                  <path d="M66 146 C86 136, 98 122, 102 110 C84 118, 70 132, 66 146 Z" fill="#5C7A67" />
                </g>
                <g class="sprout sprout--7">
                  <path d="M74 132 C64 108, 64 92, 58 84 C58 104, 62 122, 74 132 Z" fill="#5C7A67" />
                  <path d="M90 108 C112 104, 128 96, 136 86 C116 88, 100 96, 90 108 Z" fill="#6F8A70" />
                </g>
                <g class="sprout sprout--8">
                  <path d="M104 96 C98 76, 102 60, 100 52 C94 68, 94 86, 104 96 Z" fill="#435B4C" />
                  <path d="M122 80 C138 80, 152 74, 160 66 C144 66, 130 70, 122 80 Z" fill="#5C7A67" />
                  <path d="M138 72 C136 58, 146 48, 152 44 C140 52, 132 62, 138 72 Z" fill="#5C7A67" />
                </g>
              </g>
            </defs>

            <!-- Wreath draws in symmetrically -->
            <use href="#pt-intro-branch" />
            <use href="#pt-intro-branch" transform="translate(420,0) scale(-1,1)" />

            <!-- Sourdough slice settles softly from above -->
            <g class="slice-drop">
              <g transform="translate(210, 88) rotate(-14)">
                <path d="M-40 -28 C-14 -40, 18 -38, 42 -26 C47 -23, 47 -15, 42 -11 C18 -20, -12 -22, -36 -13 C-43 -11, -46 -22, -40 -28 Z" fill="#C4833F" stroke="#232321" stroke-width="1.6" stroke-linejoin="round" />
                <path d="M-32 -25 C-12 -33, 14 -31, 34 -22" fill="none" stroke="#EFE6D8" stroke-width="1.7" stroke-linecap="round" />
                <circle cx="-18" cy="-21" r="1.4" fill="#5E3614" />
                <circle cx="8" cy="-26" r="1.2" fill="#5E3614" />
                <circle cx="24" cy="-19" r="1.4" fill="#5E3614" />
                <path d="M-36 -13 C-12 -22, 18 -20, 42 -11 L6 42 C3 46, -3 46, -6 42 Z" fill="#C8442B" stroke="#232321" stroke-width="1.5" stroke-linejoin="round" />
                <path d="M-29 -9 C-10 -16, 14 -14, 33 -7 L18 16 C22 22, 21 28, 17 29 C14 29, 13 24, 12 20 L3 35 C1 39, -3 39, -5 35 L-11 22 C-14 27, -18 28, -20 25 C-22 22, -19 16, -18 12 Z" fill="#FAF0DC" stroke="#232321" stroke-width="1.2" stroke-linejoin="round" />
                <g transform="translate(-10, 0)">
                  <circle r="9.5" fill="#C8442B" stroke="#232321" stroke-width="1.1" />
                  <circle r="6.8" fill="#D85B40" />
                  <path d="M-3 -3 L3 3 M3 -3 L-3 3" stroke="#F6D5B0" stroke-width="1" stroke-linecap="round" />
                </g>
                <g transform="translate(13, 2)">
                  <circle r="8.2" fill="#C8442B" stroke="#232321" stroke-width="1.1" />
                  <circle r="5.6" fill="#D85B40" />
                  <path d="M-2.5 -2.5 L2.5 2.5 M2.5 -2.5 L-2.5 2.5" stroke="#F6D5B0" stroke-width="0.9" stroke-linecap="round" />
                </g>
                <path d="M-2 -10 C4 -16, 12 -14, 14 -6 C8 -2, 0 -4, -2 -10 Z" fill="#5C7A67" stroke="#232321" stroke-width="1" />
                <path d="M-12 10 C-6 6, 4 10, 6 18 C0 22, -10 18, -12 10 Z" fill="#6F8A70" stroke="#232321" stroke-width="1" />
                <circle cx="-1" cy="27" r="3" fill="#C8442B" />
              </g>
            </g>

            <!-- Wordmark & ochre divider rules -->
            <g class="word-reveal">
              <line class="rule-draw" x1="126" y1="168" x2="152" y2="168" stroke="#C4833F" stroke-width="1.4" />
              <text x="210" y="176" text-anchor="middle" fill="#232321" font-family="var(--font-display)" font-size="24" font-weight="500" letter-spacing="6">PIZZA</text>
              <line class="rule-draw" x1="268" y1="168" x2="294" y2="168" stroke="#C4833F" stroke-width="1.4" />

              <text x="210" y="236" text-anchor="middle" fill="#232321" font-family="var(--font-display)" font-size="66" font-weight="400" letter-spacing="2.5">TREVIA</text>
              <line class="rule-draw-wide" x1="128" y1="251" x2="292" y2="251" stroke="#C4833F" stroke-width="0.9" opacity="0.7" />
            </g>

            <g class="sub-reveal">
              <text x="210" y="274" text-anchor="middle" fill="#435B4C" font-family="var(--font-sans)" font-size="11.5" font-weight="600" letter-spacing="4.2">ARTISAN SOURDOUGH</text>
              <text x="210" y="294" text-anchor="middle" fill="#5E5A54" font-family="var(--font-sans)" font-size="9.5" font-weight="500" letter-spacing="3.2">• 100% PURE VEGETARIAN •</text>
            </g>

            <!-- Ochre diamond star -->
            <g class="star-reveal">
              <line x1="158" y1="316" x2="196" y2="316" stroke="#C4833F" stroke-width="1.2" />
              <path d="M210 307 L213 313 L219 316 L213 319 L210 325 L207 319 L201 316 L207 313 Z" fill="#C4833F" />
              <line x1="224" y1="316" x2="262" y2="316" stroke="#C4833F" stroke-width="1.2" />
            </g>

            <!-- Bottom symmetrical fresh basil leaves -->
            <g class="base-leaves">
              <g transform="translate(210, 360)">
                <path d="M-2 0 C-18 -6, -32 -18, -36 -34 C-18 -34, -4 -22, -2 0 Z" fill="#5C7A67" stroke="#232321" stroke-width="1.1" stroke-linejoin="round" />
                <path d="M2 0 C18 -6, 32 -18, 36 -34 C18 -34, 4 -22, 2 0 Z" fill="#435B4C" stroke="#232321" stroke-width="1.1" stroke-linejoin="round" />
                <path d="M0 0 C-1 5, -2 9, -2 12 M0 0 C1 5, 2 9, 2 12" stroke="#435B4C" stroke-width="1.2" fill="none" stroke-linecap="round" />
              </g>
            </g>
          </svg>
        </div>

        <button type="button" class="pt-intro__skip" (click)="finish()" aria-label="Skip intro">
          Enter
        </button>
      </div>
    }
  `,
  styles: `
    .pt-intro {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at 50% 44%, #FFFFFF 0%, #FAF6F0 58%, #EFE6D8 100%);
      opacity: 1;
      visibility: visible;
      overflow: hidden;
      transition:
        opacity 0.95s cubic-bezier(0.22, 1, 0.36, 1),
        visibility 0.95s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .pt-intro.is-done {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .pt-intro.is-instant {
      transition-duration: 0.01ms;
    }
    .pt-intro__art {
      position: relative;
      z-index: 2;
      width: clamp(235px, min(74vw, 60vh), 370px);
      aspect-ratio: 1 / 1;
      transform: scale(1);
      transition: transform 1.15s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    .pt-intro.is-done .pt-intro__art {
      transform: scale(1.045);
    }
    .pt-intro__art svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    /* Ambient floating basil leaves & warm crust flecks */
    .pt-intro__ambient {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    }
    .pt-petal {
      position: absolute;
      top: -10%;
      opacity: 0;
      will-change: transform, opacity;
      animation: pt-petal-fall linear infinite;
    }
    .pt-crumb {
      display: block;
      clip-path: polygon(50% 0, 100% 46%, 50% 100%, 0 46%);
    }
    @keyframes pt-petal-fall {
      0% {
        opacity: 0;
        transform: translate3d(0, 0, 0) rotate(0deg);
      }
      12% { opacity: 0.86; }
      55% {
        opacity: 0.82;
        transform: translate3d(var(--drift), 58vh, 0) rotate(calc(var(--rot) * 0.55));
      }
      88% { opacity: 0.7; }
      100% {
        opacity: 0;
        transform: translate3d(calc(var(--drift) * -0.45), 116vh, 0) rotate(var(--rot));
      }
    }

    /* Wreath draw + leaf sprout + slice drop + wordmark choreography */
    .draw-stem {
      stroke-dasharray: 100;
      stroke-dashoffset: 0;
    }
    .pt-intro.is-playing .draw-stem {
      stroke-dashoffset: 100;
      animation: pt-stem-draw 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
    }
    @keyframes pt-stem-draw {
      to { stroke-dashoffset: 0; }
    }
    .sprout {
      transform-box: fill-box;
      transform-origin: center;
    }
    .pt-intro.is-playing .sprout {
      opacity: 0;
      transform: scale(0.15);
      animation: pt-leaf-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .pt-intro.is-playing .sprout--1 { animation-delay: 0.35s; }
    .pt-intro.is-playing .sprout--2 { animation-delay: 0.45s; }
    .pt-intro.is-playing .sprout--3 { animation-delay: 0.55s; }
    .pt-intro.is-playing .sprout--4 { animation-delay: 0.65s; }
    .pt-intro.is-playing .sprout--5 { animation-delay: 0.75s; }
    .pt-intro.is-playing .sprout--6 { animation-delay: 0.85s; }
    .pt-intro.is-playing .sprout--7 { animation-delay: 0.95s; }
    .pt-intro.is-playing .sprout--8 { animation-delay: 1.05s; }
    @keyframes pt-leaf-pop {
      to { opacity: 1; transform: scale(1); }
    }
    .slice-drop {
      transform-box: fill-box;
      transform-origin: center;
    }
    .pt-intro.is-playing .slice-drop {
      opacity: 0;
      transform: translateY(-28px) scale(1.16) rotate(-10deg);
      animation: pt-slice-settle 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.55s forwards;
    }
    @keyframes pt-slice-settle {
      to { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
    }
    .word-reveal, .sub-reveal, .star-reveal, .base-leaves {
      transform-box: fill-box;
      transform-origin: center;
    }
    .pt-intro.is-playing .word-reveal {
      opacity: 0;
      transform: translateY(10px);
      animation: pt-fade-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.95s forwards;
    }
    .pt-intro.is-playing .sub-reveal {
      opacity: 0;
      transform: translateY(8px);
      animation: pt-fade-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 1.2s forwards;
    }
    .pt-intro.is-playing .star-reveal {
      opacity: 0;
      transform: scale(0.7);
      animation: pt-leaf-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) 1.38s forwards;
    }
    .pt-intro.is-playing .base-leaves {
      opacity: 0;
      transform: scale(0.4);
      animation: pt-leaf-pop 0.6s cubic-bezier(0.22, 1, 0.36, 1) 1.46s forwards;
    }
    @keyframes pt-fade-rise {
      to { opacity: 1; transform: translateY(0); }
    }
    .pt-intro__skip {
      position: absolute;
      bottom: clamp(1.5rem, 4vh, 2.5rem);
      left: 50%;
      transform: translateX(-50%);
      z-index: 3;
      font-family: var(--font-sans);
      font-size: 0.66rem;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--color-muted);
      padding: 0.45rem 0.9rem;
      border-bottom: 1px solid rgba(94, 90, 84, 0.32);
      transition: color var(--transition-fast), border-color var(--transition-fast);
    }
    .pt-intro__skip:hover {
      color: var(--color-charcoal);
      border-bottom-color: var(--color-charcoal);
    }
  `,
})
export class IntroLoader {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);

  protected readonly mounted = signal(false);
  protected readonly playing = signal(false);
  protected readonly done = signal(false);
  protected readonly instant = signal(false);

  protected readonly petals: AmbientPetal[] = [
    { left: '6%', delay: '-0.8s', duration: '4.6s', size: 18, rotate: 210, drift: 44, color: '#5C7A67', kind: 'basil' },
    { left: '14%', delay: '-2.1s', duration: '5.2s', size: 9, rotate: 280, drift: -36, color: '#C4833F', kind: 'crumb' },
    { left: '22%', delay: '-0.3s', duration: '4.2s', size: 15, rotate: -190, drift: 38, color: '#6F8A70', kind: 'basil' },
    { left: '31%', delay: '-1.5s', duration: '4.9s', size: 8, rotate: 240, drift: -28, color: '#C8442B', kind: 'crumb' },
    { left: '41%', delay: '-2.8s', duration: '5.4s', size: 14, rotate: 165, drift: 30, color: '#435B4C', kind: 'basil' },
    { left: '53%', delay: '-1.1s', duration: '4.4s', size: 9, rotate: -250, drift: -32, color: '#C4833F', kind: 'crumb' },
    { left: '62%', delay: '-0.6s', duration: '5.0s', size: 19, rotate: 230, drift: 46, color: '#5C7A67', kind: 'basil' },
    { left: '72%', delay: '-2.4s', duration: '4.5s', size: 8, rotate: -220, drift: -42, color: '#C8442B', kind: 'crumb' },
    { left: '80%', delay: '-1.7s', duration: '4.8s', size: 16, rotate: 195, drift: 34, color: '#6F8A70', kind: 'basil' },
    { left: '89%', delay: '-0.9s', duration: '5.3s', size: 9, rotate: 310, drift: -38, color: '#C4833F', kind: 'crumb' },
    { left: '94%', delay: '-2.0s', duration: '4.7s', size: 15, rotate: -180, drift: -26, color: '#435B4C', kind: 'basil' },
    { left: '48%', delay: '-3.1s', duration: '5.1s', size: 13, rotate: 260, drift: 26, color: '#6F8A70', kind: 'basil' },
  ];

  private autoTimer?: ReturnType<typeof setTimeout>;
  private removeTimer?: ReturnType<typeof setTimeout>;
  private skipListenersAttached = false;

  constructor() {
    afterNextRender(() => {
      if (!this.isBrowser) return;

      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const alreadyPlayed = (() => {
        try {
          return sessionStorage.getItem(SESSION_KEY) === '1';
        } catch {
          return false;
        }
      })();
      const hasHash = window.location.hash.length > 1;
      const isHome = window.location.pathname === '/' || window.location.pathname === '';

      if (!isHome || alreadyPlayed || hasHash) {
        return;
      }

      if (reduced) {
        this.markPlayed();
        return;
      }

      this.mounted.set(true);
      this.playing.set(true);
      document.body.classList.add('no-scroll');
      this.attachSkipListeners();

      // Auto-exit smoothly once the emblem choreography completes (~2.55s)
      this.autoTimer = setTimeout(() => this.finish(), 2550);

      this.destroyRef.onDestroy(() => this.cleanup());
    });
  }

  protected finish(): void {
    if (this.done()) return;
    this.markPlayed();
    this.done.set(true);
    this.detachSkipListeners();
    if (this.autoTimer) clearTimeout(this.autoTimer);
    if (this.isBrowser) {
      document.body.classList.remove('no-scroll');
    }
    this.removeTimer = setTimeout(() => {
      this.mounted.set(false);
    }, 1050);
  }

  private readonly onSkip = (): void => {
    this.finish();
  };

  private attachSkipListeners(): void {
    if (this.skipListenersAttached || !this.isBrowser) return;
    this.skipListenersAttached = true;
    const opts: AddEventListenerOptions = { passive: true, once: true };
    window.addEventListener('pointerdown', this.onSkip, opts);
    window.addEventListener('keydown', this.onSkip, opts);
    window.addEventListener('wheel', this.onSkip, opts);
    window.addEventListener('touchmove', this.onSkip, opts);
  }

  private detachSkipListeners(): void {
    if (!this.skipListenersAttached || !this.isBrowser) return;
    this.skipListenersAttached = false;
    window.removeEventListener('pointerdown', this.onSkip);
    window.removeEventListener('keydown', this.onSkip);
    window.removeEventListener('wheel', this.onSkip);
    window.removeEventListener('touchmove', this.onSkip);
  }

  private markPlayed(): void {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore private mode restrictions
    }
  }

  private cleanup(): void {
    this.detachSkipListeners();
    if (this.autoTimer) clearTimeout(this.autoTimer);
    if (this.removeTimer) clearTimeout(this.removeTimer);
    if (this.isBrowser) {
      document.body.classList.remove('no-scroll');
    }
  }
}
