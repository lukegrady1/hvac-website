export const NAVBAR_HEIGHT = 88 // urgency bar ~32px + nav row 56px

export const BUSINESS = {
  name: 'KB Plumbing & HVAC',
  owner: 'Keith',
  ownerFull: 'Keith Bilton',
  phone: '(413) 529-6737',
  phoneHref: 'tel:4135296737',
  email: 'kbplumbingandhvac@gmail.com',
  address: 'Western Massachusetts',
  city: 'Western MA',
  state: 'MA',
  zip: '01101',
  hours: 'Available 24/7 for Emergencies',
  license: 'MA Licensed Plumber',
  founded: '2020',
  yearsExp: '7+',
  rating: '4.9',
  reviewCount: 150,
  serviceAreas: [
    'Springfield', 'Chicopee', 'Holyoke', 'Westfield',
    'Northampton', 'Amherst', 'Agawam', 'West Springfield',
    'Longmeadow', 'Easthampton',
  ],
} as const

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

export const SERVICES = [
  {
    id: 'emergency',
    title: 'Emergency Repairs',
    description: 'Burst pipes, dead AC, failed furnace — we answer 24/7 and arrive fast.',
    iconColor: '#EF4444',
    bgColor: 'rgba(239,68,68,0.09)',
    borderColor: 'rgba(239,68,68,0.18)',
    icon: 'Zap',
    micro: null,
  },
  {
    id: 'ac',
    title: 'AC Installation',
    description: 'New high-efficiency systems sized right. Beat the heat for years to come.',
    iconColor: '#06B6D4',
    bgColor: 'rgba(6,182,212,0.09)',
    borderColor: 'rgba(6,182,212,0.18)',
    icon: 'Wind',
    micro: 'fan',
  },
  {
    id: 'heating',
    title: 'Heating Maintenance',
    description: 'Tune-ups, repairs, full replacements. Stay warm when it counts most.',
    iconColor: '#F97316',
    bgColor: 'rgba(249,115,22,0.09)',
    borderColor: 'rgba(249,115,22,0.18)',
    icon: 'Flame',
    micro: null,
  },
  {
    id: 'drain',
    title: 'Drain Cleaning',
    description: 'Slow drains, blockages, hydro-jetting — cleared completely, not temporarily.',
    iconColor: '#06B6D4',
    bgColor: 'rgba(6,182,212,0.07)',
    borderColor: 'rgba(6,182,212,0.15)',
    icon: 'Droplets',
    micro: 'drop',
  },
  {
    id: 'water-heater',
    title: 'Water Heaters',
    description: 'Tank and tankless installs, repairs, and efficiency upgrades on demand.',
    iconColor: '#F97316',
    bgColor: 'rgba(249,115,22,0.07)',
    borderColor: 'rgba(249,115,22,0.15)',
    icon: 'Thermometer',
    micro: null,
  },
  {
    id: 'leak',
    title: 'Leak Detection',
    description: 'Electronic detection finds hidden leaks before they become disasters.',
    iconColor: '#10B981',
    bgColor: 'rgba(16,185,129,0.09)',
    borderColor: 'rgba(16,185,129,0.18)',
    icon: 'ScanSearch',
    micro: null,
  },
] as const

export const REVIEWS = [
  {
    name: 'Sandra M.',
    location: 'Springfield',
    rating: 5,
    text: 'Keith showed up within 2 hours of my call on a Sunday night. Fixed our busted pipe and cleaned up after himself. Truly above and beyond.',
    date: '2 weeks ago',
  },
  {
    name: 'James R.',
    location: 'Chicopee',
    rating: 5,
    text: 'Got 3 quotes for a new water heater. KB was competitive on price but what sold me was Keith explaining everything in plain English. No upsells, no games.',
    date: '1 month ago',
  },
  {
    name: 'Maria T.',
    location: 'Northampton',
    rating: 5,
    text: 'Wore shoe covers without being asked, finished ahead of schedule, and the price matched the quote exactly. Rare to find this level of professionalism.',
    date: '3 weeks ago',
  },
  {
    name: 'David K.',
    location: 'Westfield',
    rating: 5,
    text: "KB has done 3 jobs for us now. Water heater, drain issue, and a leak repair. Every single time: on time, professional, and fair. They're our family's go-to.",
    date: '2 months ago',
  },
  {
    name: 'Lisa P.',
    location: 'Holyoke',
    rating: 5,
    text: 'Had a leak emergency on a weekend. Keith answered personally, was at my house fast, and had everything fixed same day. Absolute lifesaver.',
    date: '1 month ago',
  },
  {
    name: 'Tom W.',
    location: 'Agawam',
    rating: 5,
    text: 'Fixed what needed fixing, told me what could wait, and saved me from an unnecessary repair. That kind of integrity is everything.',
    date: '6 weeks ago',
  },
] as const

export const BRANDS = ['Carrier', 'Trane', 'Rheem', 'Kohler', 'Lennox', 'American Standard'] as const

export const FAQS = [
  {
    q: 'Do you offer financing?',
    a: 'Yes — we partner with multiple lenders for 0% financing on qualifying equipment installations. Ask Keith about current promotions. We want upgrades to be accessible, not a financial burden.',
  },
  {
    q: 'How fast can you get here?',
    a: 'For emergencies we target a 2-hour response, 24/7/365. For scheduled service we typically offer same-day or next-day appointments. No week-long waits.',
  },
  {
    q: 'Is there a warranty on your work?',
    a: 'All labor carries a 1-year workmanship warranty. Equipment installations carry the full manufacturer warranty (5–10 years on parts) plus our 1-year labor guarantee.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. Keith Bilton is a fully licensed plumber in Massachusetts and carries full liability insurance. Certificates available on request.',
  },
  {
    q: 'Do you give free estimates?',
    a: 'Free estimates on all installation and replacement projects. Diagnostic service calls have a trip fee that is waived if you proceed with the repair. No surprises.',
  },
] as const
