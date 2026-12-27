import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { IntroLoader } from './shared/components/intro-loader/intro-loader';
import { BasilCursor } from './shared/components/basil-cursor/basil-cursor';
import { SeoService } from './core/services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, IntroLoader, BasilCursor],
  template: `
    <app-intro-loader />
    <app-basil-cursor />
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <app-navbar />
    <main id="main-content">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    :host { display: flex; flex-direction: column; min-height: 100dvh; }
    main { flex: 1 0 auto; }
  `,
})
export class App implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.injectRestaurantSchema();
  }
}
