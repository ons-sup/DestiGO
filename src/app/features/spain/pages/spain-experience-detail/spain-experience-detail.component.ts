import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';
import { SPAIN_DATA } from '../../data/spain.data';
import { SPAIN_DISCOVERIES } from '../../data/spain-discoveries.data';
import {
  SPAIN_EXPERIENCES,
  getSpainExperience,
  getSpainExperienceCategoryLabel,
} from '../../data/spain-experiences.data';
import {
  SPAIN_EXPERIENCE_DETAILS,
  getExperienceDetail,
} from '../../data/experience-details.data';

interface RelatedDestination {
  id: string;
  name: string;
  image: string;
  region: string;
}

interface ExperienceEntry {
  id: string;
  title: string;
}

@Component({
  selector: 'app-spain-experience-detail',
  standalone: true,
  imports: [
    RouterLink,
    SafeImageComponent,
    RevealOnScrollDirective,
    FavoriteButtonComponent,
  ],
  templateUrl: './spain-experience-detail.component.html',
  styleUrl: './spain-experience-detail.component.css',
})
export class SpainExperienceDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripPlan = inject(SpainTripPlanService);

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly experience = computed(() => getSpainExperience(this.id()));
  readonly detail = computed(() => getExperienceDetail(this.id()));
  readonly notFound = computed(() => !this.experience() && !this.detail());

  readonly currentId = computed(
    () => this.experience()?.id ?? this.detail()?.id ?? '',
  );
  readonly currentTitle = computed(
    () => this.experience()?.title ?? this.detail()?.title ?? '',
  );
  readonly currentCategory = computed(
    () => this.experience()?.category ?? this.detail()?.category ?? '',
  );
  readonly currentImage = computed(
    () => this.experience()?.imageUrl ?? this.detail()?.heroImage ?? '',
  );
  readonly currentDescription = computed(
    () => this.experience()?.description ?? this.detail()?.description ?? '',
  );

  readonly relatedExperiences = computed(() => {
    const experience = this.experience();
    if (!experience) return [];
    return SPAIN_EXPERIENCES.filter(
      (item) => item.category === experience.category && item.id !== experience.id,
    );
  });

  readonly relatedDiscoveries = computed(() => {
    const category = this.currentCategory();
    const mapped =
      category === 'food-wine'
        ? ['food', 'wine']
        : category === 'coast-beaches'
          ? ['food', 'culture']
          : ['art', 'culture'];
    return SPAIN_DISCOVERIES.filter((discovery) =>
      mapped.includes(discovery.category),
    ).slice(0, 3);
  });

  readonly relatedDestinations = computed<RelatedDestination[]>(() => {
    const names = new Set<string>();
    this.detail()?.whereToTry.forEach((item) => names.add(item.destinationName));
    const related = this.experience()?.relatedDestination;
    if (related) names.add(related);

    return [...names]
      .map((name) => {
        const normalized = name.toLowerCase();
        const destination = SPAIN_DATA.destinations.find(
          (item) =>
            normalized === item.name.toLowerCase() ||
            normalized.includes(item.name.toLowerCase()),
        );
        return destination
          ? {
              id: destination.id,
              name: destination.name,
              image: destination.image,
              region: destination.region,
            }
          : null;
      })
      .filter((destination): destination is RelatedDestination => destination !== null);
  });

  readonly bestTime = computed(() => {
    const first = this.relatedDestinations()[0];
    if (!first) return '';
    return (
      SPAIN_DATA.destinations.find((destination) => destination.id === first.id)
        ?.bestTimeToVisit ?? ''
    );
  });

  private readonly catalogue: ExperienceEntry[] = [
    ...SPAIN_EXPERIENCES.map((experience) => ({
      id: experience.id,
      title: experience.title,
    })),
    ...SPAIN_EXPERIENCE_DETAILS.map((experience) => ({
      id: experience.id,
      title: experience.title,
    })),
  ];

  readonly previousEntry = computed<ExperienceEntry | null>(() => {
    const index = this.catalogue.findIndex((entry) => entry.id === this.currentId());
    return index > 0 ? this.catalogue[index - 1] : null;
  });

  readonly nextEntry = computed<ExperienceEntry | null>(() => {
    const index = this.catalogue.findIndex((entry) => entry.id === this.currentId());
    return index >= 0 && index < this.catalogue.length - 1
      ? this.catalogue[index + 1]
      : null;
  });

  readonly tripAdded = signal(false);

  readonly isExperienceInTrip = computed(() => {
    const id = this.currentId();
    return id ? this.tripPlan.isExperienceInTrip(id) : false;
  });

  addToTrip(): void {
    const id = this.currentId();
    if (!id || this.isExperienceInTrip()) return;
    this.tripPlan.addExperience({
      id,
      title: this.currentTitle(),
      category: this.currentCategory(),
      heroImage: this.currentImage(),
      description: this.currentDescription(),
    });
    this.tripAdded.set(true);
    setTimeout(() => this.tripAdded.set(false), 2000);
  }

  labelFor(category: string): string {
    return getSpainExperienceCategoryLabel(category);
  }

  readonly shareData = computed(() => {
    if (!this.currentTitle()) return null;
    return {
      title: this.currentTitle(),
      text: this.currentDescription(),
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
  });

  readonly shareCopied = signal(false);
  readonly shareError = signal('');

  async share(): Promise<void> {
    const data = this.shareData();
    if (!data) return;

    this.shareError.set('');

    if (typeof navigator !== 'undefined' && typeof (navigator as any).share === 'function') {
      try {
        await (navigator as any).share(data);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(data.url);
        this.shareCopied.set(true);
        setTimeout(() => this.shareCopied.set(false), 2000);
        return;
      } catch {
        this.shareError.set('Unable to copy link. Please copy the URL manually.');
      }
    } else {
      this.shareError.set('Sharing is not supported on this device.');
    }
  }
}
