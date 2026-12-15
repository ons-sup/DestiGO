import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FavoritesService } from '../../../../shared/services/favorites.service';
import { SpainFavoritesComponent } from './spain-favorites.component';
import { SPAIN_DISCOVERIES } from '../../data/spain-discoveries.data';

describe('SpainFavoritesComponent', () => {
  let fixture: ComponentFixture<SpainFavoritesComponent>;
  let element: HTMLElement;
  let favorites: FavoritesService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [SpainFavoritesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    favorites = TestBed.inject(FavoritesService);
    fixture = TestBed.createComponent(SpainFavoritesComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  it('should show the empty state when nothing is saved', () => {
    expect(element.querySelector('.tr-empty')).toBeTruthy();
    expect(element.querySelectorAll('.tr-card').length).toBe(0);
  });

  it('should display a favorite destination with its Spain link', () => {
    favorites.add('madrid');
    fixture.detectChanges();

    expect(element.querySelectorAll('.tr-card').length).toBe(1);
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/spain/destinations/madrid');
  });

  it('should display favorite experiences with their Spain link', () => {
    favorites.add('tapas-tour-madrid');
    fixture.detectChanges();

    expect(element.querySelectorAll('.tr-card').length).toBe(1);
    expect(element.textContent).toContain('Experience');
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('/spain/experiences/tapas-tour-madrid');
  });

  it('should display favorite discoveries with their detail link', () => {
    const discovery = SPAIN_DISCOVERIES[0];
    favorites.add(discovery.id);
    fixture.detectChanges();

    expect(element.textContent).toContain('Discovery');
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(`/spain/discover/${discovery.id}`);
  });

  it('should remove a favorite', () => {
    favorites.add('madrid');
    fixture.detectChanges();

    fixture.componentInstance.removeFavorite('madrid');
    fixture.detectChanges();

    expect(favorites.isFavorite('madrid')).toBe(false);
    expect(element.querySelector('.tr-empty')).toBeTruthy();
  });
});
