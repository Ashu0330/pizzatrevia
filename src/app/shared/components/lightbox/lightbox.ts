import { Component, HostListener, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
  sourceLabel?: string;
}

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [Icon],
  template: `
    @if (image(); as img) {
      <div
        class="lb"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="img.caption || img.alt"
        (click)="onBackdropClick($event)"
      >
        <button type="button" class="lb__close" aria-label="Close preview" (click)="closed.emit()">
          <app-icon name="x" [size]="22" />
        </button>
        <figure class="lb__figure">
          <img [src]="img.src" [alt]="img.alt" class="lb__img" />
          @if (img.caption || img.sourceLabel) {
            <figcaption class="lb__cap">
              <span>{{ img.caption }}</span>
              @if (img.sourceLabel) {
                <span class="lb__badge">{{ img.sourceLabel }}</span>
              }
            </figcaption>
          }
        </figure>
      </div>
    }
  `,
  styles: `
    .lb {
      position: fixed;
      inset: 0;
      z-index: var(--z-modal);
      background: rgba(23, 23, 21, 0.94);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(1rem, 4vw, 3rem);
    }
    .lb__close {
      position: absolute;
      top: 1.25rem;
      right: 1.25rem;
      width: 44px;
      height: 44px;
      border: 1px solid rgba(250, 246, 240, 0.35);
      color: var(--color-cream);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background var(--transition-fast);
    }
    .lb__close:hover { background: rgba(250, 246, 240, 0.14); }
    .lb__figure {
      margin: 0;
      max-width: min(960px, 92vw);
      max-height: 86vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.9rem;
    }
    .lb__img {
      max-width: 100%;
      max-height: 76vh;
      width: auto;
      height: auto;
      object-fit: contain;
    }
    .lb__cap {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      color: var(--color-cream);
      font-family: var(--font-display);
      font-size: 1.05rem;
      font-style: italic;
    }
    .lb__badge {
      font-family: var(--font-sans);
      font-style: normal;
      font-size: 0.62rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      border: 1px solid rgba(250, 246, 240, 0.3);
      padding: 0.25rem 0.6rem;
      color: var(--color-cream-soft);
    }
  `,
})
export class Lightbox {
  readonly image = input<LightboxImage | null>(null);
  readonly closed = output<void>();

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.image()) {
      this.closed.emit();
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closed.emit();
    }
  }
}
