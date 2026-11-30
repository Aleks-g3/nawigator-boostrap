/**
 * Minimal type declarations for react-image-gallery, which does not ship its
 * own TypeScript definitions. Only the surface used by this app is declared.
 */
declare module 'react-image-gallery' {
  import type { ComponentType } from 'react';

  export interface ReactImageGalleryItem {
    original: string;
    thumbnail?: string;
    originalAlt?: string;
    thumbnailAlt?: string;
    originalTitle?: string;
    thumbnailTitle?: string;
    description?: string;
    srcSet?: string;
    sizes?: string;
    [key: string]: unknown;
  }

  export interface ReactImageGalleryProps {
    items: ReactImageGalleryItem[];
    [key: string]: unknown;
  }

  const ImageGallery: ComponentType<ReactImageGalleryProps>;
  export default ImageGallery;
}
