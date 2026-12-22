// The picture shown when someone shares a link, one per language. Drawn by
// scripts/share-cards/make.sh. Pages with a picture of their own (blog posts
// with a hero image, the case study) use that instead.
//
// The files are cached for a year, so a changed picture needs a new file name.
export const SHARE_CARD_SIZE = { width: 1200, height: 630 };

const SITE = 'https://kunkeconsulting.pl';

export const shareCard = (name: 'pl' | 'en' | 'pragmatiq-pl' | 'pragmatiq-en'): string =>
  `${SITE}/images/share-${name}.jpg`;

/** Only our own cards have a known size; a post's hero image does not. */
export const isShareCard = (url: string): boolean => url.startsWith(`${SITE}/images/share-`);
