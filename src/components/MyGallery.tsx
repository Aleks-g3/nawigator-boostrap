import ImageGallery from 'react-image-gallery';
import type { ReactImageGalleryItem } from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import { withBase } from '../lib/paths';

interface MyGalleryProps {
  photos: string[];
  title: string;
}

export function MyGallery({ photos, title }: MyGalleryProps) {
  const images: ReactImageGalleryItem[] = photos.map((photo, index) => {
    const alt = `${title} — zdjęcie ${index + 1}`;
    return {
      original: withBase(photo),
      thumbnail: withBase(photo),
      originalAlt: alt,
      thumbnailAlt: alt,
    };
  });

  return <ImageGallery items={images} lazyLoad />;
}

export default MyGallery;
