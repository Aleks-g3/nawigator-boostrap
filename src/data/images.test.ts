import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import path from 'node:path';
import rawDimensions from './image-dimensions.json';
import {
  attractions,
  cards,
  homeIconImage,
  logoImage,
  routeMapImage,
  socials,
  tabs,
} from './site';

const dimensions = rawDimensions as Record<
  string,
  { width: number; height: number }
>;

const images = [
  ...tabs.flatMap((tab) => tab.photos),
  ...cards.map((card) => card.image),
  ...attractions.map((attraction) => attraction.image),
  ...socials.map((social) => social.icon),
  logoImage,
  homeIconImage,
  routeMapImage,
];

describe('images', () => {
  it('references every image as an optimized WebP file', () => {
    for (const src of images) {
      expect(src).toMatch(/^\/images\/.+\.webp$/);
    }
  });

  it('has manifest dimensions and a file on disk for every image', () => {
    for (const src of images) {
      expect(dimensions[src], `missing manifest entry for ${src}`).toBeDefined();
      const file = path.join(
        process.cwd(),
        'public',
        src.replace(/^\//, ''),
      );
      expect(existsSync(file), `missing file for ${src}`).toBe(true);
    }
  });

  it('does not reference the same image twice', () => {
    expect(new Set(images).size).toBe(images.length);
  });
});
