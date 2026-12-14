import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'turkey',
    loadChildren: () => import('./features/turkey/turkey.routes').then((m) => m.TURKEY_ROUTES),
  },
  {
    path: 'spain',
    loadChildren: () => import('./features/spain/spain.routes').then((m) => m.SPAIN_ROUTES),
  },
  {
    path: 'spain-old',
    redirectTo: '/spain',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'italy',
    loadChildren: () => import('./features/italy/italy.routes').then((m) => m.ITALY_ROUTES),
  },
  { path: 'destinations', redirectTo: 'italy/destinations', pathMatch: 'full' },
  { path: 'destination', redirectTo: 'italy/destinations', pathMatch: 'full' },
  { path: 'destination/:id', redirectTo: 'italy/destinations/:id', pathMatch: 'full' },
  { path: 'experiences', redirectTo: 'italy/experiences', pathMatch: 'full' },
  { path: 'about', redirectTo: 'italy/about', pathMatch: 'full' },
  { path: 'favorites', redirectTo: 'italy/favorites', pathMatch: 'full' },
  { path: 'plan-your-trip', redirectTo: 'italy/plan-your-trip', pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
