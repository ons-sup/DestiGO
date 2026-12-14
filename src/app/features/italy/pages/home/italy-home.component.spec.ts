import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItalyHomeComponent } from './italy-home.component';

describe('ItalyHomeComponent', () => {
  let fixture: ComponentFixture<ItalyHomeComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItalyHomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ItalyHomeComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function hrefs(): string[] {
    return Array.from(element.querySelectorAll('a')).map(
      (anchor) => anchor.getAttribute('href') ?? '',
    );
  }

  it('should create and render the hero', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(element.querySelector('h1')?.textContent).toContain('Italy, in full color');
  });

  it('should render the six featured destinations with Italy links', () => {
    for (const id of ['rome', 'venice', 'florence', 'milan', 'amalfi', 'cinque-terre']) {
      expect(hrefs()).toContain(`/italy/destinations/${id}`);
    }
  });

  it('should render the four featured experiences with Italy links', () => {
    for (const id of ['food-wine', 'art-culture', 'coast-beaches', 'mountains-lakes']) {
      expect(hrefs()).toContain(`/italy/experiences/${id}`);
    }
  });

  it('should link to the planner and the Italy listings', () => {
    expect(hrefs()).toContain('/italy/plan-your-trip');
    expect(hrefs()).toContain('/italy/destinations');
    expect(hrefs()).toContain('/italy/experiences');
  });

  it('should keep every internal link inside the Italy portal', () => {
    const links = hrefs();
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) {
      expect(href.startsWith('/italy')).toBe(true);
    }
  });

  it('should use the dedicated Italy image assets', () => {
    const sources = Array.from(element.querySelectorAll('img')).map(
      (image) => image.getAttribute('src') ?? '',
    );
    expect(sources.length).toBeGreaterThan(0);
    for (const source of sources) {
      expect(source.startsWith('/images/italy/')).toBe(true);
    }
  });

  it('should render the heritage facts and culture notes', () => {
    expect(element.querySelectorAll('.heritage__stat')).toHaveLength(4);
    expect(element.querySelectorAll('.culture-card')).toHaveLength(4);
  });
});
