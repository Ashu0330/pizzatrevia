import { Component, ElementRef, afterNextRender, DestroyRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../../core/config/site.config';
import { AnimationService } from '../../../../core/services/animation.service';
import { VideoBackground } from '../../../../shared/components/video-background/video-background';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, VideoBackground, Icon],
  template: `
    <section class="hero" aria-label="Welcome to Pizza Trevia" #heroRoot>
      <div class="hero__media" data-hero-media>
        <app-video-background
          [mp4Src]="site.heroVideo.mp4"
          [webmSrc]="site.heroVideo.webm"
          [poster]="site.heroVideo.poster"
          [posterAlt]="site.heroVideo.posterAlt"
        />
      </div>

      <div class="container hero__content">
        <div class="hero__copy">
          <div class="badge-hero" data-hero-stagger>
            <span class="veg-dot" aria-hidden="true"></span>
            <span>{{ site.tagline }}</span>
          </div>

          <h1 class="display-h1 hero__title" data-hero-stagger>
            Where Good Food<br />
            Meets <em class="editorial-italic hero__italic">Beautiful</em><br />
            Moments.
          </h1>

          <p class="hero__lead" data-hero-stagger>
            Artisan Sourdough. Beautiful Ingredients. An Experience Worth Sharing.
          </p>

          <div class="hero__actions" data-hero-stagger>
            <a routerLink="/menu" class="btn btn--primary">
              Explore Our Menu
              <app-icon name="arrow-right" [size]="16" />
            </a>
            <a routerLink="/our-story" class="btn btn--outline-light">
              Discover Our Story
            </a>
          </div>
        </div>

        <div class="hero__meta hairline-top-dark" data-hero-stagger>
          <span class="hero__meta-item">{{ site.primaryMessage }}</span>
          <span class="hero__meta-item hero__meta-item--mid">100% Pure Vegetarian Kitchen</span>
          <a href="#intro" class="hero__scroll" aria-label="Scroll to brand introduction">
            <span>Scroll to explore</span>
            <app-icon name="arrow-down" [size]="15" class="hero__scroll-icon" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      min-height: 100svh;
      display: flex;
      align-items: stretch;
      background-color: var(--color-charcoal-deep);
      color: var(--color-cream);
      overflow: hidden;
    }
    .hero__media {
      position: absolute;
      inset: 0;
      will-change: transform;
    }
    .hero__content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding-top: calc(var(--nav-height) + 4rem);
      padding-bottom: clamp(1.5rem, 3vw, 2.5rem);
      gap: clamp(2.5rem, 6vh, 4.5rem);
    }
    .hero__copy {
      max-width: 720px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: clamp(1.25rem, 2.2vw, 1.85rem);
    }
    .hero__title {
      color: var(--color-cream);
      text-wrap: balance;
    }
    .hero__italic {
      color: #E7BA85;
    }
    .hero__lead {
      font-size: clamp(1.02rem, 0.95rem + 0.45vw, 1.24rem);
      line-height: 1.55;
      color: var(--color-cream-soft);
      max-width: 48ch;
    }
    .hero__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
      padding-top: 0.4rem;
    }
    .hero__meta {
      padding-top: 1.25rem;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 1rem;
      font-size: 0.72rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-cream-muted);
    }
    .hero__meta-item--mid {
      text-align: center;
      color: var(--color-cream-soft);
    }
    .hero__scroll {
      justify-self: end;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-cream);
      transition: color var(--transition-fast);
    }
    .hero__scroll:hover { color: var(--color-ochre); }
    .hero__scroll-icon {
      animation: hero-bounce 2.6s var(--ease-editorial) infinite;
    }
    @keyframes hero-bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(5px); }
    }
    @media (max-width: 767px) {
      .hero__actions { width: 100%; flex-direction: column; }
      .hero__actions .btn { width: 100%; }
      .hero__meta { grid-template-columns: 1fr; gap: 0.65rem; text-align: left; }
      .hero__meta-item--mid { text-align: left; }
      .hero__scroll { justify-self: start; }
    }
  `,
})
export class Hero {
  protected readonly site = SITE_CONFIG;
  private readonly anim = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('heroRoot');

  constructor() {
    afterNextRender(() => {
      if (this.anim.prefersReducedMotion()) return;
      let ctx: { revert: () => void } | undefined;
      this.anim.loadGsap().then((bundle) => {
        if (!bundle) return;
        const { gsap } = bundle;
        const el = this.root().nativeElement;
        ctx = gsap.context(() => {
          gsap.fromTo(
            el.querySelectorAll('[data-hero-stagger]'),
            { y: 20, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
          );
          gsap.fromTo(
            el.querySelector('[data-hero-media]'),
            { scale: 1.07 },
            { scale: 1, duration: 2.2, ease: 'power2.out', clearProps: 'transform' },
          );
        }, el);
      });
      this.destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
