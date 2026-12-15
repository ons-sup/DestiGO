import { describe, expect, it } from 'vitest';
import {
  SPAIN_DISCOVERIES,
  getNextSpainDiscoveryId,
  getPreviousSpainDiscoveryId,
  getRelatedSpainDiscoveries,
  getSpainDiscovery,
} from './spain-discoveries.data';
import { SPAIN_DATA } from './spain.data';

describe('Spain discoveries data', () => {
  it('has unique ids and complete core content', () => {
    const ids = new Set(SPAIN_DISCOVERIES.map((discovery) => discovery.id));
    expect(ids.size).toBe(SPAIN_DISCOVERIES.length);

    for (const discovery of SPAIN_DISCOVERIES) {
      expect(discovery.title.length).toBeGreaterThan(0);
      expect(discovery.description.length).toBeGreaterThan(0);
      expect(discovery.heroImage.startsWith('/images/spain/')).toBe(true);
      expect(discovery.body.length).toBeGreaterThan(0);
    }
  });

  it('covers food, art and culture', () => {
    expect(SPAIN_DISCOVERIES.filter((d) => d.category === 'food').length).toBeGreaterThan(8);
    expect(SPAIN_DISCOVERIES.filter((d) => d.category === 'art').length).toBeGreaterThan(4);
    expect(SPAIN_DISCOVERIES.filter((d) => d.category === 'culture').length).toBeGreaterThan(0);
    expect(SPAIN_DISCOVERIES.filter((d) => d.category === 'wine').length).toBe(6);
  });

  it('only references real Spain destinations', () => {
    const destinationIds = new Set(SPAIN_DATA.destinations.map((d) => d.id));
    for (const discovery of SPAIN_DISCOVERIES) {
      for (const destinationId of discovery.relatedDestinationIds) {
        expect(destinationIds.has(destinationId), destinationId).toBe(true);
      }
    }
  });

  it('provides lookup, related and previous/next helpers', () => {
    const first = SPAIN_DISCOVERIES[0];
    expect(getSpainDiscovery(first.id)).toEqual(first);
    expect(getRelatedSpainDiscoveries(first.id).length).toBeGreaterThan(0);
    expect(getPreviousSpainDiscoveryId(first.id)).toBeUndefined();
    expect(getNextSpainDiscoveryId(first.id)).toBe(SPAIN_DISCOVERIES[1].id);
  });
});
