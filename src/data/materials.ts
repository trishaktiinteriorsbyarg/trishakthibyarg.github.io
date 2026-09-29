import type { ImageMetadata } from 'astro';
import paintedPanel from '../assets/materials/painted-panel.jpg';
import carvedWalnut from '../assets/materials/carved-walnut.jpg';
import brassPlaque from '../assets/materials/brass-plaque.jpg';
import stencilCeiling from '../assets/materials/stencil-ceiling.jpg';
import jaali from '../assets/materials/jaali.jpg';
import mintKitchen from '../assets/materials/mint-kitchen.jpg';
import backlitGlass from '../assets/materials/backlit-glass.jpg';
import marble from '../assets/materials/marble-backsplash.jpg';
import brassInlay from '../assets/materials/brass-inlay-ceiling.jpg';
import lacquer from '../assets/materials/lacquer-niche.jpg';

export const materialIds = ['carcass', 'hardware', 'surfaces', 'stone', 'craft'] as const;
export type MaterialId = (typeof materialIds)[number];

// The page's promise is that these grades are facts the studio can be held to,
// so every value stays bracketed until Abhinav supplies the real one.
export interface MaterialGroup {
  id: MaterialId;
  title: string;
  why: string;
  image: ImageMetadata;
  imageAlt: string;
  specs: { label: string; value: string }[];
}

export const materialGroups: MaterialGroup[] = [
  {
    id: 'carcass',
    title: 'Plywood and carcass',
    why: 'The carcass is the part you never see and the part that fails first. Grade is where corners get cut after a quote is signed.',
    image: mintKitchen,
    imageAlt: 'L-shaped kitchen with mint gloss shutters, dark glass uppers and a black counter',
    specs: [
      { label: 'Kitchens and wet areas', value: '[Grade, e.g. BWP IS 710]' },
      { label: 'Wardrobes and storage', value: '[Grade]' },
      { label: 'Brands used', value: '[Brands]' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware',
    why: 'Hinges, channels, handles and latches take the daily wear: every door opened and every drawer pulled.',
    image: brassPlaque,
    imageAlt: 'Panelled pooja doors with brass plaques, handles and a latch',
    specs: [
      { label: 'Hinges and channels', value: '[Brand and series]' },
      { label: 'Kitchen systems', value: '[Brand and series]' },
      { label: 'Handles and latches', value: '[Material, finish]' },
      { label: 'Warranty', value: '[Terms]' },
    ],
  },
  {
    id: 'surfaces',
    title: 'Laminates, lacquer and veneers',
    why: 'Surface finish decides how a room reads in daylight and how it ages under use.',
    image: lacquer,
    imageAlt: 'White gloss wardrobe with a backlit glass niche',
    specs: [
      { label: 'Laminates', value: '[Brand, thickness]' },
      { label: 'Lacquer and acrylic', value: '[Brand, finish]' },
      { label: 'Veneers', value: '[Species, source]' },
      { label: 'Edge banding', value: '[Spec]' },
    ],
  },
  {
    id: 'stone',
    title: 'Stone and counters',
    why: 'Counters take the heaviest daily use in the house, and their joints are the ones everyone sees.',
    image: marble,
    imageAlt: 'Marble-look kitchen backsplash under warm cabinet light',
    specs: [
      { label: 'Counters', value: '[Quartz or granite, thickness]' },
      { label: 'Marble', value: '[Type, finish]' },
      { label: 'Tiles', value: '[Brand, grade]' },
    ],
  },
  {
    id: 'craft',
    title: 'Craft finishes',
    why: 'Art panels, carving, brass and jaali are the parts of a room drawn for one family. The lines below record who makes each one and how.',
    image: paintedPanel,
    imageAlt: 'Floral art panel on a wardrobe shutter, framed in a cusped arch',
    specs: [
      { label: 'Art panels', value: '[Hand-painted, printed or inlaid; who makes them]' },
      { label: 'Carving', value: '[Wood species, hand or CNC]' },
      { label: 'Brass plaques and medallions', value: '[Solid or plated, finish]' },
      { label: 'Jaali screens', value: '[Material, CNC or hand-cut]' },
      { label: 'Stencilled ceilings', value: '[Paint system]' },
    ],
  },
];

/**
 * Close-ups for the material rows. `home: false` keeps a crop off the home page
 * row where the same subject is already on that page: the hero film (white
 * gloss), the Walnut chapter film (art panels) and the arcade (jaali, ceiling).
 */
export const swatches: { image: ImageMetadata; label: string; group: MaterialId; home?: boolean }[] = [
  { image: carvedWalnut, label: 'Carved crest', group: 'craft' },
  { image: brassPlaque, label: 'Brass plaques', group: 'hardware' },
  { image: brassInlay, label: 'Ceiling medallion', group: 'craft' },
  { image: backlitGlass, label: 'Backlit etched glass', group: 'surfaces' },
  { image: marble, label: 'Marble-look backsplash', group: 'stone' },
  { image: lacquer, label: 'White gloss', group: 'surfaces', home: false },
  { image: stencilCeiling, label: 'Stencilled ceiling', group: 'craft', home: false },
  { image: jaali, label: 'Jaali screen', group: 'craft', home: false },
  { image: paintedPanel, label: 'Floral art panel', group: 'craft', home: false },
];
