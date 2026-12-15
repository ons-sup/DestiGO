import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SafeImageComponent } from '../safe-image/safe-image.component';

export type SpainPageHeroVariant =
  | 'default'
  | 'coast'
  | 'road'
  | 'editorial'
  | 'inspiring'
  | 'heritage';

@Component({
  selector: 'app-spain-page-hero',
  standalone: true,
  imports: [SafeImageComponent, RouterLink],
  template: `
    <header
      class="tr-hero"
      [class.tr-hero--immersive]="variant() !== 'default'"
      [class.tr-hero--coast]="variant() === 'coast'"
      [class.tr-hero--road]="variant() === 'road'"
      [class.tr-hero--editorial]="variant() === 'editorial'"
      [class.tr-hero--inspiring]="variant() === 'inspiring'"
      [class.tr-hero--heritage]="variant() === 'heritage'"
    >
      <div class="tr-hero__bg">
        <app-spain-safe-image
          [src]="image()"
          [alt]="imageAlt()"
          [decorative]="!imageAlt()"
        />
      </div>
      <div class="tr-hero__overlay"></div>
      @if (variant() !== 'default') {
        <div class="tr-hero__frame" aria-hidden="true"></div>
      }
      <div class="tr-hero__content">
        <p class="tr-eyebrow reveal-item" style="--item-delay: 40ms">{{ eyebrow() }}</p>
        <h1 class="tr-title reveal-item" style="--item-delay: 120ms">
          {{ title() }}<span class="tr-accent">{{ titleAccent() }}</span>
        </h1>
        <p class="tr-lead reveal-item" style="--item-delay: 200ms">{{ lead() }}</p>
        @if (ctaText() && ctaRoute()) {
          <a class="tr-hero__cta reveal-item" style="--item-delay: 280ms" [routerLink]="ctaRoute()">
            {{ ctaText() }} <span aria-hidden="true">→</span>
          </a>
        }
      </div>
    </header>
  `,
  styleUrl: './page-hero.component.css',
})
export class PageHeroComponent {
  readonly eyebrow = input<string>('');
  readonly title = input<string>('');
  readonly titleAccent = input<string>('');
  readonly lead = input<string>('');
  readonly image = input<string>('');
  readonly imageAlt = input<string>('');
  readonly variant = input<SpainPageHeroVariant>('default');
  readonly ctaText = input<string>('');
  readonly ctaRoute = input<string>('');
}
