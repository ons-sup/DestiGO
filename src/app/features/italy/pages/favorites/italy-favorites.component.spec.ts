import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FavoritesService } from '../../../../shared/services/favorites.service';
import { ItalyFavoritesComponent } from './italy-favorites.component';

describe('ItalyFavoritesComponent', () => {
  let fixture: ComponentFixture<ItalyFavoritesComponent>;
  let element: HTMLElement;
  let favorites: FavoritesService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [ItalyFavoritesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    favorites = TestBed.inject(FavoritesService);
    fixture = TestBed.createComponent(ItalyFavoritesComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the empty state when nothing is saved', () => {
    expect(element.querySelector('.fav-empty')).toBeTruthy();
    expect(element.querySelectorAll('.fav-card').length).toBe(0);
  });

  it('should display favorite destinations and experiences with links', () => {
    favorites.add('rome');
    favorites.add('food-wine');
    fixture.detectChanges();

    expect(element.querySelectorAll('.fav-card').length).toBe(2);
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/italy/destinations/rome');
    expect(hrefs).toContain('/italy/experiences/food-wine');
  });

  it('should remove an item from favorites', () => {
    favorites.add('rome');
    fixture.detectChanges();

    (element.querySelector('.fav-card__remove') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(favorites.isFavorite('rome')).toBe(false);
    expect(element.querySelector('.fav-empty')).toBeTruthy();
  });
});
