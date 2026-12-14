import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItalyAboutComponent } from './italy-about.component';

describe('ItalyAboutComponent', () => {
  let fixture: ComponentFixture<ItalyAboutComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItalyAboutComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ItalyAboutComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should create and render the six editorial sections', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(element.querySelectorAll('.about-section').length).toBe(6);
  });

  it('should render practical information', () => {
    expect(element.querySelectorAll('.about-practical__grid div').length).toBe(9);
  });

  it('should link to the Italy portal pages', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/italy/plan-your-trip');
    expect(hrefs).toContain('/italy/destinations');
    expect(hrefs).toContain('/italy/experiences');
  });

  it('should use dedicated Italy images', () => {
    const sources = Array.from(element.querySelectorAll('img')).map(
      (image) => image.getAttribute('src') ?? '',
    );
    expect(sources.length).toBeGreaterThan(0);
    for (const source of sources) {
      expect(source.startsWith('/images/italy/')).toBe(true);
    }
  });
});
