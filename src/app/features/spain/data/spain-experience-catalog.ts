import { SPAIN_EXPERIENCES } from './spain-experiences.data';
import { SPAIN_EXPERIENCE_DETAILS } from './experience-details.data';

export type SpainExperienceKind = 'experience' | 'guide';

export interface SpainExperienceCatalogItem {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  location: string;
  kind: SpainExperienceKind;
}

export const SPAIN_EXPERIENCE_CATALOG: SpainExperienceCatalogItem[] = [
  ...SPAIN_EXPERIENCES.map((experience) => ({
    id: experience.id,
    title: experience.title,
    description: experience.description,
    category: experience.category,
    image: experience.imageUrl,
    location: experience.relatedDestination,
    kind: 'experience' as const,
  })),
  ...SPAIN_EXPERIENCE_DETAILS.map((experience) => ({
    id: experience.id,
    title: experience.title,
    description: experience.description,
    category: experience.category,
    image: experience.heroImage,
    location: experience.whereToTry[0]?.destinationName ?? 'Spain',
    kind: 'guide' as const,
  })),
];

export function getSpainExperienceCatalogItem(
  id: string,
): SpainExperienceCatalogItem | undefined {
  return SPAIN_EXPERIENCE_CATALOG.find((experience) => experience.id === id);
}
