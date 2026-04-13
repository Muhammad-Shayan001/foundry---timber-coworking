export interface Space {
  id: string;
  name: string;
  category: 'hotdesk' | 'private_office' | 'meeting_room' | 'acoustic_pod' | 'creative_loft';
  categoryLabel: string;
  capacity: string;
  sqft: number;
  hourlyRate: number;
  dailyRate: number;
  monthlyRate?: number;
  acousticRating: string;
  naturalLight: 'North Facing High-Arch' | 'South Daylight Skylight' | 'East Morning Sun' | 'Controlled Ambient';
  image: string;
  imageAlt: string;
  description: string;
  equipment: string[];
  floor: 'Level 1 (Mill Floor)' | 'Level 2 (Mezzanine Loft)';
  availableToday: boolean;
  hotspotCoordinates?: { x: number; y: number };
}

export const SPACES: Space[] = [
  {
    id: 'desk-mill-01',
    name: 'Flex Hot Desk — Mill Floor',
    category: 'hotdesk',
    categoryLabel: 'Flex Hot Desk',
    capacity: '1 Person',
    sqft: 32,
    hourlyRate: 8,
    dailyRate: 35,
    monthlyRate: 380,
    acousticRating: 'Ambient (42 dB)',
    naturalLight: 'North Facing High-Arch',
    image: 'https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Solid white oak communal hot desk table with brass task lamps and ergonomic mesh seating',
    description: 'Solid Oregon white oak communal workbench with embedded dual USB-C Power Delivery ports, warm 3000K brass task lamps, and Herman Miller Aeron chairs.',
    equipment: ['1Gbps Fiber Wi-Fi & Ethernet', 'Dual USB-C 100W Power', 'Ergonomic Herman Miller Seating', 'Lockable Locker Access'],
    floor: 'Level 1 (Mill Floor)',
    availableToday: true,
    hotspotCoordinates: { x: 28, y: 45 }
  },
  {
    id: 'studio-north-04',
    name: 'Private Studio — The Foundry Wing',
    category: 'private_office',
    categoryLabel: 'Private Team Studio',
    capacity: '4 – 6 Seats',
    sqft: 240,
    hourlyRate: 75,
    dailyRate: 320,
    monthlyRate: 1450,
    acousticRating: 'Isolated (STC 50)',
    naturalLight: 'North Facing High-Arch',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Enclosed glass-walled private office studio with black steel frames and timber desks',
    description: 'Double-glazed steel-framed private office suite with dual electric sit-stand oak desks, 4K LG Ultrafine monitors, and private keyless smart lock entry.',
    equipment: ['Keyless App Access', '2x 27" 4K Ergonomic Displays', 'Dimmable Lutron Lighting', 'Dedicated VLAN Network'],
    floor: 'Level 1 (Mill Floor)',
    availableToday: true,
    hotspotCoordinates: { x: 62, y: 30 }
  },
  {
    id: 'pod-quiet-02',
    name: 'Acoustic Focus Pod B',
    category: 'acoustic_pod',
    categoryLabel: 'Soundproof Pod',
    capacity: '1 Person',
    sqft: 18,
    hourlyRate: 18,
    dailyRate: 90,
    acousticRating: 'Ultra-Quiet (STC 54 Silent)',
    naturalLight: 'Controlled Ambient',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Acoustic silent telephone booth with wool felt wall lining and integrated LED ring light',
    description: 'Triple-layer felt-padded phone booth engineered for confidential client calls, video interviews, and uninterrupted deep focus work sessions.',
    equipment: ['4K Wide-Angle Cam Dock', 'Integrated Dimmable Ring Light', 'Quiet Active Ventilation', 'Acoustic Felt Baffling'],
    floor: 'Level 1 (Mill Floor)',
    availableToday: true,
    hotspotCoordinates: { x: 18, y: 70 }
  },
  {
    id: 'boardroom-loft',
    name: 'The Timber Boardroom',
    category: 'meeting_room',
    categoryLabel: 'Executive Conference Room',
    capacity: '12 – 16 Seats',
    sqft: 410,
    hourlyRate: 95,
    dailyRate: 650,
    acousticRating: 'Isolated (STC 52)',
    naturalLight: 'East Morning Sun',
    image: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Large wooden boardroom table with 12 leather chairs, 85 inch 4K display and glass walls',
    description: 'Impressive conference boardroom centered around a single 14-foot reclaimed Douglas fir slab table, equipped with Neat Bar 4K video conferencing.',
    equipment: ['85" 4K Neat Bar Video System', 'Ceiling Array Beamforming Mics', 'Magnetic Glass Whiteboard', 'Espresso & Catering Station'],
    floor: 'Level 2 (Mezzanine Loft)',
    availableToday: true,
    hotspotCoordinates: { x: 75, y: 65 }
  },
  {
    id: 'podcast-studio',
    name: 'Podcast & Audio Loft',
    category: 'creative_loft',
    categoryLabel: 'Audio & Content Loft',
    capacity: '1 – 4 People',
    sqft: 180,
    hourlyRate: 65,
    dailyRate: 380,
    acousticRating: 'Recording Grade (STC 58 Studio)',
    naturalLight: 'Controlled Ambient',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Professional podcast studio setup with broadcast microphones, soundproofing panels and warm lighting',
    description: 'Acoustically tuned sound recording studio equipped with 4x Shure SM7B microphones, Rodecaster Pro II console, and soft studio lighting.',
    equipment: ['4x Shure SM7B Broadcast Mics', 'Rodecaster Pro II Console', '4K Sony FX3 Video Capture', 'Custom Sound Baffles'],
    floor: 'Level 2 (Mezzanine Loft)',
    availableToday: false,
    hotspotCoordinates: { x: 45, y: 80 }
  },
  {
    id: 'studio-exec-01',
    name: 'Executive Corner Suite 2A',
    category: 'private_office',
    categoryLabel: 'Executive Office',
    capacity: '8 – 12 Seats',
    sqft: 520,
    hourlyRate: 140,
    dailyRate: 600,
    monthlyRate: 2800,
    acousticRating: 'Isolated (STC 52)',
    naturalLight: 'South Daylight Skylight',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Corner executive office suite with floor to ceiling factory windows and lounge armchairs',
    description: 'Corner studio featuring double-height ceiling arches, private 6-person breakout lounge area, mini espresso bar, and panoramic street views.',
    equipment: ['Private Lounge & Couch', 'En-Suite Mini Kitchenette', '4x Sit-Stand Electric Desks', 'Custom Keycard Access'],
    floor: 'Level 2 (Mezzanine Loft)',
    availableToday: true,
    hotspotCoordinates: { x: 82, y: 20 }
  }
];
