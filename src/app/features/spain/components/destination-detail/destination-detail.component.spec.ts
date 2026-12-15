import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { DestinationDetailComponent } from './destination-detail.component';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';

describe('Spain DestinationDetailComponent', () => {
  let fixture: ComponentFixture<DestinationDetailComponent>;
  let element: HTMLElement;
  let trip: SpainTripPlanService;

  beforeEach(async () => {
    localStorage.clear();

    const route = {
      paramMap: of(convertToParamMap({ id: 'madrid' })),
      snapshot: { paramMap: convertToParamMap({ id: 'madrid' }) },
    };

    await TestBed.configureTestingModule({
      imports: [DestinationDetailComponent],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: route }],
    }).compileComponents();

    trip = TestBed.inject(SpainTripPlanService);
    fixture = TestBed.createComponent(DestinationDetailComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should render the selected destination', () => {
    expect(element.textContent).toContain('Madrid');
  });

  it('should add the destination to the trip exactly once', () => {
    const addButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Add to My Trip'),
    ) as HTMLButtonElement;
    addButton.click();
    fixture.detectChanges();

    expect(trip.isDestinationInTrip('madrid')).toBe(true);
    expect(trip.destinationCount()).toBe(1);

    const addedButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Added to My Trip'),
    ) as HTMLButtonElement;
    addedButton.click();
    fixture.detectChanges();

    expect(trip.destinationCount()).toBe(1);
  });

  it('should render destination-specific things to do', () => {
    const section = element.querySelector('section[aria-labelledby="things-to-do-title"]');
    expect(section).toBeTruthy();
    expect(section?.querySelectorAll('li').length).toBe(4);
  });

  it('should render related destination cards', () => {
    const section = element.querySelector(
      'section[aria-labelledby="related-destinations-title"]',
    );
    expect(section).toBeTruthy();
    const hrefs = Array.from(section?.querySelectorAll('a') ?? []).map((a) =>
      a.getAttribute('href'),
    );
    expect(hrefs.length).toBe(3);
    expect(hrefs.every((href) => href?.startsWith('/spain/destinations/'))).toBe(true);
  });

  it('should link to the Spain planner', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/spain/plan-your-trip');
  });
});
