// Reels from the studio's Instagram. Newest first. `id` is the code in the
// reel's address: instagram.com/reel/<id>/. Facts come from each reel's caption.
export interface Video {
  id: string;
  date: string;
  title: string;
  area?: string;
  text: string;
}

export const reelUrl = (v: Video) => `https://www.instagram.com/reel/${v.id}/`;

export const videos: Video[] = [
  {
    id: 'DfH0TmHzt3E',
    date: '2026-10-30',
    title: 'Home interiors in Narsingi: Project SVR',
    area: 'Narsingi',
    text: 'A close look at the finishing in Project SVR, from aligned edges to the insides of the units.',
  },
  {
    id: 'DfB14zVRKgp',
    date: '2026-10-28',
    title: 'My Home Trisada: interiors in progress',
    area: 'My Home Trisada',
    text: 'Work under way at My Home Trisada, from planning and materials to the work on site.',
  },
  {
    id: 'DeZCkrkTTf4',
    date: '2026-10-12',
    title: 'Flat interiors in Kokapet: a walkthrough',
    area: 'Kokapet',
    text: 'A welcoming entrance, warm wood tones, soft colours and a place for everyday things.',
  },
  {
    id: 'DeTSqzszLUH',
    date: '2026-10-10',
    title: 'Villa interiors in Hayath Nagar: on site',
    area: 'Hayath Nagar',
    text: 'A glimpse of our villa project in Hayath Nagar while the work was going on.',
  },
  {
    id: 'DeJujLWzNkk',
    date: '2026-10-06',
    title: 'Home interiors in Tellapur: the finished home',
    area: 'Tellapur',
    text: 'Warm wood and soft neutrals in the living room, kitchen and storage of a completed home.',
  },
  {
    id: 'Dd_jEgWTPrM',
    date: '2026-10-02',
    title: 'Home interiors in Kompally: Project 401',
    area: 'Kompally',
    text: 'This client found us on Instagram, trusted us with the home, and then recommended us to colleagues.',
  },
  {
    id: 'Dd1jgguTzP_',
    date: '2026-09-28',
    title: 'How we work, from first talk to handover',
    text: 'Design, materials, carpentry, electrical work, finishing and the final handover.',
  },
  {
    id: 'Dd1iSP5zCTh',
    date: '2026-09-28',
    title: 'From drawings to a finished home',
    text: 'The measuring, planning and craft behind a finished interior, and a family seeing it for the first time.',
  },
];
