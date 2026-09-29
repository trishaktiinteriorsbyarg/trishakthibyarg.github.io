// One home for every business fact. Pages and JSON-LD read from here.
export const site = {
  name: 'TriShakti Interiors by ARG',
  shortName: 'TriShakti by ARG',
  url: 'https://www.trishakthibyarg.com',
  tagline: 'Interior design and execution in Hyderabad',
  description:
    'Interior design and execution studio in Hyderabad, led by Abhinav Reddy Gotham. Homes and workplaces, designed and run through to handover.',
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
  city: 'Hyderabad',
  region: 'Telangana',
  country: 'IN',
  // Unknown until Abhinav confirms. Left null so nothing invented reaches JSON-LD.
  streetAddress: null as string | null,
  postalCode: null as string | null,
  openingHours: null as string | null,
  googleBusinessUrl: null as string | null,
} as const;

export const whatsappUrl = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/process/', label: 'Process' },
  { href: '/materials/', label: 'Materials' },
  { href: '/studio/', label: 'Studio' },
] as const;
