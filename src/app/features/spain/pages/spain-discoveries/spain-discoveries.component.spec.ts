import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SpainDiscoveriesComponent } from './spain-discoveries.component';
import { SPAIN_DISCOVERIES } from '../../data/spain-discoveries.data';

describe('SpainDiscoveriesComponent', () => {
  let fixture: ComponentFixture<SpainDiscoveriesComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpainDiscoveriesComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SpainDiscoveriesComponent);
    fixture.detectChanges();
    element = fixture.nativeElement as HTMLElement;
  });

  function cards(): NodeListOf<HTMLElement> {
    return element.querySelectorAll('.disc-card');
  }

  it('should render every discovery with a detail link', () => {
    expect(cards().length).toBe(SPAIN_DISCOVERIES.length);
    const hrefs = Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain(`/spain/discover/${SPAIN_DISCOVERIES[0].id}`);
  });

  it('should filter by category', () => {
    const foodCount = SPAIN_DISCOVERIES.filter((d) => d.category === 'food').length;
    const button = Array.from(element.querySelectorAll('.disc-filters button')).find(
      (item) => item.textContent?.trim() === 'Food',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(cards().length).toBe(foodCount);
  });

  it('should filter the wine catalogue', () => {
    const button = Array.from(element.querySelectorAll('.disc-filters button')).find(
      (item) => item.textContent?.trim() === 'Wine',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();

    expect(cards().length).toBe(6);
  });

  it('should search discoveries', () => {
    const target = SPAIN_DISCOVERIES[0];
    const input = element.querySelector('#disc-search') as HTMLInputElement;
    input.value = target.title;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(cards().length).toBeGreaterThan(0);
    expect(element.textContent).toContain(target.title);
  });

  it('should sort by category', () => {
    const select = element.querySelector('#disc-sort') as HTMLSelectElement;
    select.value = 'category';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(element.querySelector('.disc-card__badge')?.textContent?.trim()).toBe(
      'Art & architecture',
    );
  });

  it('should reset filters and recover from the empty state', () => {
    const input = element.querySelector('#disc-search') as HTMLInputElement;
    input.value = 'zzzz';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(element.querySelector('.disc-empty')).toBeTruthy();

    (element.querySelector('.disc-empty .disc-reset') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(cards().length).toBe(SPAIN_DISCOVERIES.length);
  });
});
