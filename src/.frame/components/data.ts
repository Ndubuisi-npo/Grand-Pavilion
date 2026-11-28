const CDN = 'https://cdn.magicpatterns.com/patterns/generated-images/'

export const IMG = {
  hall: CDN + 'e4f6f662-be69-43b2-ae70-6e8056b89d81.jpg',
  wedding: CDN + 'c0b4f9fd-8fe7-4f29-9510-ec0e3c793643.jpg',
  stage: CDN + '28f3ec78-4974-4d7a-98a4-f67a8bcdcfa8.jpg',
  garden: CDN + '5c11390b-b7fe-4a6a-989b-e2552e3add2d.jpg',
  vip: CDN + '64616e5e-98f7-4caf-8b6b-e84a4b1bff6d.jpg',
  banquet: CDN + 'cd159f0a-59e8-4cf7-97e8-1c62227d4980.jpg',
  corporate: CDN + '0d3b5f4f-aaeb-40ad-847e-1e57f814e037.jpg',
  birthday: CDN + 'de8eba92-7dbf-4a52-8ccc-09072840df7b.jpg',
  engagement: CDN + 'fb29014a-4d9c-4eb3-b42a-c982f0c92fc6.jpg',
  party: CDN + '01f1ff12-24c4-4589-bbd1-986d8b50e16d.jpg',
}

export const HERO_SLIDES = [
  { src: IMG.hall, caption: 'Main Hall · Favour & Kenechi, Dec 2024' },
  { src: IMG.wedding, caption: 'Traditional wedding · Adesuwa & Femi' },
  { src: IMG.stage, caption: 'Bridal stage by Zuri Decor' },
]

export type Hall = {
  id: string
  name: string
  capacity: number
  img: string
  blurb: string
  size: string
  layouts: { label: string; guests: string }[]
  bestFor: string
}

export const HALLS: Hall[] = [
  {
    id: 'main',
    name: 'Main Hall',
    capacity: 1000,
    img: IMG.hall,
    blurb:
      'Our signature ballroom. Nine-metre ceilings, seven crystal chandeliers, a mezzanine for the band and a 14-metre stage.',
    size: '1,850 m² · 9 m ceiling',
    layouts: [
      { label: 'Banquet (rounds of 10)', guests: '1,000' },
      { label: 'Theatre', guests: '1,400' },
      { label: 'Cocktail', guests: '1,600' },
    ],
    bestFor: 'White weddings, receptions, concerts, large conferences',
  },
  {
    id: 'banquet',
    name: 'Banquet Hall',
    capacity: 400,
    img: IMG.banquet,
    blurb: 'Candlelit long tables under painted ceilings, for dinners that deserve speeches.',
    size: '720 m² · 7 m ceiling',
    layouts: [
      { label: 'Long tables', guests: '400' },
      { label: 'Rounds of 10', guests: '360' },
      { label: 'Theatre', guests: '550' },
    ],
    bestFor: 'Engagement dinners, thanksgivings, award nights',
  },
  {
    id: 'garden',
    name: 'Garden Pavilion',
    capacity: 600,
    img: IMG.garden,
    blurb: 'An open lawn with a view of the city lights, festoon lighting and a permanent marquee base.',
    size: '2,400 m² lawn · marquee for 300',
    layouts: [
      { label: 'Rounds of 10', guests: '600' },
      { label: 'Cocktail', guests: '900' },
      { label: 'Marquee only', guests: '300' },
    ],
    bestFor: 'Traditional engagements, birthdays, evening cocktails',
  },
  {
    id: 'vip',
    name: 'VIP Lounge',
    capacity: 80,
    img: IMG.vip,
    blurb: 'Velvet, marble and a private bar. For intimate gatherings and the family before the big entrance.',
    size: '140 m² · private entrance',
    layouts: [
      { label: 'Lounge seating', guests: '80' },
      { label: 'Boardroom', guests: '30' },
      { label: 'Private dinner', guests: '48' },
    ],
    bestFor: 'Board meetings, private dinners, introductions',
  },
]

export const EVENTS = [
  {
    name: 'White Weddings',
    line: 'From the grand entrance to the last dance. Bridal suite, stage and full banquet setup.',
    img: IMG.stage,
  },
  {
    name: 'Traditional Engagements',
    line: 'Room for both families, the drummers and the spraying. Igbo, Yoruba, Hausa and Edo rites welcome.',
    img: IMG.engagement,
  },
  {
    name: 'Birthdays & Jubilees',
    line: '1st birthdays to 70th jubilees, thanksgivings and remembrance services.',
    img: IMG.birthday,
  },
  {
    name: 'Corporate Events',
    line: 'Product launches, AGMs and end-of-year parties with stage, LED walls and breakout rooms.',
    img: IMG.party,
  },
  {
    name: 'Conferences',
    line: 'Theatre seating for 1,400, simultaneous translation booths and fibre internet.',
    img: IMG.corporate,
  },
  {
    name: 'Concerts & Shows',
    line: 'Rigging points, a 14-metre stage and 40,000-watt line array sound.',
    img: IMG.hall,
  },
]

export const PACKAGE_ITEMS = [
  'Hall for 12 hours',
  'Chiavari chairs & round tables',
  'Full air-conditioning',
  'Standby generator (diesel included)',
  'Secured parking',
  'Security team',
  'Trained ushers',
  'Bridal / VIP suite',
  'Basic stage décor & lighting',
  'Full theme décor & florals',
  'Sound system & DJ booth',
  'Dedicated event coordinator',
]

export const PACKAGES = [
  {
    name: 'Silver',
    price: '₦1,800,000',
    guests: 'Up to 300 guests',
    hall: 'Banquet Hall or Garden',
    note: 'Everything you need for a well-run celebration.',
    included: 7,
    extras: ['6 ushers', '4 security officers', '100 parking spaces'],
  },
  {
    name: 'Gold',
    price: '₦3,500,000',
    guests: 'Up to 600 guests',
    hall: 'Any hall except Main',
    note: 'Our most-booked package for weddings and jubilees.',
    included: 10,
    extras: ['12 ushers', '8 security officers', '200 parking spaces'],
  },
  {
    name: 'Platinum',
    price: '₦6,200,000',
    guests: 'Up to 1,000 guests',
    hall: 'Main Hall + VIP Lounge',
    note: 'The whole Pavilion, styled and staffed end to end.',
    included: 12,
    extras: ['24 ushers', '16 security officers', 'All 300 parking spaces'],
  },
]

export type GalleryItem = { src: string; cat: 'Weddings' | 'Corporate' | 'Birthdays'; title: string; tall?: boolean }

export const GALLERY: GalleryItem[] = [
  { src: IMG.hall, cat: 'Weddings', title: 'Favour & Kenechi · Main Hall' },
  { src: IMG.birthday, cat: 'Birthdays', title: "Mrs Yetunde Bakare's 70th", tall: true },
  { src: IMG.corporate, cat: 'Corporate', title: 'Nigeria Business Leadership Summit' },
  { src: IMG.engagement, cat: 'Weddings', title: 'Doyin & Femi · Traditional rites', tall: true },
  { src: IMG.party, cat: 'Corporate', title: 'Diamond Corp end-of-year gala' },
  { src: IMG.stage, cat: 'Weddings', title: 'Bridal stage · Zuri Decor' },
  { src: IMG.garden, cat: 'Birthdays', title: 'Chief Okafor at 60 · Garden' },
  { src: IMG.wedding, cat: 'Weddings', title: 'Adesuwa & Femi · Reception' },
  { src: IMG.banquet, cat: 'Corporate', title: 'NNPC retirees dinner · Banquet Hall' },
  { src: IMG.vip, cat: 'Birthdays', title: 'Private 40th · VIP Lounge' },
]

export const VENDORS = {
  Caterers: [
    { name: 'Mama Put Royale', note: 'Jollof, pounded yam & native soups for 1,000+', since: 'Partner since 2017', phone: '0803 412 7781' },
    { name: 'Arewa Grills & Suya', note: 'Live suya, kilishi and asun stations', since: 'Partner since 2019', phone: '0806 220 9013' },
    { name: 'Lush Plate Continental', note: 'Plated continental and small chops', since: 'Partner since 2020', phone: '0812 555 3402' },
    { name: 'Ofe Owerri Kitchen', note: 'Igbo traditional menus and palm wine bar', since: 'Partner since 2021', phone: '0705 118 4420' },
  ],
  Decorators: [
    { name: 'Zuri Decor & Events', note: 'Luxury florals and bridal stages', since: 'Partner since 2016', phone: '0809 774 1120' },
    { name: 'Golden Touch Interiors', note: 'Draping, ceiling treatments and lighting', since: 'Partner since 2018', phone: '0803 990 2245' },
    { name: 'Bloom by Hauwa', note: 'Fresh florals, imported and local', since: 'Partner since 2022', phone: '0814 302 7765' },
  ],
  'DJs & MCs': [
    { name: 'DJ Spinall-Abj', note: 'Afrobeats, highlife and amapiano', since: 'Partner since 2018', phone: '0802 667 1190' },
    { name: 'MC Kenny Blaq Jnr', note: 'Bilingual MC for weddings and galas', since: 'Partner since 2019', phone: '0817 448 3002' },
    { name: 'Sound Republic Live Band', note: '12-piece live band, juju to gospel', since: 'Partner since 2017', phone: '0806 113 5547' },
    { name: 'DJ Neptune Events', note: 'Corporate parties and concerts', since: 'Partner since 2021', phone: '0909 201 8834' },
  ],
}

export const TESTIMONIALS = [
  {
    quote:
      'Two families, 850 guests, a traditional ceremony in the garden and a white reception in the Main Hall on the same day. The Pavilion team changed the whole garden over in ninety minutes. Not one person stood without a seat.',
    name: 'Chiamaka & Tobi Adeyemi',
    event: 'Wedding · Main Hall & Garden, Nov 2024',
  },
  {
    quote: 'NEPA took light twice during our AGM and nobody in the hall noticed. That is the review.',
    name: 'Ibrahim Musa',
    event: 'Head of Admin, Sahel Agro Ltd',
  },
  {
    quote:
      "We held Papa's thanksgiving here after the burial. They handled the canopy, the choir and the 400 guests with so much respect.",
    name: 'The Okonkwo Family',
    event: 'Thanksgiving · Banquet Hall',
  },
]
