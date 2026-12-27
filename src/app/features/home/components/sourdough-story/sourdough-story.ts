import { Component, ElementRef, afterNextRender, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { DataService } from '../../../../core/services/data.service';
import { AnimationService } from '../../../../core/services/animation.service';
import { SectionLabel } from '../../../../shared/components/section-label/section-label';

@Component({
  selector: 'app-sourdough-story',
  standalone: true,
  imports: [SectionLabel],
  template: `
    <section class="craft surface-charcoal section-pad" aria-labelledby="craft-heading" #craftRoot>
      <div class="container">
        <div class="craft__header" data-reveal>
          <app-section-label text="The Art of Sourdough" tone="dark" />
          <h2 id="craft-heading" class="display-h2 craft__title">
            Great Pizza Begins<br />
            <em class="editorial-italic craft__italic">Long Before the Oven.</em>
          </h2>
        </div>

        <div class="craft__layout">
          <div class="craft__sticky-col">
            <div class="craft__frame media-frame">
              @for (ch of chapters; track ch.id; let i = $index) {
                <img
                  class="craft__img"
                  [class.is-active]="activeIndex() === i"
                  [src]="ch.image"
                  [alt]="ch.imageAlt"
                  width="800"
                  height="1000"
                  loading="lazy"
                />
              }
              <div class="craft__note">
                <span class="craft__note-step">{{ chapters[activeIndex()].step }} / 0{{ chapters.length }}</span>
                <span>{{ chapters[activeIndex()].imageNote }}</span>
              </div>
            </div>
          </div>

          <div class="craft__chapters">
            @for (ch of chapters; track ch.id; let i = $index) {
              <article
                class="craft__step hairline-top-dark"
                [class.is-active]="activeIndex() === i"
                [attr.data-chapter-index]="i"
                (mouseenter)="activeIndex.set(i)"
                (click)="activeIndex.set(i)"
              >
                <span class="craft__step-num">{{ ch.step }}</span>
                <div class="craft__step-body">
                  <h3 class="craft__step-title">
                    {{ ch.title }}
                    @if (ch.italicWord) {
                      <em class="editorial-italic craft__italic">{{ ch.italicWord }}</em>
                    }
                  </h3>
                  <p class="text-cream-soft craft__step-text">{{ ch.body }}</p>
                </div>
                <figure class="craft__mobile-img media-frame">
                  <img [src]="ch.image" [alt]="ch.imageAlt" loading="lazy" width="800" height="1000" />
                </figure>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .craft__header {
      max-width: 720px;
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
      margin-bottom: clamp(2.5rem, 5vw, 4.5rem);
    }
    .craft__title { color: var(--color-cream); }
    .craft__italic { color: #E7BA85; }
    .craft__layout {
      display: grid;
      grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
      gap: clamp(2.5rem, 5.5vw, 5rem);
      align-items: start;
    }
    .craft__sticky-col {
      position: sticky;
      top: calc(var(--nav-height) + 2rem);
    }
    .craft__frame {
      aspect-ratio: 4 / 5;
      background: var(--color-charcoal-deep);
    }
    .craft__img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0;
      transform: scale(1.04);
      transition: opacity 0.65s var(--ease-editorial), transform 0.9s var(--ease-editorial);
    }
    .craft__img.is-active {
      opacity: 1;
      transform: scale(1);
    }
    .craft__note {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 0.85rem 1.15rem;
      background: linear-gradient(180deg, transparent 0%, rgba(23,23,21,0.88) 100%);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--color-cream-soft);
    }
    .craft__note-step { color: var(--color-ochre); font-weight: 600; }
    .craft__chapters { display: flex; flex-direction: column; }
    .craft__step {
      padding-block: clamp(2.5rem, 5vw, 4.5rem);
      display: grid;
      grid-template-columns: 52px 1fr;
      gap: 1.5rem;
      cursor: pointer;
      opacity: 0.56;
      transition: opacity var(--transition-med);
    }
    .craft__step.is-active,
    .craft__step:hover { opacity: 1; }
    .craft__step-num {
      font-family: var(--font-sans);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      color: var(--color-ochre);
      padding-top: 0.35rem;
    }
    .craft__step-title {
      font-size: clamp(1.75rem, 1.3rem + 1.5vw, 2.5rem);
      color: var(--color-cream);
      margin-bottom: 0.9rem;
    }
    .craft__step-text { max-width: 48ch; line-height: 1.7; }
    .craft__mobile-img { display: none; margin: 1rem 0 0; aspect-ratio: 4 / 3; }
    @media (max-width: 900px) {
      .craft__layout { grid-template-columns: 1fr; }
      .craft__sticky-col { display: none; }
      .craft__step { grid-template-columns: 1fr; opacity: 1; gap: 0.75rem; padding-block: 2rem; }
      .craft__mobile-img { display: block; }
    }
  `,
})
export class SourdoughStory {
  private readonly data = inject(DataService);
  private readonly anim = inject(AnimationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly root = viewChild.required<ElementRef<HTMLElement>>('craftRoot');

  protected readonly chapters = this.data.storyChapters;
  protected readonly activeIndex = signal(0);

  constructor() {
    afterNextRender(() => {
      if (this.anim.isMobileViewport()) return;
      let ctx: { revert: () => void } | undefined;
      this.anim.loadGsap().then((bundle) => {
        if (!bundle) return;
        const { gsap, ScrollTrigger } = bundle;
        const el = this.root().nativeElement;
        ctx = gsap.context(() => {
          const steps = el.querySelectorAll<HTMLElement>('[data-chapter-index]');
          steps.forEach((step) => {
            const idx = Number(step.dataset['chapterIndex']);
            ScrollTrigger.create({
              trigger: step,
              start: 'top 55%',
              end: 'bottom 45%',
              onEnter: () => this.activeIndex.set(idx),
              onEnterBack: () => this.activeIndex.set(idx),
            });
          });
        }, el);
      });
      this.destroyRef.onDestroy(() => ctx?.revert());
    });
  }
}
