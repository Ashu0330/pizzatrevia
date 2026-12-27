import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'our-story',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'menu',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'gallery',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'visit-us',
    renderMode: RenderMode.Prerender,
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
