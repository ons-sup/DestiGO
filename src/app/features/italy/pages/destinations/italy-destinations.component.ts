import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItalySafeImageDirective } from '../../components/safe-image/italy-safe-image.directive';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import {
  ITALY_DESTINATION_LISTINGS,
  ItalyDestinationListing,
} from '../../data/italy-destinations.data';

type SortOption = 'name' | 'region' | 'best-time';

@Component({
  selector: 'app-italy-destinations',
  standalone: true,
  imports: [RouterLink, ItalySafeImageDirective, RevealOnScrollDirective],
  templateUrl: './italy-destinations.component.html',
  styleUrl: './italy-destinations.component.css',
})
export class ItalyDestinationsComponent {
  readonly destinations = ITALY_DESTINATION_LISTINGS;
  readonly regions = [...new Set(this.destinations.map((destination) => destination.region))].sort();

  readonly selectedRegion = signal('all');
  readonly searchQuery = signal('');
  readonly sortOption = signal<SortOption>('name');

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name', label: 'Name (A–Z)' },
    { value: 'region', label: 'Region' },
    { value: 'best-time', label: 'Best time to visit' },
  ];

  readonly filteredDestinations = computed(() => {
    const region = this.selectedRegion();
    const query = this.searchQuery();
    const sort = this.sortOption();

    const filtered = this.destinations.filter((destination) => {
      const matchesRegion = region === 'all' || destination.region === region;
      const haystack = [
        destination.name,
        destination.region,
        destination.tagline,
        destination.about.join(' '),
        destination.landmarks.join(' '),
        destination.dishes.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return matchesRegion && (!query || haystack.includes(query));
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'region') {
        return a.region.localeCompare(b.region) || a.name.localeCompare(b.name);
      }
      if (sort === 'best-time') {
        return (
          a.bestTimeToVisit.localeCompare(b.bestTimeToVisit) || a.name.localeCompare(b.name)
        );
      }
      return a.name.localeCompare(b.name);
    });
  });

  readonly hasActiveFilters = computed(
    () => this.selectedRegion() !== 'all' || this.searchQuery() !== '' || this.sortOption() !== 'name',
  );

  selectRegion(region: string): void {
    this.selectedRegion.set(region);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query.toLowerCase().trim());
  }

  setSort(option: SortOption): void {
    this.sortOption.set(option);
  }

  resetFilters(): void {
    this.selectedRegion.set('all');
    this.searchQuery.set('');
    this.sortOption.set('name');
  }

  shortDescription(destination: ItalyDestinationListing): string {
    return destination.about[0] ?? destination.tagline;
  }
}
