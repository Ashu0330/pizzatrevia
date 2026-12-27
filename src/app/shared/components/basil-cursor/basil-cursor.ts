import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const FLECK_COLORS = ['#5C7A67', '#6F8A70', '#C4833F', '#C8442B'];

/**
 * Original Pizza Trevia cursor-following sweet basil leaf (desktop fine-pointer only).
 * - Velocity-reactive tilt & gentle breathing sway via requestAnimationFrame
 * - Sage Basil Green (#5C7A67) default → shifts to Brick Oven Tomato Red (#C8442B) on links/buttons
 * - Spawns 4 tiny basil/ochre/tomato herb flecks on click via Web Animations API
 * - Restores native cursor over inputs, textareas, selects, and open modal dialogs
 * - Zero external dependencies; completely disabled on touch devices & reduced-motion.
 */
@Component({
  selector: 'app-basil-cursor',
  standalone: true,
  template: `
    <div class="pt-cursor-layer" #layer aria-hidden="true">
      <div class="pt-cursor-leaf" #leaf>
        <svg viewBox="0 0 28 24" width="26" height="22" fill="none">
          <path
            d="M3 20 C4 8, 14 2, 26 3 C23 14, 15 21, 3 20 Z"
            fill="currentColor"
          />
          <path
            d="M4 19 C10 14, 17 8, 24 4"
            stroke="rgba(250,246,240,0.68)"
            stroke-width="1.2"
            stroke-linecap="round"
          />
          <path
            d="M11 13 L11 8 M15 10 L19 10 M11 14 L15 15"
            stroke="rgba(250,246,240,0.42)"
            stroke-width="0.9"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>
  `,
  styles: `
    .pt-cursor-layer {
      position: fixed;
      inset: 0;
      z-index: 950;
      pointer-events: none;
      overflow: hidden;
      opacity: 0;
      transition: opacity 0.22s ease;
    }
    :host-context(html.pt-cursor-on) .pt-cursor-layer {
      opacity: 1;
    }
    :host-context(html.pt-cursor-native) .pt-cursor-layer {
      opacity: 0;
    }
    .pt-cursor-leaf {
      position: fixed;
      top: 0;
      left: 0;
      width: 26px;
      height: 22px;
      margin-left: -4px;
      margin-top: -18px;
      transform-origin: 18% 82%;
      color: var(--color-sage);
      will-change: transform, color;
      filter:
        drop-shadow(0 0 0.85px rgba(250, 246, 240, 0.94))
        drop-shadow(0 2px 4px rgba(35, 35, 33, 0.34));
      transition: color 0.2s ease;
    }
    .pt-cursor-leaf.is-hot {
      color: #D99646;
      filter:
        drop-shadow(0 0 1px rgba(250, 246, 240, 0.96))
        drop-shadow(0 2px 5px rgba(35, 35, 33, 0.48));
    }
    :host ::ng-deep .pt-cursor-fleck {
      position: fixed;
      top: 0;
      left: 0;
      width: 7px;
      height: 9px;
      clip-path: polygon(50% 0, 100% 45%, 50% 100%, 0 45%);
      pointer-events: none;
      will-change: transform, opacity;
    }
    @media (pointer: coarse), (prefers-reduced-motion: reduce) {
      .pt-cursor-layer { display: none !important; }
    }
  `,
})
export class BasilCursor {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);
  private readonly layerRef = viewChild.required<ElementRef<HTMLElement>>('layer');
  private readonly leafRef = viewChild.required<ElementRef<HTMLElement>>('leaf');

  constructor() {
    afterNextRender(() => {
      if (!this.isBrowser) return;
      if (typeof window.matchMedia !== 'function') return;
      const fine = window.matchMedia('(pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!fine || reduced) return;

      const root = document.documentElement;
      const layer = this.layerRef().nativeElement;
      const leaf = this.leafRef().nativeElement;

      let px = -100;
      let py = -100;
      let prevX = -100;
      let velTilt = 0;
      let smoothTilt = 0;
      let scale = 1;
      let targetScale = 1;
      let active = false;
      let rafId = 0;

      const isFormOrDialog = (target: EventTarget | null): boolean => {
        if (!(target instanceof Element)) return false;
        return !!target.closest('input, textarea, select, [role="dialog"], [contenteditable="true"]');
      };

      const isInteractive = (target: EventTarget | null): boolean => {
        if (!(target instanceof Element)) return false;
        return !!target.closest('a, button, summary, label, [role="tab"], [data-cursor]');
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        if (!active) {
          active = true;
          root.classList.add('pt-cursor-on');
          prevX = e.clientX;
        }
        px = e.clientX;
        py = e.clientY;
        const dx = px - prevX;
        prevX = px;
        velTilt = Math.max(-18, Math.min(18, velTilt + dx * 0.65));

        const nativeNeeded = isFormOrDialog(e.target);
        root.classList.toggle('pt-cursor-native', nativeNeeded);

        const hot = !nativeNeeded && isInteractive(e.target);
        leaf.classList.toggle('is-hot', hot);
        targetScale = hot ? 1.22 : 1;
      };

      const onDown = (e: PointerEvent) => {
        if (e.pointerType === 'touch' || isFormOrDialog(e.target)) return;
        targetScale = 0.84;
        this.spawnFlecks(layer, e.clientX, e.clientY);
      };

      const onUp = (e: PointerEvent) => {
        if (e.pointerType === 'touch') return;
        targetScale = isInteractive(e.target) ? 1.22 : 1;
      };

      const onLeave = () => {
        active = false;
        root.classList.remove('pt-cursor-on', 'pt-cursor-native');
      };

      const tick = (t: number) => {
        velTilt *= 0.85;
        smoothTilt += (velTilt - smoothTilt) * 0.14;
        scale += (targetScale - scale) * 0.22;
        const idle = Math.sin(t / 760) * 4.5;
        const rot = -12 + smoothTilt + idle;
        leaf.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        rafId = requestAnimationFrame(tick);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointerup', onUp, { passive: true });
      document.addEventListener('pointerleave', onLeave, { passive: true });
      rafId = requestAnimationFrame(tick);

      this.destroyRef.onDestroy(() => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointerleave', onLeave);
        root.classList.remove('pt-cursor-on', 'pt-cursor-native');
      });
    });
  }

  private spawnFlecks(container: HTMLElement, x: number, y: number): void {
    const count = 4;
    for (let i = 0; i < count; i++) {
      const fleck = document.createElement('span');
      fleck.className = 'pt-cursor-fleck';
      fleck.style.left = `${x + 6}px`;
      fleck.style.top = `${y + 4}px`;
      fleck.style.backgroundColor = FLECK_COLORS[Math.floor(Math.random() * FLECK_COLORS.length)];
      container.appendChild(fleck);

      const driftX = (Math.random() - 0.5) * 76;
      const dropY = 60 + Math.random() * 55;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (170 + Math.random() * 200);
      const dur = 760 + Math.random() * 380;

      const anim = fleck.animate(
        [
          { transform: 'translate3d(0, 0, 0) rotate(0deg) scale(0.6)', opacity: 0 },
          { transform: `translate3d(${driftX * 0.25}px, ${dropY * 0.14}px, 0) rotate(${spin * 0.25}deg) scale(1)`, opacity: 1, offset: 0.2 },
          { transform: `translate3d(${driftX}px, ${dropY}px, 0) rotate(${spin}deg) scale(0.85)`, opacity: 0 },
        ],
        { duration: dur, easing: 'cubic-bezier(0.25, 0.6, 0.4, 1)', fill: 'forwards' },
      );
      anim.onfinish = () => fleck.remove();
    }
  }
}
