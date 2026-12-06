/**
 * Every photo on the site, in one place. Replace a file in public/images (or point
 * a value at another URL) to change it everywhere.
 *
 * All photos: Unsplash License (free for commercial use, no permission needed).
 * Credits are listed in README.md → "Photography".
 */
export const images = {
  /** The cover: a tall gown portrait, flush left on desktop, first on phones. */
  hero: {
    src: '/images/hero-gown-1200.webp',
    srcSet: '/images/hero-gown-900.webp 900w, /images/hero-gown-1200.webp 1200w',
    alt: 'The beaded back of an open-back gown, worn by someone standing at a curtained window in soft daylight',
  },
  /** The small inset low in the cover's right column. */
  lace: {
    src: '/images/lace-detail-720.webp',
    alt: 'A close-up of scalloped ivory lace over a soft blush lining',
  },
  /** Beside "Prepare for your appointment". */
  atelier: {
    src: '/images/atelier-window-1000.webp',
    alt: 'Someone in a fitted ivory gown with a short train, standing by a tall window in a bright white room',
  },
  /** The strip above the hours band. */
  rack: {
    src: '/images/gown-rack-1400.webp',
    srcSet: '/images/gown-rack-800.webp 800w, /images/gown-rack-1400.webp 1400w',
    alt: 'The hems of a row of white and ivory gowns, tulle and lace, hanging just above a pale carpet',
  },
}
