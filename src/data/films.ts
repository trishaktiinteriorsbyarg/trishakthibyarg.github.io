import type { ImageMetadata } from 'astro';
import jaali from '../assets/loops/handover-jaali.jpg';
import reeded from '../assets/loops/reeded-wardrobe.jpg';
import ceiling from '../assets/loops/heritage-ceiling.jpg';
import { site } from './site';

export interface FilmCard {
  name: string;
  poster: ImageMetadata;
  label: string;
  caption: string;
  href: string;
}

// Short loops of rooms (no people) cut from the studio's reels, shown as an
// arcade on the home page. Each subject appears nowhere else on that page. Set
// `href` to each reel's URL (instagram.com/reel/<id>/) once known; until then
// they open the profile.
export const arcade: FilmCard[] = [
  { name: 'handover-jaali', poster: jaali, label: 'Carved jaali screen strung with marigold', caption: 'Jaali screen, griha pravesam', href: site.instagram.url },
  { name: 'reeded-wardrobe', poster: reeded, label: 'Tall wardrobe with reeded glass doors beside a doorway strung with marigold', caption: 'Reeded glass wardrobe', href: site.instagram.url },
  { name: 'heritage-ceiling', poster: ceiling, label: 'Stencilled mandala on an ochre ceiling', caption: 'Stencilled mandala ceiling', href: site.instagram.url },
];
