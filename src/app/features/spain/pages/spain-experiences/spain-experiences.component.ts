import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import {
  SPAIN_EXPERIENCES,
  SPAIN_EXPERIENCE_CATEGORIES,
  SpainExperienceCategory,
  getSpainExperienceCategoryLabel,
} from '../../data/spain-experiences.data';

type SortOption = 'name' | 'category' | 'destination';

@Component({
  selector: 'app-spain-experiences',
  standalone: true,
  imports: [RouterLink, PageHeroComponent, SafeImageComponent],
  templateUrl: './spain-experiences.component.html',
  styleUrl: './spain-experiences.component.css',
})
export class SpainExperiencesComponent {
  readonly experiences = SPAIN_EXPERIENCES;
  readonly categories = SPAIN_EXPERIENCE_CATEGORIES;
  readonly selectedCategory = signal<SpainExperienceCategory | 'all'>('all');
  readonly searchQuery = signal('');
  readonly sortOption = signal<SortOption>('name');
  readonly animKey = signal(0);

  readonly heroImage = SPAIN_EXPERIENCES[0]?.imageUrl ?? '';

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name', label: 'Name (A–Z)' },
    { value: 'category', label: 'Category' },
    { value: 'destination', label: 'Destination' },
  ];

  readonly featuredExperiences = SPAIN_EXPERIENCES.slice(0, 3);

  selectCategory(value: SpainExperienceCategory | 'all'): void {
    this.selectedCategory.set(value);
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
    this.selectedCategory.set('all');
    this.searchQuery.set('');
    this.sortOption.set('name');
    this.animKey.update((v) => v + 1);
  }

  readonly filteredExperiences = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery();
    const sort = this.sortOption();

    let result = this.experiences.filter((e) => {
      const matchesCategory = category === 'all' || e.category === category;
      const matchesQuery =
        !query ||
        e.title.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query) ||
        e.relatedDestination.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    result = [...result].sort((a, b) => {
      if (sort === 'name') {
        return a.title.localeCompare(b.title);
      }
      if (sort === 'category') {
        return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      }
      if (sort === 'destination') {
        return a.relatedDestination.localeCompare(b.relatedDestination) || a.title.localeCompare(b.title);
      }
      return 0;
    });

    return result;
  });

  labelFor(category: string): string {
    return getSpainExperienceCategoryLabel(category);
  }
}
