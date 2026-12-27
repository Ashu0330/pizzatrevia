import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { BrandLogo } from '../brand-logo/brand-logo';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, BrandLogo, Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
  host: { style: 'display: block; background-color: var(--color-charcoal);' },
})
export class Footer {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  protected readonly site = SITE_CONFIG;
  protected readonly year = new Date().getFullYear();

  protected scrollToTop(): void {
    if (!this.isBrowser) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
