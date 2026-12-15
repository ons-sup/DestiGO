import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { SpainTripPlanService } from './spain-trip-plan.service';

const STORAGE_KEY = 'spain-saved-trip';

const DESTINATION = {
  id: 'madrid',
  name: 'Madrid',
  tagline: 'Royal capital',
  heroImage: '/images/spain/destinations/madrid.webp',
};

const EXPERIENCE = {
  id: 'tapas-tour-madrid',
  title: 'Tapas Tour in Madrid',
  category: 'food-wine',
  heroImage: '/images/spain/experiences/tapas-tour-madrid.webp',
  description: 'Taste the best tapas in the capital.',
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

function injectService(platform: string): SpainTripPlanService {
  TestBed.configureTestingModule({
    providers: [SpainTripPlanService, { provide: PLATFORM_ID, useValue: platform }],
  });
  return TestBed.inject(SpainTripPlanService);
}

describe('SpainTripPlanService', () => {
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
    expect(service.isDestinationInTrip('madrid')).toBe(true);
    expect(service.isExperienceInTrip('tapas-tour-madrid')).toBe(true);
    expect(service.totalCount()).toBe(2);

    service.removeDestination('madrid');
    service.removeExperience('tapas-tour-madrid');

    expect(service.totalCount()).toBe(0);
    expect(service.isDestinationInTrip('madrid')).toBe(false);
    expect(service.isExperienceInTrip('tapas-tour-madrid')).toBe(false);
  });

  it('should prevent duplicates by item id', () => {
    vi.stubGlobal('localStorage', createStorage());
    const service = injectService('browser');

    service.addDestination(DESTINATION);
    service.addDestination({ ...DESTINATION, name: 'Madrid duplicate' });
    service.addExperience(EXPERIENCE);
    service.addExperience({ ...EXPERIENCE, title: 'Tapas duplicate' });

    expect(service.destinations()).toHaveLength(1);
    expect(service.destinations()[0].name).toBe('Madrid');
    expect(service.experiences()).toHaveLength(1);
  });

  it('should persist changes to the Spain saved-trip key only', () => {
    const storage = createStorage();
    vi.stubGlobal('localStorage', storage);
    const service = injectService('browser');

    service.addDestination(DESTINATION);
    service.addExperience(EXPERIENCE);

    expect(storage.setItem).toHaveBeenCalled();
    const key = storage.setItem.mock.calls.at(-1)?.[0] as string;
    expect(key).toBe(STORAGE_KEY);
    expect(key).not.toBe('spain-trip-plan');

    const saved = JSON.parse(storage.setItem.mock.calls.at(-1)?.[1] as string) as {
      destinations: unknown[];
      experiences: unknown[];
    };
    expect(saved.destinations).toEqual([DESTINATION]);
    expect(saved.experiences).toEqual([EXPERIENCE]);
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
  });

  it('should handle malformed JSON safely and clear the stored key', () => {
    const storage = createStorage({ [STORAGE_KEY]: '{not valid json' });
    vi.stubGlobal('localStorage', storage);
    const service = injectService('browser');

    expect(service.totalCount()).toBe(0);
    expect(storage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
  });

  it('should ignore invalid stored structures and duplicate stored ids', () => {
    vi.stubGlobal(
      'localStorage',
      createStorage({
        [STORAGE_KEY]: JSON.stringify({
          destinations: [null, { id: 'madrid' }, DESTINATION, { ...DESTINATION, name: 'Dup' }],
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
