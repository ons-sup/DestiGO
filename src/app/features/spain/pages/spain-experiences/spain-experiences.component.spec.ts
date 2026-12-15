import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SpainExperiencesComponent } from './spain-experiences.component';

const EXPERIENCE_IDS = [
  'tapas-tour-madrid',
  'paella-valencia',
  'sagrada-familia-tour',
  'prado-museum',
  'costa-brava-beaches',
  'mallorca-coves',
  'alhambra-tour',
  'tramuntana-hiking',
  'food-wine',
  'art-culture',
  'coast-beaches',
  'mountains-lakes',
];

describe('SpainExperiencesComponent', () => {
  let fixture: ComponentFixture<SpainExperiencesComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpainExperiencesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SpainExperiencesComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function cards(): NodeListOf<HTMLElement> {
    return element.querySelectorAll('.es-card');
  }

  it('should create and render all twelve experiences and guides', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(cards().length).toBe(12);
    expect(element.querySelectorAll('.es-card__kind').length).toBe(4);
  });

  it('should link every card to its Spain detail route', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    for (const id of EXPERIENCE_IDS) {
      expect(hrefs).toContain(`/spain/experiences/${id}`);
    }
  });

  it('should filter by category', () => {
    const button = Array.from(element.querySelectorAll('.es-filter')).find(
      (item) => item.textContent?.trim() === 'Food & Wine',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(cards().length).toBe(3);
  });

  it('should search experiences', () => {
    const input = element.querySelector('#search-input') as HTMLInputElement;
    input.value = 'Tapas Tour';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Tapas Tour in Madrid');
  });

  it('should sort experiences by category', () => {
    const select = element.querySelector('#sort-select') as HTMLSelectElement;
    select.value = 'category';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(element.querySelector('.es-card .es-card__badge')?.textContent?.trim()).toBe(
      'Art & Culture',
    );
  });

  it('should reset filters and recover from the empty state', () => {
    const input = element.querySelector('#search-input') as HTMLInputElement;
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(element.querySelector('.es-empty')).toBeTruthy();

    (element.querySelector('.es-empty .es-reset') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(cards().length).toBe(12);
    expect(element.querySelector('.es-empty')).toBeNull();
  });
});
