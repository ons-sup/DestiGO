import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../../../shared/services/favorites.service';
import { ItalySafeImageDirective } from '../../components/safe-image/italy-safe-image.directive';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { DESTINATION_DETAILS } from '../../data/destination-details.data';
import { EXPERIENCE_DETAILS } from '../../data/experience-details.data';

interface ItalyFavoriteItem {
  id: string;
  type: 'Destination' | 'Experience';
  title: string;
  description: string;
  image: string;
  route: string[];
}

@Component({
  selector: 'app-italy-favorites',
  standalone: true,
  imports: [RouterLink, ItalySafeImageDirective, RevealOnScrollDirective],
  templateUrl: './italy-favorites.component.html',
  styleUrl: './italy-favorites.component.css',
})
export class ItalyFavoritesComponent {
  private readonly favoritesService = inject(FavoritesService);

  readonly favoriteIds = this.favoritesService.favorites;

  readonly items = computed<ItalyFavoriteItem[]>(() => {
    const ids = this.favoriteIds();
    const destinationIds = new Set(DESTINATION_DETAILS.map((destination) => destination.id));

    const destinations: ItalyFavoriteItem[] = DESTINATION_DETAILS.filter((destination) =>
      ids.includes(destination.id),
    ).map((destination) => ({
      id: destination.id,
      type: 'Destination',
      title: destination.name,
      description: destination.tagline,
      image: destination.heroImage,
      route: ['/italy/destinations', destination.id],
    }));

    const experiences: ItalyFavoriteItem[] = EXPERIENCE_DETAILS.filter(
      (experience) => ids.includes(experience.id) && !destinationIds.has(experience.id),
    ).map((experience) => ({
      id: experience.id,
      type: 'Experience',
      title: experience.title,
      description: experience.description,
      image: experience.heroImage,
      route: ['/italy/experiences', experience.id],
    }));

    return [...destinations, ...experiences];
  });

  remove(id: string): void {
    this.favoritesService.remove(id);
  }
}
