import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { HeroSectionComponent } from '../../../../shared/components/hero-section/hero-section.component';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ItalySafeImageDirective } from '../safe-image/italy-safe-image.directive';
import { ItalyTripPlanService } from '../../core/services/italy-trip-plan.service';
import { DestinationDetail, getDestinationDetail } from '../../data/destination-details.data';
import {
  ExperienceCategory,
  getExperienceCategoryLabel,
  getExperienceDetail,
  getNextExperienceId,
  getPreviousExperienceId,
  getRelatedExperiences,
} from '../../data/experience-details.data';

@Component({
  selector: 'app-experience-detail',
  standalone: true,
  imports: [
    HeroSectionComponent,
    RouterLink,
    ItalySafeImageDirective,
    FavoriteButtonComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './experience-detail.component.html',
  styleUrl: './experience-detail.component.css',
})
export class ExperienceDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripPlan = inject(ItalyTripPlanService);

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: this.route.snapshot.paramMap.get('id') ?? '' },
  );

  readonly experience = computed(() => getExperienceDetail(this.id()));
  readonly notFound = computed(() => !this.experience());

  readonly relatedExperiences = computed(() => getRelatedExperiences(this.id()));

  readonly relatedDestinations = computed(() => {
    const experience = this.experience();
    const ids = experience?.relatedDestinationIds?.length
      ? experience.relatedDestinationIds
      : (experience?.whereToTry.map((item) => item.destinationId) ?? []);
    return [...new Set(ids)]
      .map((destinationId) => getDestinationDetail(destinationId))
      .filter((destination): destination is DestinationDetail => destination !== undefined);
  });

  readonly previousId = computed(() => getPreviousExperienceId(this.id()));
  readonly nextId = computed(() => getNextExperienceId(this.id()));
  readonly previousTitle = computed(() => {
    const id = this.previousId();
    return id ? getExperienceDetail(id)?.title : undefined;
  });
  readonly nextTitle = computed(() => {
    const id = this.nextId();
    return id ? getExperienceDetail(id)?.title : undefined;
  });

  readonly shareData = computed(() => {
    const experience = this.experience();
    if (!experience) return null;
    return {
      title: experience.title,
      text: experience.description,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
  });

  readonly shareCopied = signal(false);
  readonly shareError = signal('');
  readonly tripAdded = signal(false);

  readonly isExperienceInTrip = computed(() => {
    const experience = this.experience();
    return experience ? this.tripPlan.isExperienceInTrip(experience.id) : false;
  });

  addToTrip(): void {
    const experience = this.experience();
    if (!experience || this.isExperienceInTrip()) return;
    this.tripPlan.addExperience({
      id: experience.id,
      title: experience.title,
      category: experience.category,
      heroImage: experience.heroImage,
      description: experience.description,
    });
    this.tripAdded.set(true);
    setTimeout(() => this.tripAdded.set(false), 2000);
  }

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

  categoryLabel(category: ExperienceCategory): string {
    return getExperienceCategoryLabel(category);
  }

  backRoute(path: string): string {
    return `/italy${path}`;
  }
}
