import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import { SPAIN_DATA } from '../../data/spain.data';
import {
  SpainDiscovery,
  getNextSpainDiscoveryId,
  getPreviousSpainDiscoveryId,
  getRelatedSpainDiscoveries,
  getSpainDiscovery,
  getSpainDiscoveryCategoryLabel,
} from '../../data/spain-discoveries.data';
import { SPAIN_EXPERIENCE_CATALOG } from '../../data/spain-experience-catalog';

@Component({
  selector: 'app-spain-discovery-detail',
  standalone: true,
  imports: [RouterLink, SafeImageComponent, RevealOnScrollDirective, FavoriteButtonComponent],
  templateUrl: './spain-discovery-detail.component.html',
  styleUrl: './spain-discovery-detail.component.css',
})
export class SpainDiscoveryDetailComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly discovery = computed(() => getSpainDiscovery(this.id()));
  readonly notFound = computed(() => !this.discovery());

  readonly relatedDiscoveries = computed(() => getRelatedSpainDiscoveries(this.id()));

  readonly relatedDestinations = computed(() => {
    const discovery = this.discovery();
    if (!discovery) return [];
    return discovery.relatedDestinationIds
      .map((id) => SPAIN_DATA.destinations.find((destination) => destination.id === id))
      .filter((destination): destination is NonNullable<typeof destination> => !!destination);
  });

  readonly gallery = computed(() => {
    const discovery = this.discovery();
    if (!discovery) return [];
    const images = [
      { image: discovery.heroImage, alt: discovery.title },
      ...this.relatedDestinations().map((destination) => ({
        image: destination.image,
        alt: `${destination.name}, Spain`,
      })),
    ];
    return images
      .filter((item, index) => images.findIndex((other) => other.image === item.image) === index)
      .slice(0, 3);
  });

  readonly relatedExperiences = computed(() => {
    const discovery = this.discovery();
    if (!discovery) return [];
    const category =
      discovery.category === 'food' ? 'food-wine' : 'art-culture';
    return SPAIN_EXPERIENCE_CATALOG.filter((experience) => experience.category === category).slice(
      0,
      3,
    );
  });

  readonly previous = computed<SpainDiscovery | undefined>(() => {
    const id = getPreviousSpainDiscoveryId(this.id());
    return id ? getSpainDiscovery(id) : undefined;
  });

  readonly next = computed<SpainDiscovery | undefined>(() => {
    const id = getNextSpainDiscoveryId(this.id());
    return id ? getSpainDiscovery(id) : undefined;
  });

  readonly shareData = computed(() => {
    const discovery = this.discovery();
    if (!discovery) return null;
    return {
      title: discovery.title,
      text: discovery.description,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
  });

  readonly shareCopied = signal(false);
  readonly shareError = signal('');

  categoryLabel(category: SpainDiscovery['category']): string {
    return getSpainDiscoveryCategoryLabel(category);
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
        if (err.name === 'AbortError') return;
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
