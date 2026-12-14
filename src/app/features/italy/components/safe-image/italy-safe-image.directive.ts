import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

@Directive({
  selector: 'img[appItalySafeImage]',
  standalone: true,
  host: { '[class.italy-image-fallback]': 'failed' },
})
export class ItalySafeImageDirective {
  private readonly image = inject<ElementRef<HTMLImageElement>>(ElementRef);

  readonly fallbackLabel = input('');

  failed = false;

  @HostListener('error')
  onError(): void {
    if (this.failed) return;
    this.failed = true;

    const image = this.image.nativeElement;
    const label = this.fallbackLabel() || image.alt || 'Travel image';

    image.src = this.fallbackSource(label);
    image.alt = label;
    image.title = label;
  }

  private fallbackSource(label: string): string {
    const text = escapeXml(label.length > 60 ? `${label.slice(0, 57)}…` : label);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#f4efe6"/>
      <rect x="24" y="24" width="752" height="552" rx="16" fill="none" stroke="#d8cfc0" stroke-width="2"/>
      <text x="400" y="282" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#6b645b">Image unavailable</text>
      <text x="400" y="326" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#9a9186">${text}</text>
      <rect x="372" y="370" width="18" height="46" fill="#009246"/>
      <rect x="390" y="370" width="18" height="46" fill="#f1f2f1"/>
      <rect x="408" y="370" width="18" height="46" fill="#ce2b37"/>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }
}
