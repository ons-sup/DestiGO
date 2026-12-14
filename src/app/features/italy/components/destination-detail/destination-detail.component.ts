import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CommonModule } from '@angular/common';
import { HeroSectionComponent } from '../../../../shared/components/hero-section/hero-section.component';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ItalySafeImageDirective } from '../safe-image/italy-safe-image.directive';
import { ItalyTripPlanService } from '../../core/services/italy-trip-plan.service';
import {
  DestinationDetail,
  getDestinationDetail,
  getPreviousDestinationId,
  getNextDestinationId,
} from '../../data/destination-details.data';
import { getDestinationRegion } from '../../data/italy-destinations.data';
import { getExperiencesForDestination } from '../../data/experience-details.data';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FavoriteButtonComponent,
    HeroSectionComponent,
    ItalySafeImageDirective,
    RevealOnScrollDirective,
  ],
  templateUrl: './destination-detail.component.html',
  styleUrl: './destination-detail.component.css',
})
export class DestinationDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripPlan = inject(ItalyTripPlanService);

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly destination = computed(() => getDestinationDetail(this.id()));

  readonly previousId = computed(() => {
    const dest = this.destination();
    return dest ? getPreviousDestinationId(dest.id) : undefined;
  });

  readonly nextId = computed(() => {
    const dest = this.destination();
    return dest ? getNextDestinationId(dest.id) : undefined;
  });

  readonly region = computed(() => {
    const dest = this.destination();
    return dest ? getDestinationRegion(dest.id) : '';
  });

  readonly relatedExperiences = computed(() => {
    const dest = this.destination();
    return dest ? getExperiencesForDestination(dest.id) : [];
  });

  readonly shareData = computed(() => {
    const dest = this.destination();
    if (!dest) return null;
    return {
      title: dest.name,
      text: dest.tagline,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
  });

  readonly shareCopied = signal(false);
  readonly shareError = signal('');

  readonly tripAdded = signal(false);

  readonly isDestinationInTrip = computed(() => {
    const dest = this.destination();
    return dest ? this.tripPlan.isDestinationInTrip(dest.id) : false;
  });

  addToTrip(): void {
    const dest = this.destination();
    if (!dest || this.isDestinationInTrip()) return;
    this.tripPlan.addDestination({
      id: dest.id,
      name: dest.name,
      tagline: dest.tagline,
      heroImage: dest.heroImage,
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

  readonly notFound = computed(() => !this.destination());

  getDestinationName(id: string | undefined): string | undefined {
    if (!id) return undefined;
    return getDestinationDetail(id)?.name;
  }

  trackByName(index: number, item: { name: string }): string {
    return item.name;
  }
}
