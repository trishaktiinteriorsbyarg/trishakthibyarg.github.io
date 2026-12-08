import type { ImageMetadata } from 'astro';
import templeImg from '../assets/work/heritage/temple.jpg';
import jaaliMarigold from '../assets/work/heritage/jaali-marigold.jpg';
import poojaDoors from '../assets/work/heritage/pooja-doors.jpg';
import poojaNiche from '../assets/work/white/pooja-niche.jpg';
import backlitPooja from '../assets/other/backlit-pooja.jpg';
import lotusJaali from '../assets/other/lotus-jaali.jpg';
import wardrobeWall from '../assets/work/heritage/wardrobe-wall.jpg';
import cornerWardrobes from '../assets/work/heritage/corner-wardrobes.jpg';
import ceiling from '../assets/work/heritage/ceiling.jpg';
import archScreens from '../assets/other/arch-screens.jpg';
import whiteKitchen from '../assets/work/white/kitchen.jpg';
import whiteBedroom from '../assets/work/white/bedroom.jpg';
import greenWardrobe from '../assets/work/white/green-wardrobe.jpg';
import champagneKitchen from '../assets/other/champagne-kitchen.jpg';
import champagneWardrobe from '../assets/other/champagne-wardrobe.jpg';
import mintKitchen from '../assets/materials/mint-kitchen.jpg';
import pendantKitchen from '../assets/diary/kitchen-3.jpg';
import chhatriPanel from '../assets/work/heritage/chhatri-panel.jpg';
import peacockPanel from '../assets/work/heritage/peacock-panel.jpg';
import tvUnit from '../assets/work/heritage/tv-unit.jpg';
import displayUnit from '../assets/work/heritage/display.jpg';
import medallion from '../assets/materials/brass-inlay-ceiling.jpg';
import woodPortal from '../assets/other/wood-portal.jpg';
import mural from '../assets/work/white/mural-wide.jpg';

interface Photo {
  src: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Service {
  slug: string;
  name: string;
  /** Page <title>, before the studio name. */
  title: string;
  description: string;
  h1: string;
  lede: string;
  cover: Photo;
  sections: { title: string; body: string }[];
  gallery: Photo[];
  faqs: { q: string; a: string }[];
  project: { href: string; label: string };
  /** Reels from src/data/videos.ts that show this kind of work. */
  videoIds?: string[];
}

// Answers repeat only terms the studio already commits to. No prices, durations
// or counts here until Abhinav supplies them.
const quote = {
  q: 'How is the quote worked out?',
  a: 'We measure the site first, then cost the work item by item. The terms go into a written agreement that both sides sign. The price stays fixed unless you change the scope.',
};
const support = {
  q: 'What happens after handover?',
  a: 'You have one year of support after handover. When you report a problem, we respond within 48 hours.',
};

export const services: Service[] = [
  {
    slug: 'villa-interiors-hyderabad',
    name: 'Villa interiors',
    title: 'Villa interior designers in Hyderabad',
    description: 'Villa and independent house interiors in Hyderabad, designed in 3D and built by one studio. Itemised quote, signed agreement, one year of support.',
    h1: 'Villa interiors in Hyderabad.',
    lede: 'Design and execution for villas and independent houses, with one studio responsible for both.',
    cover: { src: archScreens, alt: 'Arched opening flanked by white screens of reeded glass', caption: 'Arched opening with reeded glass' },
    sections: [
      { title: 'One design across every floor', body: 'A villa has more rooms, longer sight lines and often a stair joining them. We plan the living areas, bedrooms, kitchen and pooja together, so that finishes carry from one floor to the next.' },
      { title: 'Craft where it will be seen', body: 'Larger walls and ceilings leave room for detail. Our homes include art-panel wardrobe doors, a carved pooja temple, jaali screens and a stencilled mandala ceiling.' },
      { title: 'Materials you have checked', body: 'You are invited to inspect and approve the material before work starts. What is written in your documents is what goes into the house.' },
    ],
    gallery: [
      { src: wardrobeWall, alt: 'Bedroom wall of walnut-finish wardrobes with floral and peacock art panels', caption: 'Wardrobe wall with art panels' },
      { src: ceiling, alt: 'Stencilled dark floral mandala on an ochre ceiling', caption: 'Stencilled mandala ceiling' },
      { src: cornerWardrobes, alt: 'Corner wardrobes in walnut-finish joinery with peacock and floral art panels', caption: 'Wardrobes from the Walnut Residence' },
      { src: tvUnit, alt: 'Panelled TV wall with carved crests and lit arched shelves beside it', caption: 'TV wall with carved crests' },
      { src: templeImg, alt: 'Carved pooja temple under a jaali canopy', caption: 'Carved pooja temple' },
      { src: medallion, alt: 'Square brass-finish medallion in a white ceiling', caption: 'Brass-finish ceiling medallion' },
    ],
    faqs: [
      { q: 'Do you handle both design and construction of the interiors?', a: 'Yes. We prepare the layouts, elevations and 3D views, then run the carpentry, finishes, stone, lighting and craft work on site.' },
      quote,
      support,
    ],
    project: { href: '/work/walnut-residence/', label: 'See the Walnut Residence' },
    videoIds: ['DeTSqzszLUH'],
  },
  {
    slug: '3bhk-4bhk-interiors-hyderabad',
    name: '3BHK and 4BHK interiors',
    title: '3BHK and 4BHK interiors in Hyderabad',
    description: 'Interior design and execution for 3BHK and 4BHK apartments in Hyderabad: kitchens, wardrobes, living and pooja. See it in 3D before work starts.',
    h1: '3BHK and 4BHK interiors in Hyderabad.',
    lede: 'Kitchens, wardrobes, living rooms and pooja units for apartments, measured on site and drawn in 3D first.',
    cover: { src: champagneKitchen, alt: 'Champagne kitchen with glass uppers and a lit plinth', caption: 'Kitchen with a lit plinth' },
    sections: [
      { title: 'Storage planned to the room', body: 'We measure every wall, beam and window before drawing. Wardrobes can run to the ceiling with lofts above, wrap a window seat or hold a study unit.' },
      { title: 'A kitchen that suits how you cook', body: 'We plan the counter, the tall storage and the lighting together. Recent kitchens have glass uppers, lit plinths and lofts for what you use less often.' },
      { title: 'See it before it is built', body: 'You get a 3D design before work starts. Changes are made on the drawings, and nothing is cut until you sign the final set.' },
    ],
    gallery: [
      { src: whiteKitchen, alt: 'L-shaped kitchen with white shutters, black glass uppers and a wood-finish loft', caption: 'L-shaped kitchen with a loft' },
      { src: champagneWardrobe, alt: 'Champagne wardrobe with inlay lines and a lit glass study unit', caption: 'Wardrobe with a study unit' },
      { src: whiteBedroom, alt: 'White bedroom wardrobe wall with a slim backlit glass niche', caption: 'Wardrobe wall with a lit niche' },
      { src: greenWardrobe, alt: 'Bedroom with tinted green glass wardrobe shutters beside a window', caption: 'Tinted glass wardrobes' },
    ],
    faqs: [
      { q: 'What does it cost to do the interiors of a 3BHK?', a: 'It depends on the carpet area, how much joinery you need and the materials you choose. We measure your flat and give you an itemised costing, so you can see what each part costs.' },
      quote,
      { q: 'Are there hidden charges?', a: 'No. The itemised costing and the signed agreement set out what is included. The price changes only if you change the scope.' },
      support,
    ],
    project: { href: '/work/ivory-residence/', label: 'See the Ivory Residence' },
    videoIds: ['DeZCkrkTTf4', 'DeJujLWzNkk', 'Dd_jEgWTPrM', 'DfB14zVRKgp'],
  },
  {
    slug: 'pooja-room-design-hyderabad',
    name: 'Pooja rooms',
    title: 'Pooja room design in Hyderabad',
    description: 'Pooja room design in Hyderabad: carved temples, jaali doors, brass plaques and backlit panels, for a full room or a niche in an apartment.',
    h1: 'Pooja room design in Hyderabad.',
    lede: 'Carved temples, jaali doors, brass plaques and backlit panels, drawn for your home.',
    cover: { src: lotusJaali, alt: 'Pooja door with a lotus and triangle jaali pattern and brass bells', caption: 'Lotus jaali door with brass bells' },
    sections: [
      { title: 'A separate room', body: 'With a full room there is space for a temple, a canopy and panelled doors. In the Walnut Residence the pooja sits inside a carved temple with a jaali canopy, behind doors set with brass deity plaques.' },
      { title: 'A niche or a wall unit', body: 'An apartment may not have a spare room. A white niche framed by a doorway, or a backlit panel between lit shelves, gives the pooja its own place in the living area.' },
      { title: 'Doors, light and storage', body: 'Jaali doors let light through when they are closed. We plan the lighting with the carpentry, along with space for lamps, books and daily items.' },
    ],
    gallery: [
      { src: templeImg, alt: 'Carved pooja temple under a jaali canopy, a garlanded deity image lit inside', caption: 'Carved temple with a jaali canopy' },
      { src: poojaDoors, alt: 'Panelled pooja doors with rows of brass deity plaques', caption: 'Doors with brass plaques' },
      { src: backlitPooja, alt: 'Backlit pooja panel with an etched om, bells and kalash between lit shelves', caption: 'Backlit pooja panel' },
      { src: poojaNiche, alt: 'White pooja niche with a marigold toran, framed by a doorway', caption: 'Pooja niche in a doorway' },
      { src: jaaliMarigold, alt: 'Carved jaali screen strung with marigold garlands, lit from behind', caption: 'Jaali screen at the griha pravesam' },
    ],
    faqs: [
      { q: 'Can you design a pooja unit for an apartment without a pooja room?', a: 'Yes. A niche, a wall panel or a cabinet with jaali doors can work in a living or dining area. We measure the space and show you the options in 3D.' },
      { q: 'Which direction should the pooja room face?', a: 'Many families follow vastu and prefer the north-east of the home, facing east or north while praying. Tell us what your family follows at the first visit, and we will plan around it.' },
      quote,
      support,
    ],
    project: { href: '/work/walnut-residence/', label: 'See the Walnut Residence' },
  },
  {
    slug: 'modular-kitchen-hyderabad',
    name: 'Modular kitchens',
    title: 'Modular kitchen designers in Hyderabad',
    description: 'Modular kitchen design in Hyderabad: gloss shutters, glass uppers, lofts and lit plinths. Measured on site, drawn in 3D and costed item by item.',
    h1: 'Modular kitchens in Hyderabad.',
    lede: 'Counters, storage and lighting planned together, then built to the measurements of your kitchen.',
    cover: { src: mintKitchen, alt: 'L-shaped kitchen with mint gloss shutters, dark glass uppers and a black counter', caption: 'L-shaped kitchen in mint gloss' },
    sections: [
      { title: 'The layout comes first', body: 'We plan where the hob, sink and fridge sit, and how you move between them. An L-shaped counter suits many flats. Where a kitchen opens to the dining area, a second counter can divide the two.' },
      { title: 'Storage up to the ceiling', body: 'Lofts hold what you use a few times a year. Drawers below the counter and glass-fronted units above keep daily things within reach.' },
      { title: 'Light where you work', body: 'Lights under the wall units brighten the counter. A lit plinth or pendants can be added, and the wiring is planned with the carpentry.' },
    ],
    gallery: [
      { src: whiteKitchen, alt: 'L-shaped kitchen with white shutters, black glass uppers and a marble-look backsplash', caption: 'White shutters, marble-look backsplash' },
      { src: champagneKitchen, alt: 'Champagne kitchen with glass uppers and a lit plinth', caption: 'Champagne finish with a lit plinth' },
      { src: pendantKitchen, alt: 'Finished kitchen with pendants lit over a backlit counter', caption: 'Pendants over a backlit counter' },
    ],
    faqs: [
      { q: 'What affects the cost of a modular kitchen?', a: 'The main things are the length of the counter, the number of drawers and tall units, the shutter finish, the hardware and the counter material. Your costing lists them item by item.' },
      { q: 'Can I see the materials before you start?', a: 'Yes. You are invited to inspect and approve the material before work starts.' },
      quote,
      support,
    ],
    project: { href: '/work/ivory-residence/', label: 'See the Ivory Residence' },
    videoIds: ['DeJujLWzNkk'],
  },
  {
    slug: 'wardrobe-design-hyderabad',
    name: 'Wardrobes and bedrooms',
    title: 'Wardrobe and bedroom design in Hyderabad',
    description: 'Wardrobe and bedroom interiors in Hyderabad: art-panel doors, tinted glass, white gloss, lofts and study units, built to your room.',
    h1: 'Wardrobes and bedrooms in Hyderabad.',
    lede: 'Art-panel doors, tinted glass or plain white gloss, fitted wall to wall.',
    cover: { src: cornerWardrobes, alt: 'Corner wardrobes in walnut-finish joinery with peacock and floral art panels', caption: 'Wardrobes from the Walnut Residence' },
    sections: [
      { title: 'Built to the wall you have', body: 'A wardrobe can turn a corner, wrap a window seat or run up to the ceiling with a loft. We measure first, so beams and switchboards are planned for.' },
      { title: 'Doors with character', body: 'In the Walnut Residence each wardrobe door carries an art panel: peacocks, chhatri pavilions or floral vines. In the Ivory Residence the doors are white gloss and tinted glass.' },
      { title: 'More than hanging space', body: 'A lit glass niche can break up a long run of shutters. A study unit can share the same wall, which helps in a smaller bedroom.' },
    ],
    gallery: [
      { src: chhatriPanel, alt: 'Wardrobe art panel of a peacock beneath a domed chhatri pavilion', caption: 'Chhatri panel' },
      { src: peacockPanel, alt: 'Wardrobe art panel of a peacock on a balustrade beneath a domed pavilion', caption: 'Peacock panel' },
      { src: wardrobeWall, alt: 'Bedroom wall of walnut-finish wardrobes with floral and peacock art panels', caption: 'A panel on each door' },
      { src: champagneWardrobe, alt: 'Champagne wardrobe with inlay lines and a lit glass study unit', caption: 'Wardrobe with a study unit' },
      { src: greenWardrobe, alt: 'Bedroom with tinted green glass wardrobe shutters beside a window', caption: 'Tinted glass shutters' },
      { src: whiteBedroom, alt: 'White bedroom wardrobe wall with a slim backlit glass niche', caption: 'White gloss with a lit niche' },
    ],
    faqs: [
      { q: 'Can you make wardrobes with art panels like these?', a: 'Yes. Tell us the theme you like at the first visit. You see the design before anything is made.' },
      { q: 'Can a wardrobe include a study table?', a: 'Yes. One of our homes has a study unit with a lit glass cabinet built into the end of the wardrobe wall.' },
      quote,
      support,
    ],
    project: { href: '/work/walnut-residence/', label: 'See the Walnut Residence' },
    videoIds: ['DfH0TmHzt3E'],
  },
  {
    slug: 'living-room-tv-unit-design-hyderabad',
    name: 'Living rooms and TV units',
    title: 'Living room and TV unit design in Hyderabad',
    description: 'Living room interiors in Hyderabad: TV units, wall panelling, display cabinets, backlit artwork and ceilings, designed in 3D and built by one studio.',
    h1: 'Living rooms and TV units in Hyderabad.',
    lede: 'TV walls, display cabinets, panelling and ceilings, drawn as one room.',
    cover: { src: woodPortal, alt: 'Wood-finish portal curving into a floating TV console under a marble-look panel', caption: 'Wood-finish portal and floating console' },
    sections: [
      { title: 'The TV wall', body: 'It can be quiet, like a floating console under a marble-look panel. It can also be rich, like the panelled wall with carved crests and lit arched shelves in the Walnut Residence.' },
      { title: 'Places for what you collect', body: 'A display cabinet lit from behind shows books, idols and gifts without crowding the room. Closed storage below hides the rest.' },
      { title: 'Walls and ceilings', body: 'Backlit artwork, an arched opening or a stencilled ceiling gives guests one thing to remember. We draw them with the lighting, so the wiring is in place early.' },
    ],
    gallery: [
      { src: tvUnit, alt: 'Panelled TV wall with carved crests and lit arched shelves beside it', caption: 'TV wall with carved crests' },
      { src: displayUnit, alt: 'Backlit glass display unit over a stone-topped cabinet', caption: 'Backlit display cabinet' },
      { src: mural, alt: 'Radha-Krishna artwork glowing against vertical wood panelling', caption: 'Backlit artwork on wood panelling' },
      { src: archScreens, alt: 'Arched opening flanked by white screens of reeded glass', caption: 'Arched opening with glass screens' },
      { src: ceiling, alt: 'Stencilled dark floral mandala on an ochre ceiling', caption: 'Stencilled mandala ceiling' },
      { src: medallion, alt: 'Square brass-finish medallion in a white ceiling', caption: 'Brass-finish ceiling medallion' },
    ],
    faqs: [
      { q: 'Will I see the TV unit design before it is built?', a: 'Yes. You get 3D views before work starts, and you sign the final drawings before anything is cut.' },
      { q: 'Can you do only the living room?', a: 'Send us the room and what you have in mind. We will tell you whether it is a job we can take on.' },
      quote,
      support,
    ],
    project: { href: '/work/walnut-residence/', label: 'See the Walnut Residence' },
    videoIds: ['DeJujLWzNkk', 'DeZCkrkTTf4'],
  },
];

export const serviceHref = (s: Service) => `/services/${s.slug}/`;
