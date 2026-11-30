/**
 * Data-driven content for the D.W. Nawigator marketing site.
 *
 * All images live under `public/images/` and are referenced as URL string paths
 * (`/images/...`) rather than bundled imports, so the ~40 MB of photos stays out
 * of the JavaScript bundle. At render time the base path is applied via
 * `withBase` (see `src/lib/paths.ts`) so the same paths work in local dev (`/`)
 * and under the GitHub Pages sub-path (`/nawigator-boostrap/`).
 */

export interface ContactInfo {
  name: string;
  street: string;
  city: string;
  phone: string;
}

export interface GalleryTab {
  key: string;
  title: string;
  photos: string[];
}

export interface HomeCard {
  image: string;
  title: string;
  text: string;
}

export interface Attraction {
  image: string;
  title: string;
  link: string;
}

export interface SocialLink {
  icon: string;
  url: string;
  alt: string;
}

export const contact: ContactInfo = {
  name: 'D.W. Nawigator',
  street: 'ul. Nowa 70',
  city: '80-105 Ostrowo',
  phone: 'kom. 506-211-876',
};

export const tabs: GalleryTab[] = [
  {
    key: 'rooms',
    title: 'Pokoje',
    photos: [
      '/images/rooms/DSC_0059-1024x683.webp',
      '/images/rooms/DSC_0061-1024x683.webp',
      '/images/rooms/DSC_0070-1024x683.webp',
      '/images/rooms/DSC_0071-1024x683.webp',
      '/images/rooms/DSC_0078-1024x683.webp',
      '/images/rooms/DSC_0082-1024x683.webp',
      '/images/rooms/DSC_0084-1024x683.webp',
      '/images/rooms/DSC_0085-1024x683.webp',
    ],
  },
  {
    key: 'hall',
    title: 'Hol',
    photos: [
      '/images/hall/DSC_0130-1024x683.webp',
      '/images/hall/DSC_0133-1024x683.webp',
    ],
  },
  {
    key: 'kitchen',
    title: 'Kuchnia',
    photos: [
      '/images/kitchen/DSC_0159-1024x683.webp',
      '/images/kitchen/DSC_0160-1024x683.webp',
      '/images/kitchen/DSC_0161-1024x683.webp',
    ],
  },
  {
    key: 'surroundings',
    title: 'Otoczenie',
    photos: [
      '/images/surroundings/DSC_0166.webp',
      '/images/surroundings/DSC_0196.webp',
      '/images/surroundings/DSC_0197.webp',
      '/images/surroundings/DSC_0224.webp',
      '/images/surroundings/DSC_0226.webp',
      '/images/surroundings/DSC_0942-1024x683.webp',
      '/images/surroundings/IMG_1965-1024x768.webp',
    ],
  },
];

export const cards: HomeCard[] = [
  {
    image: '/images/plac-zabaw.webp',
    title: 'PLAC ZABAW',
    text: 'Dla najmłodszych atrakcja zapewniona w formie kolorowego placu zabaw',
  },
  {
    image: '/images/kuchnia.webp',
    title: 'WSPÓLNA KUCHNIA',
    text: 'Dla gości dostępna jest w pełni wyposażona kuchnia do codziennego użytku',
  },
  {
    image: '/images/parking.webp',
    title: 'PARKING',
    text: 'Dla użytku gości posiadamy darmowy parking przy budynku.',
  },
];

export const attractions: Attraction[] = [
  {
    image: '/images/latarnia.webp',
    title: 'LATARNIA MORSKA W ROZERWIU',
    link: 'http://www.tpnmm.pl/latarnie/rozewie',
  },
  {
    image: '/images/motylarnia.webp',
    title: 'MOTYLARNIA W ROZEWIU',
    link: 'https://motylarnia-rozewie.pl/',
  },
  {
    image: '/images/ocean-park.webp',
    title: 'OCEAN PARK WE WŁADYSŁAWOWIE',
    link: 'http://www.oceanpark.pl/',
  },
  {
    image: '/images/plaza.webp',
    title: 'PLAŻA',
    link: 'https://www.rozewie.pl/atrakcje/plaza-w-rozewiu',
  },
  {
    image: '/images/park-miniatur.webp',
    title: 'PARK MINIATUR LATARNI MORSKICH I DOM DO GÓRY NOGAMI',
    link: 'http://www.blizapark.pl/',
  },
  {
    image: '/images/woda.webp',
    title: 'SPORTY WODNE',
    link: 'https://www.karwia.com/atrakcje/wodne-atrakcje-baltyku-940',
  },
  {
    image: '/images/r10.webp',
    title: 'MALOWNICZE TRASY ROWEROWE',
    link: 'https://gmina.puck.pl/pomorskie-trasy-rowerowe-o-znaczeniu-miedzynarodowym-r10-i-wislana-trasa-rowerowa-r9/?fbclid=IwAR1V_u4xplOEN_WcBItHMdUfxo7QBhMZHF52mCqbgk4AqSNlKV4i3WJB2UQ',
  },
];

export const socials: SocialLink[] = [
  {
    icon: '/images/fb.webp',
    url: 'https://www.facebook.com/Dom-wczasowy-Nawigator-112227893780906',
    alt: 'Facebook',
  },
  {
    icon: '/images/insta.webp',
    url: 'https://www.instagram.com/wczasy_nawigator/',
    alt: 'Instagram',
  },
];

/** Header logo shown at the top of the navbar. */
export const logoImage = '/images/logo.webp';

/** Icon used for the "home" navigation link. */
export const homeIconImage = '/images/Home-icon.svg.webp';

/** Route map image shown in the "O nas" section. */
export const routeMapImage = '/images/trasa.webp';
