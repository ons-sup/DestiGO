import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItalyPlanYourTripComponent } from './italy-plan-your-trip.component';
import { ItalyTripPlanService } from '../../core/services/italy-trip-plan.service';

describe('ItalyPlanYourTripComponent', () => {
  let fixture: ComponentFixture<ItalyPlanYourTripComponent>;
  let service: ItalyTripPlanService;

  beforeEach(async () => {
    vi.stubGlobal('localStorage', {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    });

    await TestBed.configureTestingModule({
      imports: [ItalyPlanYourTripComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    service = TestBed.inject(ItalyTripPlanService);
    fixture = TestBed.createComponent(ItalyPlanYourTripComponent);
  });

  it('should show the empty state when nothing is saved', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Your trip plan is empty');
    expect(fixture.nativeElement.querySelectorAll('.trip-card')).toHaveLength(0);
  });

  it('should display saved destinations and experiences', () => {
    service.addDestination({
      id: 'rome',
      name: 'Rome',
      tagline: 'The Eternal City',
      heroImage: '/assets/images/Rome.jfif',
    });
    service.addExperience({
      id: 'food-wine',
      title: 'Food & Wine',
      category: 'food-wine',
      heroImage: '/assets/images/food.png',
      description: 'Italy’s culinary heritage.',
    });
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Rome');
    expect(text).toContain('Food & Wine');
    expect(fixture.nativeElement.querySelectorAll('.trip-card')).toHaveLength(2);
    expect(fixture.nativeElement.querySelector('a[href="/italy/destinations/rome"]')).toBeTruthy();
    expect(
      fixture.nativeElement.querySelector('a[href="/italy/experiences/food-wine"]'),
    ).toBeTruthy();
  });

  it('should remove an item when its remove button is clicked', () => {
    service.addDestination({
      id: 'rome',
      name: 'Rome',
      tagline: 'The Eternal City',
      heroImage: '/assets/images/Rome.jfif',
    });
    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector(
      '.trip-card__remove',
    ) as HTMLButtonElement;
    removeButton.click();
    fixture.detectChanges();

    expect(service.totalCount()).toBe(0);
    expect(fixture.nativeElement.textContent).toContain('Your trip plan is empty');
  });

  it('should generate a day-by-day itinerary from the selected inputs', () => {
    fixture.detectChanges();

    const daysInput = fixture.nativeElement.querySelector('#trip-days') as HTMLInputElement;
    daysInput.value = '3';
    daysInput.dispatchEvent(new Event('input'));

    const romeChip = Array.from(
      fixture.nativeElement.querySelectorAll('.chip') as NodeListOf<HTMLLabelElement>,
    ).find((chip) => chip.textContent?.includes('Rome')) as HTMLLabelElement;
    const romeCheckbox = romeChip.querySelector('input') as HTMLInputElement;
    romeCheckbox.click();

    const form = fixture.nativeElement.querySelector('.planner-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.itinerary-day')).toHaveLength(3);
    expect(fixture.nativeElement.textContent).toContain('Day 1 · Rome');
    expect(fixture.nativeElement.textContent).toContain('Lunch idea');
  });

  it('should validate the itinerary form before generating', () => {
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('.planner-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.planner-error')?.textContent).toContain(
      'Select at least one destination',
    );
    expect(fixture.nativeElement.querySelectorAll('.itinerary-day')).toHaveLength(0);
  });

  it('should ask for confirmation before clearing all saved items', () => {
    service.addDestination({
      id: 'rome',
      name: 'Rome',
      tagline: 'The Eternal City',
      heroImage: '/assets/images/Rome.jfif',
    });
    fixture.detectChanges();

    const clearButton = Array.from(
      fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>,
    ).find((button) => button.textContent?.includes('Clear all')) as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.confirm')).toBeTruthy();
    expect(service.totalCount()).toBe(1);

    const confirmButton = Array.from(
      fixture.nativeElement.querySelectorAll(
        '.confirm button',
      ) as NodeListOf<HTMLButtonElement>,
    ).find((button) => button.textContent?.includes('Yes, clear all')) as HTMLButtonElement;
    confirmButton.click();
    fixture.detectChanges();

    expect(service.totalCount()).toBe(0);
    expect(fixture.nativeElement.textContent).toContain('Your trip plan is empty');
  });
});
