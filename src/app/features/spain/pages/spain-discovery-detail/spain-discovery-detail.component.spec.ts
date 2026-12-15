import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SpainDiscoveryDetailComponent } from './spain-discovery-detail.component';
import { SPAIN_DISCOVERIES } from '../../data/spain-discoveries.data';

describe('SpainDiscoveryDetailComponent', () => {
  const target = SPAIN_DISCOVERIES.find((discovery) => discovery.category === 'food')!;
  let fixture: ComponentFixture<SpainDiscoveryDetailComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();

    const route = {
      paramMap: of(convertToParamMap({ id: target.id })),
      snapshot: { paramMap: convertToParamMap({ id: target.id }) },
    };

    await TestBed.configureTestingModule({
      imports: [SpainDiscoveryDetailComponent],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: route }],
    }).compileComponents();

    fixture = TestBed.createComponent(SpainDiscoveryDetailComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the discovery title and category', () => {
    expect(element.querySelector('h1')?.textContent).toContain(target.title);
    expect(element.textContent).toContain('Food');
  });

  it('should render a gallery from Spain images', () => {
    const sources = Array.from(element.querySelectorAll('img')).map(
      (image) => image.getAttribute('src') ?? '',
    );
    expect(sources.length).toBeGreaterThan(0);
    for (const source of sources) {
      expect(source.startsWith('/images/spain/')).toBe(true);
    }
  });

  it('should link to related destinations', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(`/spain/destinations/${target.relatedDestinationIds[0]}`);
  });

  it('should expose favorite and previous/next controls', () => {
    expect(element.querySelector('.favorite-btn')).toBeTruthy();
    expect(element.querySelectorAll('.disc-nav__link').length).toBeGreaterThan(0);
  });
});
