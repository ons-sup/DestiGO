import { describe, expect, it } from 'vitest';
// The Vitest runner executes in Node, but the project's spec tsconfig only
// includes the Vitest globals, so Node built-in types are not part of the build.
// @ts-expect-error node:fs is provided by the test runtime.
import { existsSync } from 'node:fs';
// @ts-expect-error node:path is provided by the test runtime.
import { join } from 'node:path';

declare const process: { cwd(): string };
import { DESTINATION_DETAILS } from './destination-details.data';
import { EXPERIENCE_DETAILS } from './experience-details.data';
import { ITALY_IMAGE_CREDITS } from './image-credits.data';
import { ITALY_ABOUT_SECTIONS } from './italy-about.data';
import { ITALY_DESTINATIONS } from '../../../core/data/italy-destinations';
import { ITALY_EXPERIENCES } from '../../../pages/experiences/experience.data';

interface ImageReference {
  item: string;
  path: string;
}

function destinationDetailReferences(): ImageReference[] {
  const references: ImageReference[] = [];
  for (const destination of DESTINATION_DETAILS) {
    references.push({ item: `${destination.id} hero`, path: destination.heroImage });
    for (const place of destination.famousPlaces) {
      references.push({ item: `${destination.id} place: ${place.name}`, path: place.image });
    }
    for (const food of destination.food) {
      references.push({ item: `${destination.id} food: ${food.name}`, path: food.image });
    }
  }
  return references;
}

function experienceDetailReferences(): ImageReference[] {
  const references: ImageReference[] = [];
  for (const experience of EXPERIENCE_DETAILS) {
    references.push({ item: `${experience.id} hero`, path: experience.heroImage });
    for (const highlight of experience.highlights) {
      references.push({
        item: `${experience.id} highlight: ${highlight.name}`,
        path: highlight.image,
      });
    }
  }
  return references;
}

function listingReferences(): ImageReference[] {
  return [
    ...ITALY_DESTINATIONS.map((destination) => ({
      item: `listing destination: ${destination.name}`,
      path: destination.imageUrl,
    })),
    ...ITALY_EXPERIENCES.map((experience) => ({
      item: `listing experience: ${experience.title}`,
      path: experience.imageUrl,
    })),
  ];
}

function aboutReferences(): ImageReference[] {
  return ITALY_ABOUT_SECTIONS.filter((section) => !!section.image).map((section) => ({
    item: `about: ${section.title}`,
    path: section.image as string,
  }));
}

const ALL_REFERENCES: ImageReference[] = [
  ...destinationDetailReferences(),
  ...experienceDetailReferences(),
  ...listingReferences(),
  ...aboutReferences(),
].filter((reference) => reference.path.startsWith('/'));

function toLocalPath(url: string): string {
  return join(process.cwd(), 'public', url.replace(/^\/+/, ''));
}

function groupByPath(references: ImageReference[]): Map<string, ImageReference[]> {
  const groups = new Map<string, ImageReference[]>();
  for (const reference of references) {
    const group = groups.get(reference.path) ?? [];
    group.push(reference);
    groups.set(reference.path, group);
  }
  return groups;
}

describe('Italy image assets', () => {
  it('has an existing local file for every referenced image', () => {
    for (const reference of ALL_REFERENCES) {
      expect(existsSync(toLocalPath(reference.path)), reference.path).toBe(true);
    }
  });

  it('uses each newly acquired Italy image once within each page collection', () => {
    const collections = [
      destinationDetailReferences(),
      experienceDetailReferences(),
      listingReferences(),
      aboutReferences(),
    ];

    for (const collection of collections) {
      const newAssets = collection.filter((reference) =>
        reference.path.startsWith('/images/italy/'),
      );
      for (const [path, references] of groupByPath(newAssets)) {
        const items = new Set(references.map((reference) => reference.item));
        expect(items.size, path).toBe(1);
      }
    }
  });

  it('has a credit entry for every newly acquired Italy image', () => {
    const creditedPaths = new Set(ITALY_IMAGE_CREDITS.map((credit) => credit.path));
    const referencedNewAssets = new Set(
      ALL_REFERENCES.map((reference) => reference.path).filter((path) =>
        path.startsWith('/images/italy/'),
      ),
    );

    for (const path of referencedNewAssets) {
      expect(creditedPaths.has(path), path).toBe(true);
    }
  });

  it('has complete credit metadata and existing files for every credit', () => {
    const seen = new Set<string>();

    for (const credit of ITALY_IMAGE_CREDITS) {
      expect(seen.has(credit.path), `duplicate credit: ${credit.path}`).toBe(false);
      seen.add(credit.path);
      expect(existsSync(toLocalPath(credit.path)), credit.path).toBe(true);
      expect(credit.sourcePage).toMatch(/^https:\/\//);
      expect(credit.creator.length).toBeGreaterThan(0);
      expect(credit.source.length).toBeGreaterThan(0);
      expect(credit.license.length).toBeGreaterThan(0);
      expect(credit.licenseUrl).toMatch(/^https:\/\//);
      expect(credit.contentItem.length).toBeGreaterThan(0);
    }
  });
});
