import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SpainDestinationsComponent } from './spain-destinations.component';

describe('SpainDestinationsComponent', () => {
  let fixture: ComponentFixture<SpainDestinationsComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpainDestinationsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SpainDestinationsComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function cards(): NodeListOf<HTMLElement> {
    return element.querySelectorAll('.es-card');
  }

  it('should create and render all six destinations', () => {
    expect(fixture.componentInstance).toBeTruthy();
    expect(cards().length).toBe(6);
  });

  it('should link every card to its Spain detail route', () => {
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    for (const id of ['madrid', 'barcelona', 'seville', 'valencia', 'granada', 'mallorca']) {
      expect(hrefs).toContain(`/spain/destinations/${id}`);
    }
  });

  it('should filter by region', () => {
    const button = Array.from(element.querySelectorAll('.es-filter')).find(
      (item) => item.textContent?.trim() === 'Catalonia',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Barcelona');
  });

  it('should search destinations', () => {
    const input = element.querySelector('#search-input') as HTMLInputElement;
    input.value = 'valencia';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(cards().length).toBe(1);
    expect(element.textContent).toContain('Valencia');
  });

  it('should sort destinations by region', () => {
    const select = element.querySelector('#sort-select') as HTMLSelectElement;
    select.value = 'region';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(element.querySelector('.es-card h2')?.textContent?.trim()).toBe('Granada');
  });

  it('should reset filters and recover from the empty state', () => {
    const input = element.querySelector('#search-input') as HTMLInputElement;
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(element.querySelector('.es-empty')).toBeTruthy();

    (element.querySelector('.es-empty .es-reset') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(cards().length).toBe(6);
    expect(element.querySelector('.es-empty')).toBeNull();
  });
});
