import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SpainHomeComponent } from './spain-home.component';

describe('SpainHomeComponent', () => {
  let fixture: ComponentFixture<SpainHomeComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpainHomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SpainHomeComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should create and render the Spain hero', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(element.querySelector('h1')?.textContent).toContain('Spain');
  });

  it('should render the main editorial sections', () => {
    expect(element.querySelectorAll('app-spain-destination-card').length).toBe(3);
    expect(element.querySelectorAll('.experience-mini').length).toBe(3);
    expect(element.querySelectorAll('.culture__card').length).toBe(3);
    expect(element.querySelectorAll('.heritage__stats div').length).toBe(3);
  });

  it('should render region discovery with real links', () => {
    const regionCards = element.querySelectorAll('.regions__card');
    expect(regionCards.length).toBeGreaterThan(0);
    for (const card of Array.from(regionCards)) {
      expect(card.querySelectorAll('a').length).toBeGreaterThan(0);
    }
  });

  it('should use real anchors for interactive home blocks', () => {
    expect(element.querySelector('.experience-mini')?.tagName).toBe('A');
    expect(element.querySelector('.culture__card')?.tagName).toBe('A');
  });

  it('should keep every router link inside the Spain portal', () => {
    const hrefs = Array.from(element.querySelectorAll('a'))
      .map((anchor) => anchor.getAttribute('href') ?? '')
      .filter((href) => href.startsWith('/'));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(href.startsWith('/spain')).toBe(true);
    }
  });

  it('should not use empty image sources', () => {
    const sources = Array.from(element.querySelectorAll('img')).map(
      (image) => image.getAttribute('src') ?? '',
    );
    for (const source of sources) {
      expect(source.length).toBeGreaterThan(0);
    }
  });
});
