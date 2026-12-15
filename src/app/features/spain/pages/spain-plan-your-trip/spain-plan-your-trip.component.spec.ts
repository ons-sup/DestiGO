import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SpainPlanYourTripComponent } from './spain-plan-your-trip.component';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';

describe('SpainPlanYourTripComponent', () => {
  let fixture: ComponentFixture<SpainPlanYourTripComponent>;
  let element: HTMLElement;
  let trip: SpainTripPlanService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [SpainPlanYourTripComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    trip = TestBed.inject(SpainTripPlanService);
    fixture = TestBed.createComponent(SpainPlanYourTripComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show an empty saved-items state', () => {
    expect(element.textContent).toContain('Nothing saved yet');
  });

  it('should display saved destinations and experiences', () => {
    trip.addDestination({
      id: 'madrid',
      name: 'Madrid',
      tagline: 'Royal capital',
      heroImage: '/images/spain/destinations/madrid.webp',
    });
    trip.addExperience({
      id: 'tapas-tour-madrid',
      title: 'Tapas Tour in Madrid',
      category: 'food-wine',
      heroImage: '/images/spain/experiences/tapas-tour-madrid.webp',
      description: 'Taste the best tapas in the capital.',
    });
    fixture.detectChanges();

    expect(element.querySelectorAll('.es-saved-card').length).toBe(2);
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/spain/destinations/madrid');
    expect(hrefs).toContain('/spain/experiences/tapas-tour-madrid');
  });

  it('should not touch the existing itinerary storage key when saving items', () => {
    trip.addDestination({
      id: 'madrid',
      name: 'Madrid',
      tagline: 'Royal capital',
      heroImage: '/images/spain/destinations/madrid.webp',
    });

    expect(localStorage.getItem('spain-saved-trip')).not.toBeNull();
    expect(localStorage.getItem('spain-trip-plan')).toBeNull();
  });

  it('should remove a saved item', () => {
    trip.addDestination({
      id: 'madrid',
      name: 'Madrid',
      tagline: 'Royal capital',
      heroImage: '/images/spain/destinations/madrid.webp',
    });
    fixture.detectChanges();

    (element.querySelector('.es-saved-card__actions button') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(trip.totalCount()).toBe(0);
    expect(element.textContent).toContain('Nothing saved yet');
  });

  it('should require confirmation before clearing all saved items', () => {
    trip.addDestination({
      id: 'madrid',
      name: 'Madrid',
      tagline: 'Royal capital',
      heroImage: '/images/spain/destinations/madrid.webp',
    });
    fixture.detectChanges();

    const clearButton = Array.from(element.querySelectorAll('button')).find((button) =>
      button.textContent?.includes('Clear all'),
    ) as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();

    expect(element.querySelector('.es-confirm')).toBeTruthy();
    expect(trip.totalCount()).toBe(1);

    const confirmButton = Array.from(
      element.querySelectorAll('.es-confirm button'),
    ).find((button) => button.textContent?.includes('Yes, clear all')) as HTMLButtonElement;
    confirmButton.click();
    fixture.detectChanges();

    expect(trip.totalCount()).toBe(0);
  });

  it('should keep generating itineraries without saving when asked', () => {
    fixture.componentInstance.days.set(3);
    fixture.componentInstance.selectedDestinations.set(['madrid']);

    fixture.componentInstance.generate(false);
    fixture.detectChanges();

    expect(fixture.componentInstance.itinerary().length).toBe(3);
    expect(element.querySelectorAll('.es-itinerary > li').length).toBe(3);
    expect(localStorage.getItem('spain-trip-plan')).toBeNull();
  });
});
