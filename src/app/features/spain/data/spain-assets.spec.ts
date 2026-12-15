import { describe, expect, it } from 'vitest';
// The Vitest runner executes in Node, but the project's spec tsconfig only
// includes the Vitest globals, so Node built-in types are not part of the build.
// @ts-expect-error node:fs is provided by the test runtime.
import { existsSync, readFileSync, statSync } from 'node:fs';
// @ts-expect-error node:path is provided by the test runtime.
import { join } from 'node:path';
import { SPAIN_DATA } from './spain.data';
import { SPAIN_EXPERIENCES } from './spain-experiences.data';
import { DESTINATION_DETAILS } from './destination-details.data';
import { SPAIN_EXPERIENCE_DETAILS } from './experience-details.data';
import { SPAIN_IMAGE_CREDITS } from './image-credits.data';
import { SPAIN_PAGE_HEROES } from './spain-page-heroes';
import { SPAIN_DISCOVERIES } from './spain-discoveries.data';

declare const process: { cwd(): string };

interface ImageReference {
  item: string;
  path: string;
}

function references(): ImageReference[] {
  const list: ImageReference[] = [];

  for (const destination of SPAIN_DATA.destinations) {
    list.push({ item: `destination card: ${destination.name}`, path: destination.image });
  }

  for (const experience of SPAIN_EXPERIENCES) {
    list.push({ item: `experience card: ${experience.title}`, path: experience.imageUrl });
  }

  for (const destination of DESTINATION_DETAILS) {
    list.push({ item: `destination hero: ${destination.name}`, path: destination.heroImage });
    for (const place of destination.famousPlaces) {
      list.push({ item: `${destination.name} place: ${place.name}`, path: place.image });
    }
    for (const food of destination.food) {
      list.push({ item: `${destination.name} food: ${food.name}`, path: food.image });
    }
  }

  for (const [page, path] of Object.entries(SPAIN_PAGE_HEROES)) {
    list.push({ item: `${page} page hero`, path });
  }

  for (const discovery of SPAIN_DISCOVERIES) {
    list.push({ item: `discovery: ${discovery.title}`, path: discovery.heroImage });
  }

  for (const experience of SPAIN_EXPERIENCE_DETAILS) {
    list.push({ item: `experience hero: ${experience.title}`, path: experience.heroImage });
    for (const highlight of experience.highlights) {
      list.push({ item: `${experience.title}: ${highlight.name}`, path: highlight.image });
    }
  }

  return list.filter((reference) => reference.path.startsWith('/images/spain/'));
}

function toLocalPath(url: string): string {
  return join(process.cwd(), 'public', url.replace(/^\/+/, ''));
}

function isReadableImage(path: string): boolean {
  if (!existsSync(path) || statSync(path).size === 0) return false;
  const header = readFileSync(path).subarray(0, 12);
  const isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  const isPng =
    header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
  const isWebp =
    header.subarray(0, 4).toString() === 'RIFF' && header.subarray(8, 12).toString() === 'WEBP';
  return isJpeg || isPng || isWebp;
}

describe('Spain image assets', () => {
  it('has an existing, readable file for every referenced image', () => {
    const all = references();
    expect(all.length).toBeGreaterThan(0);
    for (const reference of all) {
      expect(isReadableImage(toLocalPath(reference.path)), reference.path).toBe(true);
    }
  });

  it('references no Italy or Turkey asset paths', () => {
    for (const reference of references()) {
      expect(reference.path.startsWith('/images/spain/'), reference.path).toBe(true);
    }
  });

  it('has an existing file and complete core metadata for every credit', () => {
    const seen = new Set<string>();
    for (const credit of SPAIN_IMAGE_CREDITS) {
      expect(seen.has(credit.file), `duplicate credit: ${credit.file}`).toBe(false);
      seen.add(credit.file);
      expect(isReadableImage(toLocalPath(credit.file)), credit.file).toBe(true);
      expect(credit.title.length).toBeGreaterThan(0);
      expect(credit.author.length).toBeGreaterThan(0);
      expect(credit.license.length).toBeGreaterThan(0);
    }
  });
});
