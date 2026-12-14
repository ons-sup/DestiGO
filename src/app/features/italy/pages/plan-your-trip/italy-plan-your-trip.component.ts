import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ItalyTripPlanService } from '../../core/services/italy-trip-plan.service';
import { DESTINATION_DETAILS } from '../../data/destination-details.data';
import {
  EXPERIENCE_DETAILS,
  ExperienceCategory,
  getExperienceCategoryLabel,
} from '../../data/experience-details.data';

interface ItineraryDay {
  day: number;
  title: string;
  start: string;
  taste: string;
  wander: string;
  evening: string;
}

const INTEREST_CATEGORIES: ExperienceCategory[] = [
  'food-wine',
  'art-culture',
  'coast-beaches',
  'mountains-lakes',
];

@Component({
  selector: 'app-italy-plan-your-trip',
  standalone: true,
  imports: [RouterLink, RevealOnScrollDirective],
  templateUrl: './italy-plan-your-trip.component.html',
  styleUrl: './italy-plan-your-trip.component.css',
})
export class ItalyPlanYourTripComponent {
  private readonly tripPlan = inject(ItalyTripPlanService);

  readonly destinations = this.tripPlan.destinations;
  readonly experiences = this.tripPlan.experiences;
  readonly totalCount = this.tripPlan.totalCount;
  readonly isEmpty = computed(() => this.totalCount() === 0);

  readonly confirmClear = signal(false);
  readonly feedback = signal('');

  removeDestination(id: string): void {
    this.tripPlan.removeDestination(id);
    this.feedback.set('Destination removed from your plan.');
  }

  removeExperience(id: string): void {
    this.tripPlan.removeExperience(id);
    this.feedback.set('Experience removed from your plan.');
  }

  requestClear(): void {
    this.confirmClear.set(true);
  }

  cancelClear(): void {
    this.confirmClear.set(false);
  }

  clearAll(): void {
    this.tripPlan.clear();
    this.confirmClear.set(false);
    this.feedback.set('All saved destinations and experiences were cleared.');
  }

  categoryLabel(category: string): string {
    return getExperienceCategoryLabel(category as ExperienceCategory);
  }

  // Itinerary builder
  readonly plannerDestinations = DESTINATION_DETAILS;
  readonly interestOptions = INTEREST_CATEGORIES.map((category) => ({
    value: category,
    label: getExperienceCategoryLabel(category),
  }));

  readonly days = signal(5);
  readonly selectedDestinations = signal<string[]>([]);
  readonly selectedInterests = signal<ExperienceCategory[]>(['food-wine', 'art-culture']);
  readonly itinerary = signal<ItineraryDay[]>([]);
  readonly formError = signal('');

  toggleDestination(id: string): void {
    this.selectedDestinations.update((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  toggleInterest(category: ExperienceCategory): void {
    this.selectedInterests.update((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category],
    );
  }

  generateItinerary(): void {
    const days = Math.round(Number(this.days()));
    if (!Number.isFinite(days) || days < 2 || days > 14) {
      this.formError.set('Choose a trip length between 2 and 14 days.');
      this.itinerary.set([]);
      return;
    }

    const selected = this.selectedDestinations();
    if (selected.length === 0) {
      this.formError.set('Select at least one destination.');
      this.itinerary.set([]);
      return;
    }

    this.formError.set('');

    const chosen = this.plannerDestinations.filter((destination) =>
      selected.includes(destination.id),
    );
    const interests = this.selectedInterests();
    const guides = EXPERIENCE_DETAILS.filter(
      (experience) => experience.kind === 'guide' && interests.includes(experience.category),
    );

    const itinerary: ItineraryDay[] = [];
    for (let index = 0; index < days; index++) {
      const destination = chosen[index % chosen.length];
      const place = destination.famousPlaces[index % destination.famousPlaces.length];
      const food = destination.food[index % destination.food.length];
      const neighborhood = destination.neighborhoods[index % destination.neighborhoods.length];
      const guide = guides.length ? guides[index % guides.length] : undefined;
      const highlight = guide?.highlights[index % guide.highlights.length];
      const tip = destination.goodToKnow.tips[index % destination.goodToKnow.tips.length];

      itinerary.push({
        day: index + 1,
        title: `Day ${index + 1} · ${destination.name}`,
        start: `Start at ${place.name}.`,
        taste: `Lunch idea: ${food.name}.`,
        wander: `Afternoon in ${neighborhood.name}.`,
        evening: highlight ? `${guide?.title}: ${highlight.name}.` : `Tip: ${tip}`,
      });
    }

    this.itinerary.set(itinerary);
  }

  resetItinerary(): void {
    this.days.set(5);
    this.selectedDestinations.set([]);
    this.selectedInterests.set(['food-wine', 'art-culture']);
    this.itinerary.set([]);
    this.formError.set('');
  }
}
