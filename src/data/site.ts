// One home for every business fact. Pages and JSON-LD read from here.
export const site = {
  name: 'TriShakti Interiors by ARG',
  shortName: 'TriShakti by ARG',
  /** Ends every page title, so a search for the company name matches. */
  titleName: 'TriShakti Interiors',
  /** As registered, and as on the Google Business Profile. */
  legalName: 'TriShakti Interiors By ARG Pvt Ltd',
  url: 'https://www.trishakthibyarg.com',
  tagline: 'Interior designers in Hyderabad',
  description:
    'Interior designers in Hyderabad for villas, apartments and workplaces. 3D design first, itemised quote, signed agreement and one year of support.',
  founder: {
    name: 'Abhinav Reddy Gotham',
    role: 'Founder and Director',
  },
  phone: {
    e164: '+916300803902',
    display: '+91 63008 03902',
  },
  email: 'enquiry@trishakthibyarg.com',
  whatsapp: {
    number: '916300803902',
    message: 'Hi, I would like to discuss an interior project.',
  },
  instagram: {
    handle: 'trishakti_by_arg',
    url: 'https://www.instagram.com/trishakti_by_arg/',
  },
  youtube: {
    handle: 'trishakti_by_arg',
    url: 'https://www.youtube.com/@trishakti_by_arg',
  },
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'IN',
  // Address, hours and position match the Google Business Profile. Change both together.
  streetAddress: 'DM/30, Dharma Reddy Colony Phase I, KPHB Colony, Kukatpally' as string | null,
  postalCode: '500072' as string | null,
  openingHours: 'Mo-Su 09:00-17:00' as string | null,
  geo: { latitude: 17.4938391, longitude: 78.3944132 },
  googleBusinessUrl:
    'https://www.google.com/maps/search/?api=1&query=TriShakti%20Interiors%20By%20ARG&query_place_id=ChIJeTq5dMyRyzsR6iJczzofgqQ' as string | null,
  /** Other spellings people search for. */
  alternateNames: ['TriShakti Interiors', 'TriShakti by ARG', 'Trishakthi by ARG'],
} as const;

export const whatsappUrl = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/services/', label: 'Services' },
  { href: '/videos/', label: 'Videos' },
  { href: '/process/', label: 'Process' },
  { href: '/materials/', label: 'Materials' },
  { href: '/studio/', label: 'Studio' },
] as const;
