import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItalySafeImageDirective } from '../../components/safe-image/italy-safe-image.directive';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import {
  EXPERIENCE_DETAILS,
  ExperienceCategory,
  ExperienceDetail,
  ITALY_EXPERIENCE_CATEGORIES,
  getExperienceCategoryLabel,
} from '../../data/italy-experiences.data';

type SortOption = 'name' | 'category' | 'location';

@Component({
  selector: 'app-italy-experiences',
  standalone: true,
  imports: [RouterLink, ItalySafeImageDirective, RevealOnScrollDirective],
  templateUrl: './italy-experiences.component.html',
  styleUrl: './italy-experiences.component.css',
})
export class ItalyExperiencesComponent {
  readonly experiences = EXPERIENCE_DETAILS;
  readonly categories = ITALY_EXPERIENCE_CATEGORIES;

  readonly selectedCategory = signal<ExperienceCategory | 'all'>('all');
  readonly searchQuery = signal('');
  readonly sortOption = signal<SortOption>('name');

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name', label: 'Name (A–Z)' },
    { value: 'category', label: 'Category' },
    { value: 'location', label: 'Location' },
  ];

  readonly filteredExperiences = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery();
    const sort = this.sortOption();

    const filtered = this.experiences.filter((experience) => {
      const matchesCategory = category === 'all' || experience.category === category;
      const haystack = [
        experience.title,
        experience.description,
        experience.location ?? '',
        getExperienceCategoryLabel(experience.category),
      ]
        .join(' ')
        .toLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'category') {
        return (
          a.category.localeCompare(b.category) || a.title.localeCompare(b.title)
        );
      }
      if (sort === 'location') {
        return (a.location ?? '').localeCompare(b.location ?? '') || a.title.localeCompare(b.title);
      }
      return a.title.localeCompare(b.title);
    });
  });

  readonly hasActiveFilters = computed(
    () =>
      this.selectedCategory() !== 'all' ||
      this.searchQuery() !== '' ||
      this.sortOption() !== 'name',
  );

  selectCategory(category: ExperienceCategory | 'all'): void {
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
    this.sortOption.set('name');
  }

  categoryLabel(experience: ExperienceDetail): string {
    return getExperienceCategoryLabel(experience.category);
  }
}
