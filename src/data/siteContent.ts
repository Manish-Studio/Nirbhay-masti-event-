export interface NavItem {
  label: string;
  href: string;
}

export type ServiceArtworkKey =
  | 'birthday'
  | 'wedding'
  | 'school'
  | 'festival'
  | 'corporate'
  | 'opening';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  details: string;
  highlights: string[];
  artworkKey: ServiceArtworkKey;
}

export type MascotIllustrationKey =
  | 'lion'
  | 'panda'
  | 'teddy'
  | 'hero'
  | 'elephant'
  | 'bunny';

export type MascotImageFit = 'auto' | 'contain' | 'cover';

export interface MascotPreviewSlot {
  id: string;
  slotCode: string;
  name: string;
  characterType: string;
  idealFor: string;
  accentTone: 'purple' | 'orange' | 'yellow';
  illustrationKey: MascotIllustrationKey;
  /**
   * Primary real costume photograph path (supports transparent PNG, WebP, or JPG).
   * Example: '/images/mascots/friendly-lion.png'
   * Leave undefined until actual costume photography is added.
   */
  imageUrl?: string;
  /** Optional WebP image path for progressive <picture> delivery alongside imageUrl. */
  webpUrl?: string;
  /** Descriptive accessible alt text used when a real mascot photograph is displayed. */
  imageAlt: string;
  /** 'auto' uses contain for transparent PNG cutouts and cover for JPG/WebP photos. */
  imageFit?: MascotImageFit;
  /** CSS object-position value (e.g. '50% 20%' keeps mascot faces framed cleanly). */
  imagePosition?: string;
  /** Centralized suggested local asset path for easy photo drop-in later. */
  suggestedAssetPath: string;
  summary: string;
  suitableEvents: string[];
}

export const BRAND = {
  name: 'Nirbhay Masti Events',
  tagline: 'Har Celebration Mein Masti!',
  category: 'Mascot Dance & All-Event Entertainment',
  location: 'Kosi Kalan, Mathura, Uttar Pradesh, India',
  shortDescription:
    'Bringing cheerful animal and cartoon mascot dance performances and family-friendly character entertainment to celebrations across Kosi Kalan, Mathura, and nearby areas.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  heading: 'Bring Your Celebrations to Life!',
  supportingText:
    'Make every celebration unforgettable with fun mascot dance performances and entertaining character appearances.',
  primaryCta: 'Explore Our Services',
  secondaryCta: 'Plan Your Event',
  reservedVisualTitle: 'Featured Mascot Spotlight',
  reservedVisualNote: 'Reserved space for upcoming Nirbhay Masti Events mascot showcase visual.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'birthday-parties',
    number: '01',
    title: 'Birthday Parties',
    category: 'Kids & Family',
    shortDescription:
      'Lively mascot entrances, cheerful dance moments, and photo interactions that delight children and guests of all ages.',
    details:
      'Turn birthday celebrations into joyful memories with friendly animal and cartoon characters who welcome guests, dance during cake-cutting moments, and pose happily with children and families.',
    highlights: [
      'Grand character entry and interactive greeting',
      'Upbeat mascot dance sessions for kids and guests',
      'Fun group photo opportunities around the cake table',
    ],
    artworkKey: 'birthday',
  },
  {
    id: 'weddings-family',
    number: '02',
    title: 'Weddings & Family Celebrations',
    category: 'Baraat, Sangeet & Receptions',
    shortDescription:
      'Joyful character appearances that add playful energy to baraat welcomes, sangeet nights, and family gatherings.',
    details:
      'Add a memorable surprise to family milestones with energetic mascot performers who keep children entertained, join festive dance circles, and bring warm smiles to guests throughout the celebration.',
    highlights: [
      'Playful guest welcome at venue entrances',
      'Energetic dance participation during family festivities',
      'Kid-friendly engagement during receptions and dinners',
    ],
    artworkKey: 'wedding',
  },
  {
    id: 'school-college',
    number: '03',
    title: 'School & College Events',
    category: 'Annual Days & Campus Fests',
    shortDescription:
      'Engaging stage appearances and crowd-cheering character acts tailored for annual functions, sports days, and fests.',
    details:
      'Bring campus gatherings alive with safe, cheerful mascot appearances that rally student excitement during annual celebrations, cultural programs, children’s day events, and sports meets.',
    highlights: [
      'Cheerful stage entries and crowd interaction',
      'Kid-safe, school-friendly character performances',
      'Memorable photo corners for students and faculty',
    ],
    artworkKey: 'school',
  },
  {
    id: 'festivals-occasions',
    number: '04',
    title: 'Festivals & Special Occasions',
    category: 'Community & Cultural Gatherings',
    shortDescription:
      'Vibrant character dances and festive appearances that elevate neighborhood fairs, society programs, and holiday events.',
    details:
      'Celebrate seasonal festivals and community gatherings with colorful mascot performances that attract families, brighten stage schedules, and create a lively atmosphere for everyone attending.',
    highlights: [
      'Festive dance appearances for cultural stages',
      'Interactive walk-around entertainment for families',
      'Adaptable timing for society and community schedules',
    ],
    artworkKey: 'festival',
  },
  {
    id: 'corporate-promotions',
    number: '05',
    title: 'Corporate Events & Promotions',
    category: 'Brand Activations & Family Days',
    shortDescription:
      'Eye-catching mascot entertainment to draw footfall, energize product promotions, and brighten company family days.',
    details:
      'Stand out during promotional campaigns, retail drives, and workplace celebrations with upbeat mascot performers who greet visitors, encourage photo sharing, and create friendly brand recall.',
    highlights: [
      'Attention-grabbing promotional appearances',
      'Approachable visitor engagement and photo moments',
      'Clean, well-coordinated performance scheduling',
    ],
    artworkKey: 'corporate',
  },
  {
    id: 'grand-openings',
    number: '06',
    title: 'Grand Openings & Public Events',
    category: 'Store Launches & Ribbon Cuttings',
    shortDescription:
      'High-energy storefront welcomes and mascot dance acts that invite passersby and turn launches into local celebrations.',
    details:
      'Make opening day impossible to miss. Our cheerful mascot characters welcome incoming customers, celebrate ribbon-cutting moments, and bring joyful crowd energy right outside your venue.',
    highlights: [
      'Storefront greeting to attract neighborhood visitors',
      'Celebratory energy for ribbon-cutting ceremonies',
      'Family-friendly entertainment throughout launch hours',
    ],
    artworkKey: 'opening',
  },
];

// Editable About copy — kept free of fabricated statistics, years, or awards.
export const ABOUT_CONTENT = {
  kicker: 'About Nirbhay Masti Events',
  heading: 'Adding energy, warmth, and unforgettable smiles to every gathering.',
  paragraphs: [
    'Nirbhay Masti Events is a dedicated mascot dance and all-event entertainment service based in Kosi Kalan, Mathura, Uttar Pradesh. Our mission is simple: to turn ordinary gatherings into lively celebrations filled with laughter, rhythm, and memorable moments.',
    'Whether it is a child’s birthday party, a joyous family wedding, a school function, a community festival, or a business grand opening, we bring fun animal and cartoon character performances designed to entertain guests of every age.',
    'We focus on cheerful presentation, respectful family-friendly entertainment, and punctual coordination so hosts and event planners can relax and enjoy their celebration.',
  ],
  audiences: [
    {
      title: 'Families & Hosts',
      description: 'Thoughtful, kid-friendly entertainment for birthdays, anniversaries, and home celebrations.',
    },
    {
      title: 'Schools & Institutions',
      description: 'Safe, energetic character appearances suited for annual functions, fairs, and student events.',
    },
    {
      title: 'Businesses & Organizers',
      description: 'Lively mascot attractions for store launches, local promotions, and public programs.',
    },
  ],
};

/**
 * Centralized mascot gallery configuration.
 * To replace any temporary illustration with a real costume photo, place the image in
 * `public/images/mascots/` and set `imageUrl` (and optional `webpUrl`) on the slot below.
 */
export const MASCOT_GALLERY_SLOTS: MascotPreviewSlot[] = [
  {
    id: 'mascot-slot-1',
    slotCode: 'Slot 01',
    name: 'Friendly Lion Character',
    characterType: 'Animal Mascot',
    idealFor: 'Birthdays & Grand Openings',
    accentTone: 'orange',
    illustrationKey: 'lion',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Friendly Lion animal mascot costume character from Nirbhay Masti Events for birthday parties and grand openings',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/friendly-lion.png',
    summary:
      'A bold, welcoming lion costume character with a cheerful presence—great for lively venue entrances, crowd greetings, and upbeat celebration photos.',
    suitableEvents: [
      'Birthday Parties',
      'Grand Openings & Public Events',
      'School & College Events',
    ],
  },
  {
    id: 'mascot-slot-2',
    slotCode: 'Slot 02',
    name: 'Playful Panda Character',
    characterType: 'Animal Mascot',
    idealFor: 'Kids Parties & School Days',
    accentTone: 'purple',
    illustrationKey: 'panda',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Playful Panda animal mascot costume character from Nirbhay Masti Events for kids parties and school celebrations',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/playful-panda.png',
    summary:
      'An adorable, kid-favorite panda mascot costume that brings warm smiles, friendly high-fives, and joyful energy to family and campus gatherings.',
    suitableEvents: [
      'Birthday Parties',
      'School & College Events',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-slot-3',
    slotCode: 'Slot 03',
    name: 'Cheerful Teddy Character',
    characterType: 'Classic Character',
    idealFor: 'Weddings & Family Celebrations',
    accentTone: 'yellow',
    illustrationKey: 'teddy',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Cheerful Teddy classic mascot costume character from Nirbhay Masti Events for weddings and family celebrations',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/cheerful-teddy.png',
    summary:
      'A lovable teddy bear costume character suited for welcoming guests of every age, brightening family receptions, and posing for keepsake portraits.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Birthday Parties',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-slot-4',
    slotCode: 'Slot 04',
    name: 'Cartoon Hero Character',
    characterType: 'Cartoon Mascot',
    idealFor: 'Birthday Themes & Fests',
    accentTone: 'orange',
    illustrationKey: 'hero',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Cartoon Hero mascot costume character from Nirbhay Masti Events for themed birthday parties and campus fests',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/cartoon-hero.png',
    summary:
      'An energetic cartoon hero costume character designed to excite kids and young audiences during themed birthday celebrations, school fests, and stage appearances.',
    suitableEvents: [
      'Birthday Parties',
      'School & College Events',
      'Corporate Events & Promotions',
    ],
  },
  {
    id: 'mascot-slot-5',
    slotCode: 'Slot 05',
    name: 'Festive Elephant Character',
    characterType: 'Celebration Mascot',
    idealFor: 'Baraat Welcomes & Festivals',
    accentTone: 'purple',
    illustrationKey: 'elephant',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Festive Elephant celebration mascot costume character from Nirbhay Masti Events for baraat welcomes and cultural festivals',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/festive-elephant.png',
    summary:
      'A joyful festive elephant mascot costume tailored for grand family welcomes, cultural programs, baraat gatherings, and neighborhood celebrations.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Festivals & Special Occasions',
      'Grand Openings & Public Events',
    ],
  },
  {
    id: 'mascot-slot-6',
    slotCode: 'Slot 06',
    name: 'Party Bunny Character',
    characterType: 'Animal Mascot',
    idealFor: 'Promotions & Public Events',
    accentTone: 'yellow',
    illustrationKey: 'bunny',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Party Bunny animal mascot costume character from Nirbhay Masti Events for promotions, grand openings, and public events',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/party-bunny.png',
    summary:
      'A bright, approachable bunny mascot costume that draws cheerful attention at store launches, promotional events, children’s parties, and community fairs.',
    suitableEvents: [
      'Corporate Events & Promotions',
      'Grand Openings & Public Events',
      'Birthday Parties',
    ],
  },
];

export const CONTACT_PLACEHOLDERS = {
  location: 'Kosi Kalan, Mathura, Uttar Pradesh, India',
  businessEmail: 'works.nirbhay@gmail.com',
  phonePlaceholder: 'Phone number will be added here',
  emailPlaceholder: 'works.nirbhay@gmail.com',
  whatsappPlaceholder: 'WhatsApp contact will be added here',
};

export const SOCIAL_PLACEHOLDERS = [
  { name: 'Instagram', status: 'Profile link coming soon' },
  { name: 'Facebook', status: 'Page link coming soon' },
  { name: 'YouTube', status: 'Channel link coming soon' },
];
