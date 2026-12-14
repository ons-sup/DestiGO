import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { ItalyTripPlanService } from './italy-trip-plan.service';

const STORAGE_KEY = 'italy-trip-plan';

const DESTINATION = {
  id: 'rome',
  name: 'Rome',
  tagline: 'The Eternal City',
  heroImage: '/assets/images/Rome.jfif',
};

const EXPERIENCE = {
  id: 'food-wine',
  title: 'Food & Wine',
  category: 'food-wine',
  heroImage: '/assets/images/food.png',
  description: 'Italy’s culinary heritage.',
};

function createStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: vi.fn((key: string) => data.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
      data.set(key, value);
    }),
    removeItem: vi.fn((key: string) => {
      data.delete(key);
    }),
    clear: vi.fn(() => data.clear()),
  };
}

function injectService(platform: string): ItalyTripPlanService {
  TestBed.configureTestingModule({
    providers: [ItalyTripPlanService, { provide: PLATFORM_ID, useValue: platform }],
  });
  return TestBed.inject(ItalyTripPlanService);
}

describe('ItalyTripPlanService', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
  });

  it('should initialize empty when nothing is stored', () => {
    vi.stubGlobal('localStorage', createStorage());
    const service = injectService('browser');

    expect(service.destinations()).toEqual([]);
    expect(service.experiences()).toEqual([]);
    expect(service.totalCount()).toBe(0);
  });

  it('should add and remove destinations and experiences', () => {
    vi.stubGlobal('localStorage', createStorage());
    const service = injectService('browser');

    service.addDestination(DESTINATION);
    service.addExperience(EXPERIENCE);

    expect(service.destinations()).toEqual([DESTINATION]);
    expect(service.experiences()).toEqual([EXPERIENCE]);
    expect(service.isDestinationInTrip('rome')).toBe(true);
    expect(service.isExperienceInTrip('food-wine')).toBe(true);
    expect(service.destinationCount()).toBe(1);
    expect(service.experienceCount()).toBe(1);
    expect(service.totalCount()).toBe(2);

    service.removeDestination('rome');
    service.removeExperience('food-wine');

    expect(service.destinations()).toEqual([]);
    expect(service.experiences()).toEqual([]);
    expect(service.isDestinationInTrip('rome')).toBe(false);
    expect(service.isExperienceInTrip('food-wine')).toBe(false);
  });

  it('should prevent duplicates by item id', () => {
    vi.stubGlobal('localStorage', createStorage());
    const service = injectService('browser');

    service.addDestination(DESTINATION);
    service.addDestination({ ...DESTINATION, name: 'Rome duplicate' });
    service.addExperience(EXPERIENCE);
    service.addExperience({ ...EXPERIENCE, title: 'Food duplicate' });

    expect(service.destinations()).toHaveLength(1);
    expect(service.destinations()[0].name).toBe('Rome');
    expect(service.experiences()).toHaveLength(1);
    expect(service.experiences()[0].title).toBe('Food & Wine');
  });

  it('should persist changes to localStorage', () => {
    const storage = createStorage();
    vi.stubGlobal('localStorage', storage);
    const service = injectService('browser');

    service.addDestination(DESTINATION);
    service.addExperience(EXPERIENCE);

    expect(storage.setItem).toHaveBeenCalled();
    const saved = JSON.parse(storage.setItem.mock.calls.at(-1)?.[1] as string) as {
      destinations: unknown[];
      experiences: unknown[];
    };
    expect(saved.destinations).toEqual([DESTINATION]);
    expect(saved.experiences).toEqual([EXPERIENCE]);

    service.removeDestination('rome');
    const afterRemoval = JSON.parse(storage.setItem.mock.calls.at(-1)?.[1] as string) as {
      destinations: unknown[];
    };
    expect(afterRemoval.destinations).toEqual([]);
  });

  it('should restore saved data from localStorage', () => {
    vi.stubGlobal(
      'localStorage',
      createStorage({
        [STORAGE_KEY]: JSON.stringify({
          destinations: [DESTINATION],
          experiences: [EXPERIENCE],
        }),
      }),
    );
    const service = injectService('browser');

    expect(service.destinations()).toEqual([DESTINATION]);
    expect(service.experiences()).toEqual([EXPERIENCE]);
    expect(service.totalCount()).toBe(2);
  });

  it('should handle malformed JSON safely and clear the stored key', () => {
    const storage = createStorage({ [STORAGE_KEY]: '{not valid json' });
    vi.stubGlobal('localStorage', storage);
    const service = injectService('browser');

    expect(service.destinations()).toEqual([]);
    expect(service.experiences()).toEqual([]);
    expect(storage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
  });

  it('should ignore invalid stored structures and duplicate stored ids', () => {
    vi.stubGlobal(
      'localStorage',
      createStorage({
        [STORAGE_KEY]: JSON.stringify({
          destinations: [
            null,
            { id: 'rome' },
            DESTINATION,
            { ...DESTINATION, name: 'Duplicate Rome' },
          ],
          experiences: 'not-an-array',
        }),
      }),
    );
    const service = injectService('browser');

    expect(service.destinations()).toEqual([DESTINATION]);
    expect(service.experiences()).toEqual([]);
  });

  it('should reject a stored plan whose root is not an object', () => {
    const storage = createStorage({ [STORAGE_KEY]: JSON.stringify([]) });
    vi.stubGlobal('localStorage', storage);
    const service = injectService('browser');

    expect(service.totalCount()).toBe(0);
    expect(storage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
  });

  it('should not access localStorage during server-side rendering', () => {
    const storage = createStorage();
    vi.stubGlobal('localStorage', storage);
    const service = injectService('server');

    service.addDestination(DESTINATION);
    service.addExperience(EXPERIENCE);

    expect(service.totalCount()).toBe(2);
    expect(storage.getItem).not.toHaveBeenCalled();
    expect(storage.setItem).not.toHaveBeenCalled();
  });
});
