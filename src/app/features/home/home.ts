import {
  Component,
  ElementRef,
  afterNextRender,
  DestroyRef,
  inject,
  OnInit,
  viewChild,
} from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { AnimationService } from '../../core/services/animation.service';
import { Hero } from './components/hero/hero';
import { Introduction } from './components/introduction/introduction';
import { RestaurantExperience } from './components/restaurant-experience/restaurant-experience';
import { SourdoughStory } from './components/sourdough-story/sourdough-story';
import { SignatureMenu } from './components/signature-menu/signature-menu';
import { VegetarianPhilosophy } from './components/vegetarian-philosophy/vegetarian-philosophy';
import { MomentsGallery } from './components/moments-gallery/moments-gallery';
import { Testimonials } from './components/testimonials/testimonials';
import { InstagramGallery } from './components/instagram-gallery/instagram-gallery';
import { VisitUs } from './components/visit-us/visit-us';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Hero,
    Introduction,
    RestaurantExperience,
    SourdoughStory,
    SignatureMenu,
    VegetarianPhilosophy,
    MomentsGallery,
    Testimonials,
    InstagramGallery,
    VisitUs,
  ],
  template: `
    <div #homeRoot>
      <app-hero />
      <app-introduction />
      <app-restaurant-experience />
      <app-sourdough-story />
      <app-signature-menu />
      <app-vegetarian-philosophy />
      <app-moments-gallery />
      <app-testimonials />
      <app-instagram-gallery />
      <app-visit-us />
    </div>
  `,
})
export class Home implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly anim = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly homeRoot = viewChild.required<ElementRef<HTMLElement>>('homeRoot');

  ngOnInit(): void {
    this.seo.updatePage({
      title: 'Pizza Trevia — Artisan Sourdough & 100% Pure Vegetarian Pizza',
      description:
        'Crafted in Sourdough. Made with Love. Experience Pizza Trevia — 100% pure vegetarian artisan sourdough pizza and bread.',
      path: '/',
    });
  }

  constructor() {
    afterNextRender(() => {
      if (this.anim.prefersReducedMotion()) return;

      const el = this.homeRoot().nativeElement;
      const isMobile = this.anim.isMobileViewport();
      let observer: IntersectionObserver | undefined;
      let ctx: { revert: () => void } | undefined;
      let refreshTimer: ReturnType<typeof setTimeout> | undefined;
      let destroyed = false;

      const onWindowLoad = () => {
        this.anim.loadGsap().then((b) => b?.ScrollTrigger.refresh());
      };

      this.anim.loadGsap().then((bundle) => {
        if (!bundle || destroyed) return;
        const { gsap, ScrollTrigger } = bundle;

        // Safe fail-open reveals: NEVER pre-hide elements with opacity: 0 on mount.
        // Only trigger a subtle entrance animation when a below-the-fold element enters view.
        const revealNodes = Array.from(
          el.querySelectorAll<HTMLElement>('[data-reveal], [data-clip-reveal]'),
        );
        const footerInner = document.querySelector<HTMLElement>('[data-reveal-footer-inner]');
        if (footerInner) {
          revealNodes.push(footerInner);
        }

        const vh = window.innerHeight || 900;
        const belowFold = new Set<HTMLElement>();
        revealNodes.forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top > vh * 0.98) {
            belowFold.add(node);
          }
        });

        if (belowFold.size > 0 && 'IntersectionObserver' in window) {
          observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const node = entry.target as HTMLElement;
                observer?.unobserve(node);

                if (node.hasAttribute('data-clip-reveal')) {
                  gsap.fromTo(
                    node,
                    { clipPath: 'inset(6% 0% 0% 0%)' },
                    {
                      clipPath: 'inset(0% 0% 0% 0%)',
                      duration: 0.85,
                      ease: 'power3.out',
                      clearProps: 'clipPath',
                    },
                  );
                } else {
                  gsap.fromTo(
                    node,
                    { y: 20, opacity: 0.72 },
                    {
                      y: 0,
                      opacity: 1,
                      duration: 0.7,
                      ease: 'power2.out',
                      clearProps: 'transform,opacity',
                    },
                  );
                }
              });
            },
            { threshold: 0.04, rootMargin: '0px 0px -30px 0px' },
          );
          belowFold.forEach((node) => observer!.observe(node));
        }

        // Subtle desktop-only scrub parallax (never hides or fades content)
        ctx = gsap.context(() => {
          if (!isMobile) {
            el.querySelectorAll<HTMLElement>('[data-parallax]').forEach((node) => {
              const shift = Number(node.dataset['parallax'] || 14);
              gsap.fromTo(
                node,
                { yPercent: -shift / 3 },
                {
                  yPercent: shift / 3,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: node,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              );
            });
          }
        }, el);

        window.addEventListener('load', onWindowLoad, { once: true });
        refreshTimer = setTimeout(() => {
          if (!destroyed) ScrollTrigger.refresh();
        }, 500);
      });

      this.destroyRef.onDestroy(() => {
        destroyed = true;
        observer?.disconnect();
        if (refreshTimer) clearTimeout(refreshTimer);
        window.removeEventListener('load', onWindowLoad);
        ctx?.revert();
      });
    });
  }
}
