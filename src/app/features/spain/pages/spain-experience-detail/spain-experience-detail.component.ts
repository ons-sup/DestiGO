import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { SafeImageComponent } from '../../components/safe-image/safe-image.component';
import {
  getSpainExperience,
  getSpainExperienceCategoryLabel,
} from '../../data/spain-experiences.data';
import { getExperienceDetail } from '../../data/experience-details.data';
import { SPAIN_EXPERIENCES } from '../../data/spain-experiences.data';

@Component({
  selector: 'app-spain-experience-detail',
  standalone: true,
  imports: [RouterLink, SafeImageComponent],
  templateUrl: './spain-experience-detail.component.html',
  styleUrl: './spain-experience-detail.component.css',
})
export class SpainExperienceDetailComponent {
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly experience = computed(() => getSpainExperience(this.id()));
  readonly detail = computed(() => getExperienceDetail(this.id()));
  readonly notFound = computed(() => !this.experience() && !this.detail());

  readonly relatedExperiences = computed(() => {
    const exp = this.experience();
    if (!exp) return [];
    return SPAIN_EXPERIENCES.filter(
      (e) => e.category === exp.category && e.id !== exp.id
    );
  });

  readonly categoryLabel = getSpainExperienceCategoryLabel;

  labelFor(category: string): string {
    return getSpainExperienceCategoryLabel(category);
  }

  readonly shareData = computed(() => {
    const exp = this.experience();
    const det = this.detail();
    if (!exp && !det) return null;
    const item = (exp ?? det) as { title: string; description: string };
    return {
      title: item.title,
      text: item.description,
      url: typeof window !== 'undefined' ? window.location.href : '',
    };
  });

  readonly shareCopied = signal(false);
  readonly shareError = signal('');

  async share(): Promise<void> {
    const data = this.shareData();
    if (!data) return;

    this.shareError.set('');

    if (typeof navigator !== 'undefined' && typeof (navigator as any).share === 'function') {
      try {
        await (navigator as any).share(data);
        return;
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return;
        }
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(data.url);
        this.shareCopied.set(true);
        setTimeout(() => this.shareCopied.set(false), 2000);
        return;
      } catch {
        this.shareError.set('Unable to copy link. Please copy the URL manually.');
      }
    } else {
      this.shareError.set('Sharing is not supported on this device.');
    }
  }
}
