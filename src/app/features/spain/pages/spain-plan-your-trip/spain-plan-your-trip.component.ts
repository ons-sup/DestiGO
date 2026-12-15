import { Component, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SPAIN_DATA } from '../../data/spain.data';
import { SPAIN_PAGE_HEROES } from '../../data/spain-page-heroes';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';

interface TripPlan {
  destinations: string[];
  days: number;
  interests: string[];
}

interface ItineraryDay {
  day: number;
  destination: string;
  region: string;
  activities: string[];
  meal: string;
  focus: string;
}

const STORAGE_KEY = 'spain-trip-plan';
const DEFAULT_DESTINATIONS = ['madrid', 'barcelona'];
const DEFAULT_INTERESTS = ['Art & Culture', 'Food & Wine'];

const ACTIVITIES_BY_DESTINATION: Record<string, string[]> = {
  madrid: ['Royal Palace', 'Prado Museum', 'Retiro Park', 'Plaza Mayor', 'Tapas tour'],
  barcelona: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter', 'La Rambla', 'Beach time'],
  seville: ['Alcázar', 'Seville Cathedral', 'Plaza de España', 'Triana flamenco', 'Tapas crawl'],
  valencia: ['City of Arts and Sciences', 'Central Market', 'Turia Gardens', 'Paella lunch', 'Beach walk'],
  granada: ['Alhambra', 'Albaicín', 'Sacromonte', 'Tapas with drinks', 'Sunset viewpoint'],
  mallorca: ['Palma Cathedral', 'Serra de Tramuntana drive', 'Cala Mondragó', 'Sóller tram', 'Beach relax'],
};

const MEALS_BY_INTEREST: Record<string, string> = {
  'Art & Culture': 'Lunch at a historic café',
  'Food & Wine': 'Tapas and local wine lunch',
  History: 'Lunch near a historic monument',
  Nature: 'Picnic outdoors',
  Coast: 'Seafood lunch by the coast',
};

@Component({
  selector: 'app-spain-plan-your-trip',
  standalone: true,
  imports: [FormsModule, RouterLink, PageHeroComponent, RevealOnScrollDirective],
  templateUrl: './spain-plan-your-trip.component.html',
  styleUrl: './spain-plan-your-trip.component.css',
})
export class SpainPlanYourTripComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly tripPlan = inject(SpainTripPlanService);

  readonly destinations = SPAIN_DATA.destinations;

  readonly savedDestinations = this.tripPlan.destinations;
  readonly savedExperiences = this.tripPlan.experiences;
  readonly savedCount = this.tripPlan.totalCount;
  readonly isSavedEmpty = computed(() => this.savedCount() === 0);
  readonly confirmClear = signal(false);
  readonly savedFeedback = signal('');

  removeSavedDestination(id: string): void {
    this.tripPlan.removeDestination(id);
    this.savedFeedback.set('Destination removed from your saved items.');
  }

  removeSavedExperience(id: string): void {
    this.tripPlan.removeExperience(id);
    this.savedFeedback.set('Experience removed from your saved items.');
  }

  requestClearSaved(): void {
    this.confirmClear.set(true);
  }

  cancelClearSaved(): void {
    this.confirmClear.set(false);
  }

  clearSaved(): void {
    this.tripPlan.clear();
    this.confirmClear.set(false);
    this.savedFeedback.set('All saved items were cleared.');
  }
  readonly interests = ['Art & Culture', 'Food & Wine', 'History', 'Nature', 'Coast'];
  readonly days = signal(5);
  readonly selectedDestinations = signal<string[]>([...DEFAULT_DESTINATIONS]);
  readonly selectedInterests = signal<string[]>([...DEFAULT_INTERESTS]);
  readonly itinerary = signal<ItineraryDay[]>([]);
  readonly daysError = signal(false);

  readonly heroImage = SPAIN_PAGE_HEROES.planner;

  constructor() {
    afterNextRender(() => this.restorePlan());
  }

  private restorePlan(): void {
    if (!this.isBrowser) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const plan = JSON.parse(raw) as TripPlan;
      this.days.set(plan.days || 5);
      this.selectedDestinations.set(plan.destinations?.length ? plan.destinations : ['madrid']);
      this.selectedInterests.set(plan.interests ?? []);
      this.generate(false);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  toggleDestination(id: string): void {
    this.selectedDestinations.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }

  toggleInterest(interest: string): void {
    this.selectedInterests.update((list) =>
      list.includes(interest) ? list.filter((x) => x !== interest) : [...list, interest],
    );
  }

  generate(save = true): void {
    const selected = this.destinations.filter((d) =>
      this.selectedDestinations().includes(d.id),
    );
    const daysValue = Number(this.days()) || 5;
    this.daysError.set(daysValue < 2 || daysValue > 14);

    if (this.daysError() || selected.length === 0) {
      this.itinerary.set([]);
      return;
    }

    const days = Math.max(2, Math.min(14, daysValue));
    const interests = this.selectedInterests();
    const primaryInterest = interests.length ? interests[0] : 'Art & Culture';

    const itinerary: ItineraryDay[] = [];
    for (let i = 0; i < days; i++) {
      const d = selected[i % selected.length];
      const activities = ACTIVITIES_BY_DESTINATION[d.id] || [d.name];
      const dayActivities = activities.slice(i % activities.length, (i % activities.length) + 2);
      itinerary.push({
        day: i + 1,
        destination: d.name,
        region: d.region,
        activities: dayActivities.length > 0 ? dayActivities : [d.name],
        meal: MEALS_BY_INTEREST[primaryInterest] || 'Typical Spanish lunch',
        focus: primaryInterest,
      });
    }
    this.itinerary.set(itinerary);

    if (save && this.isBrowser) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          destinations: this.selectedDestinations(),
          days,
          interests: this.selectedInterests(),
        } satisfies TripPlan),
      );
    }
  }

  reset(): void {
    this.days.set(5);
    this.selectedDestinations.set([...DEFAULT_DESTINATIONS]);
    this.selectedInterests.set([...DEFAULT_INTERESTS]);
    this.itinerary.set([]);
    this.daysError.set(false);
    if (this.isBrowser) localStorage.removeItem(STORAGE_KEY);
  }
}
