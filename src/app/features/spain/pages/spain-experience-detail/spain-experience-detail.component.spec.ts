import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { SpainExperienceDetailComponent } from './spain-experience-detail.component';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';

describe('SpainExperienceDetailComponent', () => {
  let fixture: ComponentFixture<SpainExperienceDetailComponent>;
  let element: HTMLElement;
  let trip: SpainTripPlanService;

  beforeEach(async () => {
    localStorage.clear();

    const route = {
      paramMap: of(convertToParamMap({ id: 'tapas-tour-madrid' })),
      snapshot: { paramMap: convertToParamMap({ id: 'tapas-tour-madrid' }) },
    };

    await TestBed.configureTestingModule({
      imports: [SpainExperienceDetailComponent],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: route }],
    }).compileComponents();

    trip = TestBed.inject(SpainTripPlanService);
    fixture = TestBed.createComponent(SpainExperienceDetailComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the selected experience', () => {
    expect(element.textContent).toContain('Tapas Tour in Madrid');
  });

  it('should add the experience to the trip exactly once', () => {
    const addButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Add to My Trip'),
    ) as HTMLButtonElement;
    addButton.click();
    fixture.detectChanges();

    expect(trip.isExperienceInTrip('tapas-tour-madrid')).toBe(true);
    expect(trip.experienceCount()).toBe(1);

    const addedButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Added to My Trip'),
    ) as HTMLButtonElement;
    addedButton.click();
    fixture.detectChanges();

    expect(trip.experienceCount()).toBe(1);
  });

  it('should link to a related destination and the planner', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/spain/destinations/madrid');
    expect(hrefs).toContain('/spain/plan-your-trip');
  });

  it('should apply the food layout variant for a food experience', () => {
    const article = element.querySelector('.exp-detail') as HTMLElement;
    expect(article.classList.contains('exp-detail--food')).toBe(true);
    expect(article.querySelector('.exp-sections')).toBeTruthy();
  });

  it('should link to related discoveries', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs.some((href) => href?.startsWith('/spain/discover/'))).toBe(true);
  });

  it('should render previous/next navigation', () => {
    expect(element.querySelectorAll('.exp-nav__link').length).toBeGreaterThan(0);
  });
});
