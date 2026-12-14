import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItalyExperiencesComponent } from './italy-experiences.component';

const EXPERIENCE_IDS = [
  'pasta-making',
  'wine-tasting-chianti',
  'venice-art-tour',
  'florence-uffizi',
  'amalfi-boat-tour',
  'cinque-terre-hiking',
  'dolomites-hiking',
  'lake-como-retreat',
  'food-wine',
  'art-culture',
  'coast-beaches',
  'mountains-lakes',
];

describe('ItalyExperiencesComponent', () => {
  let fixture: ComponentFixture<ItalyExperiencesComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItalyExperiencesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ItalyExperiencesComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function cards(): NodeListOf<HTMLElement> {
    return element.querySelectorAll('.exp-card');
  }

  it('should create and render all twelve experiences', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(cards().length).toBe(12);
  });

  it('should link every card to its Italy detail route', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    for (const id of EXPERIENCE_IDS) {
      expect(hrefs).toContain(`/italy/experiences/${id}`);
    }
  });

  it('should filter by category', () => {
    const button = Array.from(element.querySelectorAll('.exp-filters button')).find(
      (item) => item.textContent?.trim() === 'Art & Culture',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(cards().length).toBe(3);
  });

  it('should search experiences', () => {
    const input = element.querySelector('#exp-search') as HTMLInputElement;
    input.value = 'Uffizi';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Uffizi Gallery Tour');
  });

  it('should sort experiences by category', () => {
    const select = element.querySelector('#exp-sort') as HTMLSelectElement;
    select.value = 'category';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(element.querySelector('.exp-card h2')?.textContent?.trim()).toBe('Art & Culture');
  });

  it('should reset filters and recover from the empty state', () => {
    const input = element.querySelector('#exp-search') as HTMLInputElement;
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(element.querySelector('.exp-empty')).toBeTruthy();

    (element.querySelector('.exp-empty .exp-reset') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(cards().length).toBe(12);
    expect(element.querySelector('.exp-empty')).toBeNull();
  });
});
