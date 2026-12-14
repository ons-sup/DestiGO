import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { HeaderComponent } from '../../layout/header/header.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { CountryService } from '../../core/services/country.service';
import { ItalyMobileNavComponent } from './components/mobile-nav/italy-mobile-nav.component';

@Component({
  selector: 'app-italy',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ItalyMobileNavComponent],
  host: { '[class.is-home]': 'isHome()' },
  template: `
    <header>
      <app-header countryName="italy" flag="🇮🇹" />
    </header>
    <app-italy-mobile-nav />
    <router-outlet />
    <app-footer />
  `,
  styles: [
    `
      :host {
        display: block;
      }

      :host ::ng-deep router-outlet + * {
        animation: italy-page-in 300ms ease both;
      }

      @keyframes italy-page-in {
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
        animation: italy-hero-in 520ms ease both;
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

      @keyframes italy-hero-in {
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
        background: #fffdf8;
        border-bottom: 1px solid #e6dccb;
        box-shadow: 0 6px 18px -16px rgba(28, 42, 34, 0.55);
        z-index: 30;
      }

      :host ::ng-deep app-header .top-bar .logo,
      :host ::ng-deep app-header .top-bar .bar a,
      :host ::ng-deep app-header .top-bar .icon,
      :host ::ng-deep app-header .top-bar .favorite-icon {
        color: #1c2a22;
      }

      :host ::ng-deep app-header .top-bar .bar a::after {
        background: #b3262e;
      }

      :host ::ng-deep app-header .top-bar .bar a:hover,
      :host ::ng-deep app-header .top-bar .bar a.active {
        color: #0b6b3a;
      }

      :host ::ng-deep app-header .top-bar .favorite-badge {
        background: #b3262e;
        box-shadow: none;
      }

      /* Home: transparent over the hero, with a subtle scrim for white text. */
      :host(.is-home) ::ng-deep app-header .top-bar {
        position: absolute;
        top: 0;
        padding: 25px 70px;
        background: linear-gradient(180deg, rgba(9, 22, 15, 0.55), rgba(9, 22, 15, 0));
        border-bottom: 0;
        box-shadow: none;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .logo,
      :host(.is-home) ::ng-deep app-header .top-bar .bar a,
      :host(.is-home) ::ng-deep app-header .top-bar .icon,
      :host(.is-home) ::ng-deep app-header .top-bar .favorite-icon {
        color: #fff8e8;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .bar a::after {
        background: #e9c97e;
      }

      :host(.is-home) ::ng-deep app-header .top-bar .bar a:hover,
      :host(.is-home) ::ng-deep app-header .top-bar .bar a.active {
        color: #e9c97e;
      }

      /* Mobile: always solid and readable; the mobile nav sits below it. */
      @media (max-width: 768px) {
        :host ::ng-deep app-header .top-bar,
        :host(.is-home) ::ng-deep app-header .top-bar {
          position: relative;
          top: auto;
          padding: 12px 18px;
          background: #fffdf8;
          border-bottom: 1px solid #e6dccb;
          box-shadow: 0 6px 18px -16px rgba(28, 42, 34, 0.55);
        }

        :host ::ng-deep app-header .top-bar .logo,
        :host ::ng-deep app-header .top-bar .bar a,
        :host ::ng-deep app-header .top-bar .icon,
        :host ::ng-deep app-header .top-bar .favorite-icon,
        :host(.is-home) ::ng-deep app-header .top-bar .logo,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a,
        :host(.is-home) ::ng-deep app-header .top-bar .icon,
        :host(.is-home) ::ng-deep app-header .top-bar .favorite-icon {
          color: #1c2a22;
        }

        :host ::ng-deep app-header .top-bar .bar a:hover,
        :host ::ng-deep app-header .top-bar .bar a.active,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a:hover,
        :host(.is-home) ::ng-deep app-header .top-bar .bar a.active {
          color: #0b6b3a;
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
export class ItalyComponent {
  private readonly countryService = inject(CountryService);
  private readonly router = inject(Router);

  readonly isHome = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(
        (event) =>
          event.urlAfterRedirects === '/italy' || event.urlAfterRedirects === '/italy/',
      ),
      startWith(this.router.url === '/italy' || this.router.url === '/italy/'),
    ),
    {
      initialValue: this.router.url === '/italy' || this.router.url === '/italy/',
    },
  );

  constructor() {
    this.countryService.setCountry('italy');
  }
}
