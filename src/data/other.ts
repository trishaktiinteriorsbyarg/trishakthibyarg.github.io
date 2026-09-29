import type { ImageMetadata } from 'astro';
import lotus from '../assets/other/lotus-jaali.jpg';
import arch from '../assets/other/arch-screens.jpg';
import portal from '../assets/other/wood-portal.jpg';
import pooja from '../assets/other/backlit-pooja.jpg';
import kitchen from '../assets/other/champagne-kitchen.jpg';
import wardrobe from '../assets/other/champagne-wardrobe.jpg';

// Rooms from other homes, sent from site. Shown small and captioned by what is
// in the frame, until these projects have their own case studies. Verticals are
// corrected and stray site objects removed by scripts/straighten.py.
export const otherWork: { image: ImageMetadata; alt: string; caption: string }[] = [
  { image: pooja, alt: 'Backlit pooja panel with an etched om, bells and kalash, framed in wood between lit shelves', caption: 'Backlit pooja panel' },
  { image: lotus, alt: 'Pooja door with a lotus and triangle jaali pattern and brass bells', caption: 'Lotus jaali pooja door' },
  { image: arch, alt: 'Arched opening flanked by white screens of reeded glass', caption: 'Arched opening, reeded glass screens' },
  { image: portal, alt: 'Wood-finish portal curving into a floating console under a marble-look panel', caption: 'Wood-finish portal and floating console' },
  { image: kitchen, alt: 'Champagne kitchen with glass uppers and a lit plinth', caption: 'Champagne kitchen, lit plinth' },
  { image: wardrobe, alt: 'Champagne wardrobe with inlay lines and a lit glass study unit', caption: 'Wardrobe with a lit study unit' },
];
