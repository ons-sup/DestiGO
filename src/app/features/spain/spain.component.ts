import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { HeaderComponent } from '../../layout/header/header.component';
import { CountryService } from '../../core/services/country.service';
import { SpainFooterComponent } from './components/site-footer/spain-footer.component';
import { SpainMobileNavComponent } from './components/mobile-nav/spain-mobile-nav.component';

@Component({
  selector: 'app-spain',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SpainFooterComponent, SpainMobileNavComponent],
  host: { '[class.is-home]': 'isHome()' },
  template: `
    <header>
      <app-header countryName="spain" flag="🇪🇸" />
    </header>
    <app-spain-mobile-nav />
    <router-outlet />
    <app-spain-footer />
  `,
  styles: [
    `
      :host {
        display: block;
      }

      :host ::ng-deep router-outlet + * {
        animation: spain-page-in 300ms ease both;
      }

      @keyframes spain-page-in {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      :host ::ng-deep .hero__content > * {
        animation: spain-hero-in 520ms ease both;
      }

      :host ::ng-deep .hero__content > *:nth-child(2) {
        animation-delay: 80ms;
      }

      :host ::ng-deep .hero__content > *:nth-child(3) {
        animation-delay: 160ms;
      }

      :host ::ng-deep .hero__content > *:nth-child(4) {
        animation-delay: 240ms;
      }

      @keyframes spain-hero-in {
        from {
          opacity: 0;
          transform: translateY(14px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      /* Internal pages: solid warm header with dark, readable text. */
      :host ::ng-deep app-header .top-bar {
        position: relative;
        top: auto;
        padding: 14px 5%;
        background: #fffdf9;
        border-bottom: 1px solid #e7e2da;
        box-shadow: 0 6px 18px -16px rgba(26, 26, 26, 0.55);
        z-index: 30;
      }

      :host ::ng-deep app-header .top-bar .logo,
      :host ::ng-deep app-header .top-bar .bar a,
      :host ::ng-deep app-header .top-bar .icon,
      :host ::ng-deep app-header .top-bar .favorite-icon {
        color: #1a1a1a;
      }

      :host ::ng-deep app-header .top-bar .bar a::after {
        background: #c41e3a;
      }

      :host ::ng-deep app-header .top-bar .bar a:hover,
      :host ::ng-deep app-header .top-bar .bar a.active {
        color: #c41e3a;
      }

      :host ::ng-deep app-header .top-bar .favorite-badge {
        background: #c41e3a;
        box-shadow: none;
      }

      /* Home: transparent over the hero, with a subtle scrim for white text. */
      :host(.is-home) ::ng-deep app-header .top-bar {
        position: absolute;
        top: 0;
        padding: 25px 70px;
        background: linear-gradient(180deg, rgba(24, 12, 6, 0.55), rgba(24, 12, 6, 0));
        border-bottom: 0;
        box-shadow: none;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .logo,
      :host(.is-home) ::ng-deep app-header .top-bar .bar a,
      :host(.is-home) ::ng-deep app-header .top-bar .icon,
      :host(.is-home) ::ng-deep app-header .top-bar .favorite-icon {
        color: #fffaf2;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .bar a::after {
        background: #e8b86d;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .bar a:hover,
      :host(.is-home) ::ng-deep app-header .top-bar .bar a.active {
        color: #e8b86d;
      }

      /* Mobile: always solid and readable; the mobile nav sits below it. */
      @media (max-width: 768px) {
        :host ::ng-deep app-header .top-bar,
        :host(.is-home) ::ng-deep app-header .top-bar {
          position: relative;
          top: auto;
          padding: 12px 18px;
          background: #fffdf9;
          border-bottom: 1px solid #e7e2da;
          box-shadow: 0 6px 18px -16px rgba(26, 26, 26, 0.55);
        }

        :host ::ng-deep app-header .top-bar .logo,
        :host ::ng-deep app-header .top-bar .bar a,
        :host ::ng-deep app-header .top-bar .icon,
        :host ::ng-deep app-header .top-bar .favorite-icon,
        :host(.is-home) ::ng-deep app-header .top-bar .logo,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a,
        :host(.is-home) ::ng-deep app-header .top-bar .icon,
        :host(.is-home) ::ng-deep app-header .top-bar .favorite-icon {
          color: #1a1a1a;
        }

        :host ::ng-deep app-header .top-bar .bar a:hover,
        :host ::ng-deep app-header .top-bar .bar a.active,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a:hover,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a.active {
          color: #c41e3a;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        :host ::ng-deep router-outlet + *,
        :host ::ng-deep .hero__content > * {
          animation: none;
        }
      }
    `,
  ],
})
export class SpainComponent {
  private readonly countryService = inject(CountryService);
  private readonly router = inject(Router);

  readonly isHome = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(
        (event) =>
          event.urlAfterRedirects === '/spain' || event.urlAfterRedirects === '/spain/',
      ),
      startWith(this.router.url === '/spain' || this.router.url === '/spain/'),
    ),
    {
      initialValue: this.router.url === '/spain' || this.router.url === '/spain/',
    },
  );

  constructor() {
    this.countryService.setCountry('spain');
  }
}
