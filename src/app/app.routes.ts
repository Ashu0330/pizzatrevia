import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
    title: 'Pizza Trevia — Artisan Sourdough & 100% Pure Vegetarian Pizza',
  },
  {
    path: 'our-story',
    loadComponent: () => import('./pages/our-story/our-story').then((m) => m.OurStory),
    title: 'Our Story — Pizza Trevia',
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu').then((m) => m.MenuPage),
    title: 'Menu — Pizza Trevia',
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery').then((m) => m.GalleryPage),
    title: 'Gallery — Pizza Trevia',
  },
  {
    path: 'visit-us',
    loadComponent: () => import('./pages/visit/visit').then((m) => m.VisitPage),
    title: 'Visit Us — Pizza Trevia',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
