import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageHeroComponent } from './page-hero.component';

describe('PageHeroComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHeroComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should keep the default presentation when no variant is set', () => {
    const fixture = TestBed.createComponent(PageHeroComponent);
    fixture.componentRef.setInput('title', 'Destinations');
    fixture.detectChanges();

    const hero = fixture.nativeElement.querySelector('.tr-hero') as HTMLElement;
    expect(hero.classList.contains('tr-hero--immersive')).toBe(false);
    expect(fixture.nativeElement.querySelector('.tr-hero__frame')).toBeNull();
    expect(fixture.nativeElement.querySelector('.tr-hero__cta')).toBeNull();
  });

  it('should apply an immersive variant with a working CTA', () => {
    const fixture = TestBed.createComponent(PageHeroComponent);
    fixture.componentRef.setInput('title', 'Live the ');
    fixture.componentRef.setInput('variant', 'coast');
    fixture.componentRef.setInput('ctaText', 'Plan a Spain trip');
    fixture.componentRef.setInput('ctaRoute', '/spain/plan-your-trip');
    fixture.detectChanges();

    const hero = fixture.nativeElement.querySelector('.tr-hero') as HTMLElement;
    expect(hero.classList.contains('tr-hero--immersive')).toBe(true);
    expect(hero.classList.contains('tr-hero--coast')).toBe(true);
    expect(fixture.nativeElement.querySelector('.tr-hero__frame')).toBeTruthy();

    const cta = fixture.nativeElement.querySelector('.tr-hero__cta') as HTMLAnchorElement;
    expect(cta.getAttribute('href')).toBe('/spain/plan-your-trip');
  });
});
