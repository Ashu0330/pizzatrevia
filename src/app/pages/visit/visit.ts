import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { DataService } from '../../core/services/data.service';
import { SectionLabel } from '../../shared/components/section-label/section-label';
import { Icon } from '../../shared/components/icon/icon';
import { VisitUs } from '../../features/home/components/visit-us/visit-us';

@Component({
  selector: 'app-visit-page',
  standalone: true,
  imports: [SectionLabel, Icon, VisitUs],
  template: `
    <section class="page-hero">
      <div class="container page-hero__inner">
        <app-section-label text="Find Us" tone="dark" />
        <h1 class="display-h1" style="margin-top: 1.15rem; color: var(--color-cream);">
          Visit <em class="editorial-italic" style="color: #E7BA85;">Pizza Trevia</em>
        </h1>
        <p class="lead-copy text-cream-soft" style="margin-top: 1.25rem; max-width: 52ch;">
          Directions, opening hours, WhatsApp enquiries, and contact information — ready to connect to your live venue details.
        </p>
      </div>
    </section>

    <section class="surface-cream section-pad-sm">
      <div class="container">
        <div class="vp-grid">
          <div class="vp-card hairline-top">
            <app-icon name="map-pin" [size]="20" />
            <h3>Address</h3>
            <p class="text-muted">
              @for (line of site.addressLines; track line) {
                {{ line }}<br />
              }
            </p>
          </div>
          <div class="vp-card hairline-top">
            <app-icon name="phone" [size]="20" />
            <h3>Phone &amp; Email</h3>
            <p class="text-muted">{{ site.phoneDisplay }}<br />{{ site.email }}</p>
          </div>
          <div class="vp-card hairline-top">
            <app-icon name="clock" [size]="20" />
            <h3>Opening Hours</h3>
            <p class="text-muted">
              @for (slot of site.openingHours; track slot.days) {
                {{ slot.days }}<br />{{ slot.hours }}
              }
            </p>
          </div>
        </div>
      </div>
    </section>

    <app-visit-us />
  `,
  styles: `
    .vp-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(1.5rem, 3vw, 2.5rem);
    }
    .vp-card {
      padding-top: 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.7rem;
      color: var(--color-sage-dark);
    }
    .vp-card h3 { color: var(--color-charcoal); font-size: 1.35rem; }
    .vp-card p { font-size: 0.94rem; line-height: 1.65; }
    @media (max-width: 820px) {
      .vp-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class VisitPage implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly site = inject(DataService).site;

  ngOnInit(): void {
    this.seo.updatePage({
      title: 'Visit Us',
      description: 'Visit Pizza Trevia for artisan sourdough vegetarian pizzas. Check address, hours, and WhatsApp enquiries.',
      path: '/visit-us',
    });
  }
}
