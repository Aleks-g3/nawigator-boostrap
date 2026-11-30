import rawDimensions from '../data/image-dimensions.json';

interface ImageSize {
  width: number;
  height: number;
}

const dimensions = rawDimensions as Record<string, ImageSize>;

export function imageSize(src: string): ImageSize | undefined {
  return dimensions[src];
}

export function heightForWidth(src: string, width: number): number | undefined {
  const size = dimensions[src];
  if (!size) return undefined;
  return Math.round((size.height / size.width) * width);
}
