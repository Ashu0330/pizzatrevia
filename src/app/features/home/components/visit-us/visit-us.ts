import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../../core/services/data.service';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-visit-us',
  standalone: true,
  imports: [FormsModule, RouterLink, SectionLabel, Icon],
  template: `
    <section id="visit" class="visit surface-charcoal section-pad" aria-labelledby="visit-heading">
      <div class="container">
        <div class="visit__grid">
          <div class="visit__info" data-reveal>
            <app-section-label text="Visit Pizza Trevia" tone="dark" />
            <h2 id="visit-heading" class="display-h1 visit__title">
              Come<br />
              stay<br />
              <em class="editorial-italic visit__italic">a while.</em>
            </h2>

            <div class="visit__details hairline-top-dark">
              <div class="visit__row hairline-bottom-dark">
                <span class="visit__label">Address</span>
                <span class="visit__val">
                  @for (line of site.addressLines; track line) {
                    {{ line }}<br />
                  }
                </span>
              </div>
              <div class="visit__row hairline-bottom-dark">
                <span class="visit__label">Phone</span>
                <span class="visit__val">{{ site.phoneDisplay }}</span>
              </div>
              <div class="visit__row hairline-bottom-dark">
                <span class="visit__label">Hours</span>
                <span class="visit__val">
                  @for (slot of site.openingHours; track slot.days) {
                    {{ slot.days }} · {{ slot.hours }}
                  }
                </span>
              </div>
            </div>

            <div class="visit__actions">
              @if (site.googleMapsUrl) {
                <a
                  [href]="site.googleMapsUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--outline-light"
                >
                  <app-icon name="map-pin" [size]="16" />
                  Directions
                </a>
              } @else {
                <a routerLink="/visit-us" class="btn btn--outline-light">
                  <app-icon name="map-pin" [size]="16" />
                  Location Details
                </a>
              }
              <a routerLink="/menu" class="btn btn--primary">
                Explore Menu
              </a>
            </div>
            @if (!site.businessDetailsConfirmed) {
              <p class="visit__placeholder">
                Contact, address, hours, and WhatsApp number are placeholders until verified details are configured.
              </p>
            }
          </div>

          <!-- Editorial underline-only WhatsApp enquiry form -->
          <form class="visit__form" (ngSubmit)="submitEnquiry()" #enquiryForm="ngForm" data-reveal>
            <p class="visit__form-title">Send a Table or Order Enquiry</p>
            <p class="visit__form-sub text-cream-muted">
              Prepares a pre-filled WhatsApp message once your restaurant WhatsApp number is configured in <code>site.config.ts</code>.
            </p>

            <div class="editorial-field">
              <label for="v-name">Your Name</label>
              <input id="v-name" name="name" type="text" autocomplete="name" [(ngModel)]="name" placeholder="Enter your name" required />
            </div>

            <div class="visit__form-pair">
              <div class="editorial-field">
                <label for="v-guests">Guests</label>
                <select id="v-guests" name="guests" [(ngModel)]="guests">
                  <option value="2">2 Guests</option>
                  <option value="3-4">3–4 Guests</option>
                  <option value="5-6">5–6 Guests</option>
                  <option value="6+">6+ Guests</option>
                  <option value="takeaway">Takeaway / Order</option>
                </select>
              </div>
              <div class="editorial-field">
                <label for="v-date">Preferred Date</label>
                <input id="v-date" name="date" type="date" [(ngModel)]="date" />
              </div>
            </div>

            <div class="editorial-field">
              <label for="v-note">A Note, If You Like</label>
              <textarea
                id="v-note"
                name="note"
                rows="2"
                [(ngModel)]="note"
                placeholder="Preferred time, celebration, or pizza question"
              ></textarea>
            </div>

            <button type="submit" class="btn btn--ivory visit__submit">
              <app-icon name="message-circle" [size]="16" />
              Prepare WhatsApp Enquiry
            </button>

            @if (feedback()) {
              <p class="visit__feedback" role="status">{{ feedback() }}</p>
            }
          </form>
        </div>
      </div>
    </section>
  `,
  styles: `
    .visit__grid {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      gap: clamp(3rem, 6vw, 6rem);
      align-items: start;
    }
    .visit__info { display: flex; flex-direction: column; align-items: flex-start; gap: 1.5rem; }
    .visit__title { color: var(--color-cream); }
    .visit__italic { color: #E7BA85; }
    .visit__details { width: 100%; max-width: 480px; margin-top: 0.5rem; }
    .visit__row {
      display: grid;
      grid-template-columns: 105px 1fr;
      gap: 1rem;
      padding-block: 0.95rem;
      font-size: 0.9rem;
    }
    .visit__label {
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--color-cream-muted);
      padding-top: 0.15rem;
    }
    .visit__val { color: var(--color-cream-soft); line-height: 1.55; }
    .visit__actions { display: flex; flex-wrap: wrap; gap: 0.85rem; }
    .visit__placeholder { font-size: 0.78rem; color: var(--color-cream-muted); font-style: italic; max-width: 42ch; }
    .visit__form {
      display: flex;
      flex-direction: column;
      gap: 1.55rem;
      padding-top: 1.5rem;
    }
    .visit__form-title {
      font-family: var(--font-display);
      font-size: clamp(1.45rem, 1.2rem + 0.8vw, 1.9rem);
      color: var(--color-cream);
    }
    .visit__form-sub { font-size: 0.86rem; line-height: 1.6; }
    .visit__form-sub code { color: #E7BA85; font-size: 0.85em; }
    .visit__form-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
    .visit__submit { align-self: flex-start; margin-top: 0.4rem; }
    .visit__feedback {
      font-size: 0.85rem;
      color: #E7BA85;
      border-left: 2px solid var(--color-ochre);
      padding-left: 0.85rem;
      line-height: 1.55;
    }
    @media (max-width: 900px) {
      .visit__grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 520px) {
      .visit__form-pair { grid-template-columns: 1fr; }
      .visit__submit { width: 100%; }
    }
  `,
  host: { style: 'display: block; background-color: var(--color-charcoal);' },
})
export class VisitUs {
  private readonly data = inject(DataService);
  protected readonly site = this.data.site;

  protected name = '';
  protected guests = '2';
  protected date = '';
  protected note = '';
  protected readonly feedback = signal('');

  protected submitEnquiry(): void {
    const trimmedName = this.name.trim();
    if (!trimmedName) {
      this.feedback.set('Please enter your name to prepare the enquiry message.');
      return;
    }
    const msg = [
      `Hello ${this.site.brandName}!`,
      `Name: ${trimmedName}`,
      `Guests / Type: ${this.guests}`,
      this.date ? `Preferred Date: ${this.date}` : '',
      this.note.trim() ? `Note: ${this.note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = this.data.buildWhatsAppUrl(msg);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      this.feedback.set('Opening WhatsApp with your pre-filled enquiry.');
    } else {
      this.feedback.set(
        `Demo preview ready (WhatsApp number not yet configured): "${msg.replace(/\n/g, ' · ')}"`,
      );
    }
  }
}
