import {
  Component,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Optimized full-bleed background video with immediate poster LCP rendering.
 * Never autoplays audio; sets IDL `.muted = true` for reliable browser autoplay;
 * fades in smoothly once decoded; respects `prefers-reduced-motion`.
 */
@Component({
  selector: 'app-video-background',
  standalone: true,
  template: `
    <div class="vb">
      <img
        class="vb__poster"
        [src]="poster()"
        [alt]="posterAlt()"
        fetchpriority="high"
        decoding="async"
        width="1920"
        height="1080"
      />
      @if (shouldPlayVideo()) {
        <video
          #videoEl
          class="vb__video"
          [class.is-ready]="videoReady()"
          autoplay
          [muted]="true"
          loop
          playsinline
          preload="auto"
          [poster]="poster()"
          aria-hidden="true"
          (canplay)="onCanPlay()"
        >
          @if (webmSrc()) {
            <source [src]="webmSrc()" type="video/webm" />
          }
          @if (mp4Src()) {
            <source [src]="mp4Src()" type="video/mp4" />
          }
        </video>
      }
      <div class="vb__scrim"></div>
    </div>
  `,
  styles: `
    :host { position: absolute; inset: 0; display: block; overflow: hidden; }
    .vb { position: relative; width: 100%; height: 100%; background: var(--color-charcoal-deep); }
    .vb__poster,
    .vb__video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 45%;
    }
    .vb__video {
      opacity: 0;
      transition: opacity 0.9s var(--ease-editorial);
    }
    .vb__video.is-ready { opacity: 1; }
    .vb__scrim {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(96deg, rgba(27,27,25,0.88) 0%, rgba(27,27,25,0.58) 44%, rgba(27,27,25,0.18) 100%),
        linear-gradient(180deg, rgba(27,27,25,0.5) 0%, rgba(27,27,25,0.12) 38%, rgba(27,27,25,0.72) 100%);
    }
  `,
})
export class VideoBackground {
  readonly mp4Src = input<string | null>(null);
  readonly webmSrc = input<string | null>(null);
  readonly poster = input.required<string>();
  readonly posterAlt = input<string>('');

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly videoEl = viewChild<ElementRef<HTMLVideoElement>>('videoEl');

  protected readonly shouldPlayVideo = signal(false);
  protected readonly videoReady = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!this.isBrowser) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced && (this.mp4Src() || this.webmSrc())) {
        this.shouldPlayVideo.set(true);
      }
    });
  }

  protected onCanPlay(): void {
    this.videoReady.set(true);
    const el = this.videoEl()?.nativeElement;
    if (el) {
      el.muted = true;
      el.play().catch(() => {
        // Fallback smoothly to poster if browser blocks autoplay
      });
    }
  }
}
