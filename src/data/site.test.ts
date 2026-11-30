import { describe, it, expect } from 'vitest';
import {
  contact,
  tabs,
  cards,
  attractions,
  socials,
} from './site';
import { withBase } from '../lib/paths';

describe('site data', () => {
  it('exposes the guesthouse contact information', () => {
    expect(contact.name).toBe('D.W. Nawigator');
    expect(contact.street).toBe('ul. Nowa 70');
    expect(contact.city).toBe('80-105 Ostrowo');
    expect(contact.phone).toContain('506-211-876');
  });

  it('defines the four gallery tabs with photos', () => {
    expect(tabs.map((t) => t.key)).toEqual([
      'rooms',
      'hall',
      'kitchen',
      'surroundings',
    ]);
    expect(tabs.map((t) => t.title)).toEqual([
      'Pokoje',
      'Hol',
      'Kuchnia',
      'Otoczenie',
    ]);
    for (const tab of tabs) {
      expect(tab.photos.length).toBeGreaterThan(0);
      for (const photo of tab.photos) {
        expect(photo).toMatch(/^\/images\//);
      }
    }
  });

  it('defines the home cards and attractions with links', () => {
    expect(cards).toHaveLength(3);
    expect(cards.map((c) => c.title)).toEqual([
      'PLAC ZABAW',
      'WSPÓLNA KUCHNIA',
      'PARKING',
    ]);

    expect(attractions).toHaveLength(7);
    for (const attraction of attractions) {
      expect(attraction.link).toMatch(/^https?:\/\//);
    }
  });

  it('defines the social links with icons', () => {
    expect(socials).toHaveLength(2);
    for (const social of socials) {
      expect(social.url).toMatch(/^https:\/\//);
      expect(social.icon).toMatch(/^\/images\//);
    }
  });
});

describe('withBase', () => {
  it('strips the leading slash and prepends the base path', () => {
    // Vitest sets BASE_URL to '/' in the test environment.
    expect(withBase('/images/foo.webp')).toBe('/images/foo.webp');
  });
});
