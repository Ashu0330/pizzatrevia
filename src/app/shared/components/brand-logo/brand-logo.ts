import { Component, computed, input } from '@angular/core';

let nextLogoId = 0;

/**
 * Scalable vector brand logo for Pizza Trevia.
 * Uses inline SVG so Fraunces & Plus Jakarta Sans render directly from webfont memory.
 * Standalone downloadable files live in /public/assets/logo/.
 */
@Component({
  selector: 'app-brand-logo',
  standalone: true,
  template: `
    @if (variant() === 'emblem') {
      <svg
        class="pt-logo pt-logo--emblem"
        viewBox="0 0 420 420"
        role="img"
        aria-label="Pizza Trevia — Artisan Sourdough, 100% Pure Vegetarian"
      >
        <defs>
          <g [attr.id]="branchId">
            <path
              d="M180 356 C105 332, 54 276, 52 204 C50 138, 86 90, 146 66"
              fill="none"
              [attr.stroke]="stemColor()"
              stroke-width="1.9"
              stroke-linecap="round"
            />
            <path d="M150 344 C132 346, 118 354, 110 364 C126 364, 142 356, 150 344 Z" [attr.fill]="leafA()" />
            <path d="M116 324 C96 320, 78 326, 68 336 C86 339, 104 335, 116 324 Z" [attr.fill]="leafB()" />
            <path d="M88 294 C66 286, 48 288, 36 296 C54 303, 74 304, 88 294 Z" [attr.fill]="leafA()" />
            <path d="M68 258 C46 244, 30 238, 18 242 C32 256, 50 264, 68 258 Z" [attr.fill]="leafB()" />
            <path d="M54 216 C36 196, 26 184, 16 184 C24 202, 38 216, 54 216 Z" [attr.fill]="leafA()" />
            <path d="M56 172 C42 150, 38 134, 30 128 C34 148, 42 166, 56 172 Z" [attr.fill]="leafB()" />
            <path d="M74 132 C64 108, 64 92, 58 84 C58 104, 62 122, 74 132 Z" [attr.fill]="leafA()" />
            <path d="M104 96 C98 76, 102 60, 100 52 C94 68, 94 86, 104 96 Z" [attr.fill]="leafB()" />
            <path d="M138 72 C136 58, 146 48, 152 44 C140 52, 132 62, 138 72 Z" [attr.fill]="leafA()" />
            <path d="M132 334 C126 318, 114 306, 102 300 C106 316, 118 328, 132 334 Z" [attr.fill]="leafC()" />
            <path d="M98 308 C98 288, 90 272, 82 264 C80 282, 86 298, 98 308 Z" [attr.fill]="leafA()" />
            <path d="M76 272 C82 252, 78 236, 72 226 C66 244, 66 260, 76 272 Z" [attr.fill]="leafC()" />
            <path d="M60 232 C72 212, 72 194, 68 184 C58 200, 54 216, 60 232 Z" [attr.fill]="leafA()" />
            <path d="M56 188 C72 172, 78 156, 78 144 C64 156, 54 172, 56 188 Z" [attr.fill]="leafC()" />
            <path d="M66 146 C86 136, 98 122, 102 110 C84 118, 70 132, 66 146 Z" [attr.fill]="leafA()" />
            <path d="M90 108 C112 104, 128 96, 136 86 C116 88, 100 96, 90 108 Z" [attr.fill]="leafC()" />
            <path d="M122 80 C138 80, 152 74, 160 66 C144 66, 130 70, 122 80 Z" [attr.fill]="leafA()" />
          </g>
        </defs>

        <use [attr.href]="'#' + branchId" />
        <use [attr.href]="'#' + branchId" transform="translate(420,0) scale(-1,1)" />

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

        <line x1="126" y1="168" x2="152" y2="168" stroke="#C4833F" stroke-width="1.4" />
        <text x="210" y="176" text-anchor="middle" [attr.fill]="inkColor()" font-family="var(--font-display)" font-size="24" font-weight="500" letter-spacing="6">PIZZA</text>
        <line x1="268" y1="168" x2="294" y2="168" stroke="#C4833F" stroke-width="1.4" />

        <text x="210" y="236" text-anchor="middle" [attr.fill]="inkColor()" font-family="var(--font-display)" font-size="66" font-weight="400" letter-spacing="2.5">TREVIA</text>
        <line x1="128" y1="251" x2="292" y2="251" stroke="#C4833F" stroke-width="0.9" opacity="0.65" />

        <text x="210" y="274" text-anchor="middle" [attr.fill]="subInk()" font-family="var(--font-sans)" font-size="11.5" font-weight="500" letter-spacing="4.2">ARTISAN SOURDOUGH</text>
        <text x="210" y="294" text-anchor="middle" [attr.fill]="mutedInk()" font-family="var(--font-sans)" font-size="9.5" font-weight="500" letter-spacing="3.2">• 100% PURE VEGETARIAN •</text>

        <line x1="158" y1="316" x2="196" y2="316" stroke="#C4833F" stroke-width="1.2" />
        <path d="M210 307 L213 313 L219 316 L213 319 L210 325 L207 319 L201 316 L207 313 Z" fill="#C4833F" />
        <line x1="224" y1="316" x2="262" y2="316" stroke="#C4833F" stroke-width="1.2" />

        <g transform="translate(210, 360)">
          <path d="M-2 0 C-18 -6, -32 -18, -36 -34 C-18 -34, -4 -22, -2 0 Z" [attr.fill]="leafA()" stroke="#232321" stroke-width="1.1" stroke-linejoin="round" />
          <path d="M2 0 C18 -6, 32 -18, 36 -34 C18 -34, 4 -22, 2 0 Z" [attr.fill]="leafB()" stroke="#232321" stroke-width="1.1" stroke-linejoin="round" />
          <path d="M0 0 C-1 5, -2 9, -2 12 M0 0 C1 5, 2 9, 2 12" [attr.stroke]="stemColor()" stroke-width="1.2" fill="none" stroke-linecap="round" />
        </g>
      </svg>
    } @else if (variant() === 'horizontal') {
      <span class="pt-logo-h">
        <svg class="pt-logo-h__crest" viewBox="0 0 68 68" aria-hidden="true">
          <circle cx="34" cy="34" r="30" fill="none" stroke="#C4833F" stroke-width="1" opacity="0.65" />
          <path d="M28 54 C17 50, 12 40, 14 28 C15 20, 21 15, 27 13" fill="none" [attr.stroke]="stemColor()" stroke-width="1.3" stroke-linecap="round" />
          <path d="M40 54 C51 50, 56 40, 54 28 C53 20, 47 15, 41 13" fill="none" [attr.stroke]="stemColor()" stroke-width="1.3" stroke-linecap="round" />
          <path d="M15 44 C10 43, 7 45, 6 47 C10 48, 14 47, 15 44 Z" [attr.fill]="leafA()" />
          <path d="M14 30 C9 26, 8 23, 7 21 C9 26, 11 30, 14 30 Z" [attr.fill]="leafB()" />
          <path d="M53 44 C58 43, 61 45, 62 47 C58 48, 54 47, 53 44 Z" [attr.fill]="leafA()" />
          <path d="M54 30 C59 26, 60 23, 61 21 C59 26, 57 30, 54 30 Z" [attr.fill]="leafB()" />
          <g transform="translate(34, 33) rotate(-14)">
            <path d="M-11 -8 C-4 -12, 5 -11, 12 -7 C13 -6, 13 -3, 11 -2 C5 -5, -3 -6, -10 -3 C-12 -3, -13 -6, -11 -8 Z" fill="#C4833F" />
            <path d="M-10 -3 C-3 -6, 5 -5, 11 -2 L2 14 C1 15, -1 15, -2 14 Z" fill="#C8442B" />
            <path d="M-7 -2 C-2 -4, 4 -3, 8 -1 L1 10 L-4 4 Z" fill="#FAF0DC" />
            <circle cx="-2" cy="2" r="2.2" fill="#C8442B" />
            <circle cx="3" cy="3" r="1.9" fill="#C8442B" />
          </g>
          <path d="M33 54 C29 53, 26 49, 25 45 C30 46, 33 49, 33 54 Z" [attr.fill]="leafA()" />
          <path d="M35 54 C39 53, 42 49, 43 45 C38 46, 35 49, 35 54 Z" [attr.fill]="leafB()" />
        </svg>
        <span class="pt-logo-h__text">
          <span class="pt-logo-h__name" [style.color]="inkColor()">Pizza Trevia</span>
          <span class="pt-logo-h__sub" [style.color]="subInk()">
            <span class="pt-logo-h__rule"></span>
            Artisan Sourdough
          </span>
        </span>
      </span>
    } @else {
      <svg class="pt-logo pt-logo--mark" viewBox="0 0 128 128" role="img" aria-label="Pizza Trevia">
        <circle cx="64" cy="64" r="60" [attr.fill]="isDark() ? '#232321' : '#FAF6F0'" />
        <circle cx="64" cy="64" r="54" fill="none" stroke="#C4833F" stroke-width="1.2" opacity="0.72" />
        <path d="M52 104 C28 96, 16 74, 20 48 C23 32, 34 22, 46 18" fill="none" [attr.stroke]="stemColor()" stroke-width="1.8" stroke-linecap="round" />
        <path d="M40 96 C30 98, 24 102, 22 105 C30 105, 36 101, 40 96 Z" [attr.fill]="leafA()" />
        <path d="M26 78 C17 75, 13 78, 11 82 C18 84, 23 82, 26 78 Z" [attr.fill]="leafB()" />
        <path d="M20 56 C13 49, 12 44, 10 42 C11 50, 15 56, 20 56 Z" [attr.fill]="leafA()" />
        <path d="M26 36 C24 27, 26 22, 25 18 C22 25, 22 32, 26 36 Z" [attr.fill]="leafB()" />
        <g transform="translate(128,0) scale(-1,1)">
          <path d="M52 104 C28 96, 16 74, 20 48 C23 32, 34 22, 46 18" fill="none" [attr.stroke]="stemColor()" stroke-width="1.8" stroke-linecap="round" />
          <path d="M40 96 C30 98, 24 102, 22 105 C30 105, 36 101, 40 96 Z" [attr.fill]="leafA()" />
          <path d="M26 78 C17 75, 13 78, 11 82 C18 84, 23 82, 26 78 Z" [attr.fill]="leafB()" />
          <path d="M20 56 C13 49, 12 44, 10 42 C11 50, 15 56, 20 56 Z" [attr.fill]="leafA()" />
          <path d="M26 36 C24 27, 26 22, 25 18 C22 25, 22 32, 26 36 Z" [attr.fill]="leafB()" />
        </g>
        <g transform="translate(64, 58) rotate(-14)">
          <path d="M-26 -18 C-9 -27, 12 -25, 28 -17 C31 -15, 31 -9, 27 -7 C12 -13, -8 -14, -24 -8 C-28 -7, -30 -14, -26 -18 Z" fill="#C4833F" />
          <path d="M-24 -8 C-8 -14, 12 -13, 27 -7 L4 30 C2 33, -2 33, -4 30 Z" fill="#C8442B" />
          <path d="M-18 -5 C-6 -10, 9 -9, 21 -4 L12 12 C14 16, 12 19, 10 18 L2 25 C0 27, -2 27, -3 25 L-8 16 C-11 19, -13 18, -13 15 L-12 9 Z" fill="#FAF0DC" />
          <circle cx="-6" cy="2" r="5.6" fill="#C8442B" />
          <circle cx="8" cy="4" r="4.8" fill="#C8442B" />
          <path d="M-2 -6 C3 -10, 8 -8, 9 -3 C4 0, 0 -2, -2 -6 Z" fill="#5C7A67" />
        </g>
        <path d="M62 104 C54 101, 48 94, 46 86 C56 87, 62 94, 62 104 Z" [attr.fill]="leafA()" />
        <path d="M66 104 C74 101, 80 94, 82 86 C72 87, 66 94, 66 104 Z" [attr.fill]="leafB()" />
      </svg>
    }
  `,
  styles: `
    :host { display: inline-flex; align-items: center; }
    .pt-logo { width: 100%; height: auto; display: block; }
    .pt-logo-h { display: inline-flex; align-items: center; gap: 0.72rem; line-height: 1; }
    .pt-logo-h__crest { width: 46px; height: 46px; flex-shrink: 0; }
    .pt-logo-h__text { display: flex; flex-direction: column; gap: 0.24rem; }
    .pt-logo-h__name {
      font-family: var(--font-display);
      font-size: 1.32rem;
      font-weight: 400;
      letter-spacing: 0.03em;
      transition: color var(--transition-fast);
    }
    .pt-logo-h__sub {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--font-sans);
      font-size: 0.56rem;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      transition: color var(--transition-fast);
    }
    .pt-logo-h__rule { width: 16px; height: 1px; background: var(--color-ochre); }
    @media (max-width: 767px) {
      .pt-logo-h__crest { width: 38px; height: 38px; }
      .pt-logo-h__name { font-size: 1.12rem; }
      .pt-logo-h__sub { font-size: 0.5rem; letter-spacing: 0.18em; }
    }
  `,
})
export class BrandLogo {
  readonly variant = input<'emblem' | 'horizontal' | 'mark'>('horizontal');
  readonly theme = input<'light' | 'dark'>('dark');

  protected readonly branchId = `pt-branch-${++nextLogoId}`;
  protected readonly isDark = computed(() => this.theme() === 'dark');
  protected readonly inkColor = computed(() => (this.isDark() ? '#FAF6F0' : '#232321'));
  protected readonly subInk = computed(() => (this.isDark() ? '#EFE6D8' : '#435B4C'));
  protected readonly mutedInk = computed(() => (this.isDark() ? 'rgba(250,246,240,0.78)' : '#5E5A54'));
  protected readonly stemColor = computed(() => (this.isDark() ? '#EFE6D8' : '#435B4C'));
  protected readonly leafA = computed(() => (this.isDark() ? '#6F8A70' : '#5C7A67'));
  protected readonly leafB = computed(() => (this.isDark() ? '#5C7A67' : '#435B4C'));
  protected readonly leafC = computed(() => (this.isDark() ? '#7E997A' : '#6F8A70'));
}
