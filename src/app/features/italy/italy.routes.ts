import { Routes } from '@angular/router';
import { ItalyComponent } from './italy.component';

export const ITALY_ROUTES: Routes = [
  {
    path: '',
    component: ItalyComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/italy-home.component').then((m) => m.ItalyHomeComponent),
      },
      {
        path: 'destinations',
        loadComponent: () =>
          import('./pages/destinations/italy-destinations.component').then(
            (m) => m.ItalyDestinationsComponent,
          ),
      },
      {
        path: 'destinations/:id',
        loadComponent: () =>
          import('./components/destination-detail/destination-detail.component').then(
            (m) => m.DestinationDetailComponent,
          ),
      },
      {
        path: 'experiences',
        loadComponent: () =>
          import('./pages/experiences/italy-experiences.component').then(
            (m) => m.ItalyExperiencesComponent,
          ),
      },
      {
        path: 'experiences/:id',
        loadComponent: () =>
          import('./components/experience-detail/experience-detail.component').then(
            (m) => m.ExperienceDetailComponent,
          ),
      },
      {
        path: 'plan-your-trip',
        loadComponent: () =>
          import('./pages/plan-your-trip/italy-plan-your-trip.component').then(
            (m) => m.ItalyPlanYourTripComponent,
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about/italy-about.component').then((m) => m.ItalyAboutComponent),
      },
      {
        path: 'favorites',
        loadComponent: () =>
          import('./pages/favorites/italy-favorites.component').then(
            (m) => m.ItalyFavoritesComponent,
          ),
      },
    ],
  },
];
