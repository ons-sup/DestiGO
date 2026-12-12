import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SPAIN_DATA } from '../../data/spain.data';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

type SortOption = 'name' | 'region' | 'best-time';

@Component({
  selector: 'app-spain-destinations',
  standalone: true,
  imports: [
    RouterLink,
    PageHeroComponent,
    SafeImageComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './spain-destinations.component.html',
  styleUrl: './spain-destinations.component.css',
})
export class SpainDestinationsComponent {
  readonly destinations = SPAIN_DATA.destinations;
  readonly regions = [...new Set(this.destinations.map((d) => d.region))];
  readonly selectedRegion = signal('all');
  readonly searchQuery = signal('');
  readonly sortOption = signal<SortOption>('name');
  readonly animKey = signal(0);
  readonly heroImage = this.destinations[0]?.image ?? '';

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name', label: 'Name (A–Z)' },
    { value: 'region', label: 'Region' },
    { value: 'best-time', label: 'Best time to visit' },
  ];

  selectRegion(region: string): void {
    this.selectedRegion.set(region);
    this.animKey.update((v) => v + 1);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query.toLowerCase().trim());
    this.animKey.update((v) => v + 1);
  }

  setSort(option: SortOption): void {
    this.sortOption.set(option);
    this.animKey.update((v) => v + 1);
  }

  resetFilters(): void {
    this.selectedRegion.set('all');
    this.searchQuery.set('');
    this.sortOption.set('name');
    this.animKey.update((v) => v + 1);
  }

  readonly filteredDestinations = computed(() => {
    const region = this.selectedRegion();
    const query = this.searchQuery();
    const sort = this.sortOption();

    let result = this.destinations.filter((d) => {
      const matchesRegion = region === 'all' || d.region === region;
      const matchesQuery =
        !query ||
        d.name.toLowerCase().includes(query) ||
        d.region.toLowerCase().includes(query) ||
        d.tagline.toLowerCase().includes(query) ||
        d.description.toLowerCase().includes(query);
      return matchesRegion && matchesQuery;
    });

    result = [...result].sort((a, b) => {
      if (sort === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sort === 'region') {
        return a.region.localeCompare(b.region) || a.name.localeCompare(b.name);
      }
      if (sort === 'best-time') {
        return a.bestTimeToVisit.localeCompare(b.bestTimeToVisit);
      }
      return 0;
    });

    return result;
  });
}
