import { Component, HostListener, computed, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { BrandLogo } from '../brand-logo/brand-logo';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, BrandLogo, Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly router = inject(Router);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly site = SITE_CONFIG;
  protected readonly scrolled = signal(false);
  protected readonly mobileOpen = signal(false);
  protected readonly isDarkHeroRoute = signal(true);

  protected readonly useSolidLightNav = computed(
    () => this.scrolled() || this.mobileOpen(),
  );

  constructor() {
    this.syncRoute(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.syncRoute(e.urlAfterRedirects);
        this.closeMobile();
      });

    if (this.isBrowser) {
      this.onWindowScroll();
    }
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    if (!this.isBrowser) return;
    this.scrolled.set(window.scrollY > 48);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMobile();
  }

  protected toggleMobile(): void {
    const next = !this.mobileOpen();
    this.mobileOpen.set(next);
    if (this.isBrowser) {
      document.body.classList.toggle('no-scroll', next);
    }
  }

  protected closeMobile(): void {
    if (!this.mobileOpen()) return;
    this.mobileOpen.set(false);
    if (this.isBrowser) {
      document.body.classList.remove('no-scroll');
    }
  }

  private syncRoute(url: string): void {
    // All routes open with a dark charcoal hero/page-hero band so transparent dark-theme nav works cleanly
    const clean = url.split('?')[0].split('#')[0];
    this.isDarkHeroRoute.set(
      clean === '/' || clean === '/our-story' || clean === '/menu' || clean === '/gallery' || clean === '/visit-us',
    );
  }
}
