import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ItalyDestinationsComponent } from './italy-destinations.component';

describe('ItalyDestinationsComponent', () => {
  let fixture: ComponentFixture<ItalyDestinationsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItalyDestinationsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ItalyDestinationsComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function cards(): NodeListOf<HTMLElement> {
    return element.querySelectorAll('.dest-card');
  }

  it('should create and render all six destinations', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(cards().length).toBe(6);
    expect(element.textContent).toContain('Rome');
    expect(element.textContent).toContain('Cinque Terre');
  });

  it('should link every card to its Italy detail route', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    for (const id of ['rome', 'venice', 'florence', 'milan', 'amalfi', 'cinque-terre']) {
      expect(hrefs).toContain(`/italy/destinations/${id}`);
    }
  });

  it('should filter by region', () => {
    const regionButton = Array.from(element.querySelectorAll('.dest-filters button')).find(
      (button) => button.textContent?.trim() === 'Lazio',
    ) as HTMLButtonElement;
    regionButton.click();
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Rome');
  });

  it('should search destinations', () => {
    const input = element.querySelector('#dest-search') as HTMLInputElement;
    input.value = 'venice';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Venice');
  });

  it('should sort destinations by region', () => {
    const select = element.querySelector('#dest-sort') as HTMLSelectElement;
    select.value = 'region';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    const first = element.querySelector('.dest-card h2')?.textContent?.trim();
    expect(first).toBe('Amalfi Coast');
  });

  it('should reset filters and recover from the empty state', () => {
    const input = element.querySelector('#dest-search') as HTMLInputElement;
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(element.querySelector('.dest-empty')).toBeTruthy();

    const reset = element.querySelector('.dest-empty .dest-reset') as HTMLButtonElement;
    reset.click();
    fixture.detectChanges();

    expect(cards().length).toBe(6);
    expect(element.querySelector('.dest-empty')).toBeNull();
  });
});
