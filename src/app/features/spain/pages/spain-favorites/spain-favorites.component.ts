import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../../../shared/services/favorites.service';
import { FavoriteButtonComponent } from '../../../../shared/components/favorite-button/favorite-button.component';
import { PageHeroComponent } from '../../components/page-hero/page-hero.component';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { SPAIN_DATA } from '../../data/spain.data';
import { SPAIN_PAGE_HEROES } from '../../data/spain-page-heroes';
import { SPAIN_EXPERIENCES } from '../../data/spain-experiences.data';
import { SPAIN_EXPERIENCE_DETAILS } from '../../data/experience-details.data';
import { SPAIN_DISCOVERIES } from '../../data/spain-discoveries.data';

interface SpainFavoriteItem {
  id: string;
  type: 'Destination' | 'Experience' | 'Discovery';
  title: string;
  description: string;
  image: string;
  route: string[];
}

@Component({
  selector: 'app-spain-favorites',
  standalone: true,
  imports: [
    RouterLink,
    FavoriteButtonComponent,
    PageHeroComponent,
    SafeImageComponent,
    RevealOnScrollDirective,
  ],
  templateUrl: './spain-favorites.component.html',
  styleUrl: './spain-favorites.component.css',
})
export class SpainFavoritesComponent {
  private readonly favoritesService = inject(FavoritesService);

  readonly favoriteIds = this.favoritesService.favorites;
  readonly heroImage = SPAIN_PAGE_HEROES.favorites;

  readonly favoriteItems = computed<SpainFavoriteItem[]>(() => {
    const ids = this.favoriteIds();
    const destinationIds = new Set(SPAIN_DATA.destinations.map((destination) => destination.id));

    const destinations: SpainFavoriteItem[] = SPAIN_DATA.destinations
      .filter((destination) => ids.includes(destination.id))
      .map((destination): SpainFavoriteItem => ({
        id: destination.id,
        type: 'Destination',
        title: destination.name,
        description: destination.tagline,
        image: destination.image,
        route: ['/spain/destinations', destination.id],
      }));

    const experiences: SpainFavoriteItem[] = [
      ...SPAIN_EXPERIENCES.map((experience) => ({
        id: experience.id,
        title: experience.title,
        description: experience.description,
        image: experience.imageUrl,
      })),
      ...SPAIN_EXPERIENCE_DETAILS.map((experience) => ({
        id: experience.id,
        title: experience.title,
        description: experience.description,
        image: experience.heroImage,
      })),
    ]
      .filter((experience) => ids.includes(experience.id) && !destinationIds.has(experience.id))
      .map((experience): SpainFavoriteItem => ({
        ...experience,
        type: 'Experience',
        route: ['/spain/experiences', experience.id],
      }));

    const knownIds = new Set([
      ...destinationIds,
      ...experiences.map((experience) => experience.id),
    ]);

    const discoveries: SpainFavoriteItem[] = SPAIN_DISCOVERIES.filter(
      (discovery) => ids.includes(discovery.id) && !knownIds.has(discovery.id),
    ).map((discovery): SpainFavoriteItem => ({
      id: discovery.id,
      type: 'Discovery',
      title: discovery.title,
      description: discovery.description,
      image: discovery.heroImage,
      route: ['/spain/discover', discovery.id],
    }));

    return [...destinations, ...experiences, ...discoveries];
  });

  readonly favoriteGroups = computed(() => {
    const items = this.favoriteItems();
    return (['Destination', 'Experience', 'Discovery'] as const)
      .map((type) => ({ type, items: items.filter((item) => item.type === type) }))
      .filter((group) => group.items.length > 0);
  });

  removeFavorite(id: string): void {
    this.favoritesService.remove(id);
  }
}
