# Hero Video Replacement Guide

Place your optimized, **muted, looping** ambient restaurant footage here:

- `pizza-trevia-hero.mp4` (H.264, 1920×1080 or 1280×720, ideally ≤ 6–8 MB, no audio track)
- `pizza-trevia-hero.webm` (VP9/AV1, optional smaller fallback for modern browsers)

Then open `src/app/core/config/site.config.ts` and update:

```ts
heroVideo: {
  mp4: '/assets/video/pizza-trevia-hero.mp4',
  webm: '/assets/video/pizza-trevia-hero.webm',
  poster: '/assets/editorial/hero-sourdough-pizza.jpg', // or your custom still frame
  posterAlt: '...',
}
```

The hero component automatically:
- Renders the poster first for fast LCP.
- Loads video only after browser hydration.
- Keeps audio muted, loops seamlessly, and sets `playsinline`.
- Disables video playback when a visitor has `prefers-reduced-motion: reduce`.
