import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-label',
  standalone: true,
  template: `
    <span
      class="eyebrow"
      [class.eyebrow--dark]="tone() === 'dark'"
      [class.eyebrow--tomato]="tone() === 'tomato'"
    >
      {{ text() }}
    </span>
  `,
})
export class SectionLabel {
  readonly text = input.required<string>();
  readonly tone = input<'light' | 'dark' | 'tomato'>('light');
}
