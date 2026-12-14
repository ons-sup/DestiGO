import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-italy-mobile-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="mobile-nav" aria-label="Italy mobile navigation">
      <a routerLink="/italy" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
        Home
      </a>
      <a routerLink="/italy/destinations" routerLinkActive="active">Destinations</a>
      <a routerLink="/italy/experiences" routerLinkActive="active">Experiences</a>
      <a routerLink="/italy/plan-your-trip" routerLinkActive="active">Plan</a>
      <a routerLink="/italy/about" routerLinkActive="active">About</a>
      <a routerLink="/italy/favorites" routerLinkActive="active">Favorites ♡</a>
    </nav>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .mobile-nav {
        display: none;
        position: sticky;
        top: 0;
        z-index: 20;
        gap: 0.35rem;
        overflow-x: auto;
        padding: 0.6rem 1rem;
        background: #fffdf8;
        border-block: 1px solid #e6dccb;
        box-shadow: 0 6px 18px -12px rgba(28, 42, 34, 0.5);
        scrollbar-width: none;
      }

      .mobile-nav::-webkit-scrollbar {
        display: none;
      }

      .mobile-nav a {
        flex: 0 0 auto;
        padding: 0.45rem 0.85rem;
        border: 1px solid #e6dccb;
        border-radius: 999px;
        color: #5d6a61;
        font-size: 0.85rem;
        font-weight: 600;
        text-decoration: none;
        transition:
          background-color 200ms ease,
          color 200ms ease;
      }

      .mobile-nav a.active {
        background: #0b6b3a;
        border-color: #0b6b3a;
        color: #fff;
      }

      .mobile-nav a:focus-visible {
        outline: 2px solid #b3262e;
        outline-offset: 2px;
      }

      @media (max-width: 768px) {
        .mobile-nav {
          display: flex;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .mobile-nav a {
          transition: none;
        }
      }
    `,
  ],
})
export class ItalyMobileNavComponent {}
