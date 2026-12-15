import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SafeImageComponent } from '../safe-image/safe-image.component';
import {
  getDestinationDetail,
  getPreviousDestinationId,
  getNextDestinationId,
} from '../../data/destination-details.data';
import {
  SPAIN_EXPERIENCES,
  getSpainExperienceCategoryLabel,
} from '../../data/spain-experiences.data';
import { SPAIN_DATA } from '../../data/spain.data';
import { getSpainDestinationEditorial } from '../../data/spain-destination-editorials';
import { SpainTripPlanService } from '../../services/spain-trip-plan.service';

@Component({
  selector: 'app-destination-detail',
  standalone: true,
  imports: [RouterLink, FavoriteButtonComponent, SafeImageComponent, RevealOnScrollDirective],
  templateUrl: './destination-detail.component.html',
  styleUrl: './destination-detail.component.css',
})
export class DestinationDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tripPlan = inject(SpainTripPlanService);

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly destination = computed(() => getDestinationDetail(this.id()));

  readonly destinationData = computed(() => {
    return SPAIN_DATA.destinations.find((d) => d.id === this.id());
  });

  readonly editorial = computed(() => getSpainDestinationEditorial(this.id()));

  readonly previousId = computed(() => {
    const dest = this.destination();
    return dest ? getPreviousDestinationId(dest.id) : undefined;
  });

  readonly nextId = computed(() => {
    const dest = this.destination();
    return dest ? getNextDestinationId(dest.id) : undefined;
  });

  readonly relatedExperiences = computed(() => {
    const dest = this.destination();
    if (!dest) return [];
    return SPAIN_EXPERIENCES.filter((e) => e.relatedDestination === dest.name);
  });

  readonly relatedDestinations = computed(() => {
    const current = this.destination();
    if (!current) return [];
    const region = this.destinationData()?.region;
    const others = SPAIN_DATA.destinations.filter((destination) => destination.id !== current.id);
    const sameRegion = others.filter((destination) => destination.region === region);
    const elsewhere = others.filter((destination) => destination.region !== region);
    return [...sameRegion, ...elsewhere].slice(0, 3);
  });

  readonly categoryLabel = getSpainExperienceCategoryLabel;

  getDestinationName(id: string): string | undefined {
    return getDestinationDetail(id)?.name;
  }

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
    const destination = this.destination();
    return destination ? this.tripPlan.isDestinationInTrip(destination.id) : false;
  });

  addToTrip(): void {
    const destination = this.destination();
    if (!destination || this.isDestinationInTrip()) return;
    this.tripPlan.addDestination({
      id: destination.id,
      name: destination.name,
      tagline: destination.tagline,
      heroImage: destination.heroImage,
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
}
