import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface SpainSavedDestination {
  id: string;
  name: string;
  tagline: string;
  heroImage: string;
}

export interface SpainSavedExperience {
  id: string;
  title: string;
  category: string;
  heroImage: string;
  description: string;
}

interface StoredSpainTrip {
  destinations: SpainSavedDestination[];
  experiences: SpainSavedExperience[];
}

const STORAGE_KEY = 'spain-saved-trip';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function stringValue(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function toDestination(value: unknown): SpainSavedDestination | null {
  if (!isRecord(value)) return null;
  const id = stringValue(value['id']);
  const name = stringValue(value['name']);
  if (!id || !name) return null;
  return {
    id,
    name,
    tagline: stringValue(value['tagline']),
    heroImage: stringValue(value['heroImage']),
  };
}

function toExperience(value: unknown): SpainSavedExperience | null {
  if (!isRecord(value)) return null;
  const id = stringValue(value['id']);
  const title = stringValue(value['title']);
  if (!id || !title) return null;
  return {
    id,
    title,
    category: stringValue(value['category']),
    heroImage: stringValue(value['heroImage']),
    description: stringValue(value['description']),
  };
}

function uniqueById<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

function parseList<T extends { id: string }>(
  value: unknown,
  parseItem: (item: unknown) => T | null,
): T[] {
  if (!Array.isArray(value)) return [];
  return uniqueById(value.map(parseItem).filter((item): item is T => item !== null));
}

@Injectable({ providedIn: 'root' })
export class SpainTripPlanService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  private readonly _destinations = signal<SpainSavedDestination[]>([]);
  private readonly _experiences = signal<SpainSavedExperience[]>([]);

  readonly destinations = this._destinations.asReadonly();
  readonly experiences = this._experiences.asReadonly();

  readonly destinationCount = computed(() => this._destinations().length);
  readonly experienceCount = computed(() => this._experiences().length);
  readonly totalCount = computed(
    () => this._destinations().length + this._experiences().length,
  );

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (!this.isBrowser) return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return;

      const parsed: unknown = JSON.parse(stored);
      if (!isRecord(parsed)) {
        this.removeStoredPlan();
        return;
      }

      this._destinations.set(parseList(parsed['destinations'], toDestination));
      this._experiences.set(parseList(parsed['experiences'], toExperience));
    } catch {
      this.removeStoredPlan();
    }
  }

  private saveToStorage(): void {
    if (!this.isBrowser) return;

    const plan: StoredSpainTrip = {
      destinations: this._destinations(),
      experiences: this._experiences(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      // Ignore storage errors such as an unavailable or full storage.
    }
  }

  private removeStoredPlan(): void {
    if (!this.isBrowser) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }

  isDestinationInTrip(id: string): boolean {
    return this._destinations().some((destination) => destination.id === id);
  }

  isExperienceInTrip(id: string): boolean {
    return this._experiences().some((experience) => experience.id === id);
  }

  addDestination(destination: SpainSavedDestination): void {
    this._destinations.update((current) =>
      current.some((item) => item.id === destination.id)
        ? current
        : [...current, { ...destination }],
    );
    this.saveToStorage();
  }

  removeDestination(id: string): void {
    this._destinations.update((current) =>
      current.filter((destination) => destination.id !== id),
    );
    this.saveToStorage();
  }

  addExperience(experience: SpainSavedExperience): void {
    this._experiences.update((current) =>
      current.some((item) => item.id === experience.id)
        ? current
        : [...current, { ...experience }],
    );
    this.saveToStorage();
  }

  removeExperience(id: string): void {
    this._experiences.update((current) =>
      current.filter((experience) => experience.id !== id),
    );
    this.saveToStorage();
  }

  clear(): void {
    this._destinations.set([]);
    this._experiences.set([]);
    this.saveToStorage();
  }
}
