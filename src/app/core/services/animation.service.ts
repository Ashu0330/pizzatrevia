import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface GsapBundle {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
}

@Injectable({ providedIn: 'root' })
export class AnimationService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private bundlePromise: Promise<GsapBundle | null> | null = null;

  prefersReducedMotion(): boolean {
    if (!this.isBrowser || typeof window.matchMedia !== 'function') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  isMobileViewport(): boolean {
    if (!this.isBrowser || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  }

  /**
   * Lazily imports GSAP & ScrollTrigger in the browser only.
   * Keeps SSR safe and keeps initial JS bundle well under performance budgets.
   */
  loadGsap(): Promise<GsapBundle | null> {
    if (!this.isBrowser) return Promise.resolve(null);
    if (!this.bundlePromise) {
      this.bundlePromise = Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]).then(([gsapMod, stMod]) => {
        const gsap = gsapMod.gsap;
        const ScrollTrigger = stMod.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        return { gsap, ScrollTrigger };
      });
    }
    return this.bundlePromise;
  }
}
