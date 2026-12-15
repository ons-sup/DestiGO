import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SPAIN_PAGE_HEROES } from '../../data/spain-page-heroes';
import {
  SPAIN_DISCOVERIES,
  SPAIN_DISCOVERY_CATEGORIES,
  SpainDiscoveryCategory,
  getSpainDiscoveryCategoryLabel,
} from '../../data/spain-discoveries.data';

type SortOption = 'title' | 'category';

@Component({
  selector: 'app-spain-discoveries',
  standalone: true,
  imports: [RouterLink, SafeImageComponent, PageHeroComponent, RevealOnScrollDirective],
  templateUrl: './spain-discoveries.component.html',
  styleUrl: './spain-discoveries.component.css',
})
export class SpainDiscoveriesComponent {
  readonly discoveries = SPAIN_DISCOVERIES;
  readonly categories = SPAIN_DISCOVERY_CATEGORIES;

  readonly selectedCategory = signal<SpainDiscoveryCategory | 'all'>('all');
  readonly searchQuery = signal('');
  readonly sortOption = signal<SortOption>('title');

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'title', label: 'Name (A–Z)' },
    { value: 'category', label: 'Category' },
  ];

  readonly heroImage = SPAIN_PAGE_HEROES.experiences;
  readonly featured =
    SPAIN_DISCOVERIES.find((discovery) => discovery.id === 'wine-rioja') ??
    SPAIN_DISCOVERIES[0];

  readonly filteredDiscoveries = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery();
    const sort = this.sortOption();

    const filtered = this.discoveries.filter((discovery) => {
      const matchesCategory = category === 'all' || discovery.category === category;
      const haystack = [
        discovery.title,
        discovery.subtitle,
        discovery.description,
        getSpainDiscoveryCategoryLabel(discovery.category),
        ...discovery.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'category') {
        return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      }
      return a.title.localeCompare(b.title);
    });
  });

  readonly hasActiveFilters = computed(
    () => this.selectedCategory() !== 'all' || this.searchQuery() !== '',
  );

  selectCategory(category: SpainDiscoveryCategory | 'all'): void {
    this.selectedCategory.set(category);
  }

  setSearch(query: string): void {
    this.searchQuery.set(query.toLowerCase().trim());
  }

  setSort(option: SortOption): void {
    this.sortOption.set(option);
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
  }

  categoryLabel(category: SpainDiscoveryCategory): string {
    return getSpainDiscoveryCategoryLabel(category);
  }
}
