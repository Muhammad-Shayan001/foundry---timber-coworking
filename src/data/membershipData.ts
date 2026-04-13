export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number; // 15% discount price
  popular?: boolean;
  idealFor: string;
  accessHours: string;
  creditsIncluded: string;
  features: string[];
  ctaText: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'day-pass',
    name: 'Flex Day Pass',
    tagline: 'Ideal for remote workers needing occasional quiet focus.',
    monthlyPrice: 35, // per day
    annualMonthlyPrice: 30,
    idealFor: 'Freelancers & Travelers',
    accessHours: '8:00 AM – 7:00 PM (Mon–Fri)',
    creditsIncluded: '1 Hr Acoustic Pod Access',
    features: [
      'Unreserved solid oak hot desk access',
      'Symmetrical 1Gbps Fiber Wi-Fi',
      'Unlimited La Marzocco espresso & cold brew',
      'Soundproof phone booth access (1 hr included)',
      'Community kitchen & dog-friendly floor',
      'Print & scan credits (25 pages)'
    ],
    ctaText: 'Buy Day Pass'
  },
  {
    id: 'resident-desk',
    name: 'Dedicated Desk',
    tagline: 'Your permanent workspace, locked storage, and 24/7 keycard entry.',
    monthlyPrice: 450,
    annualMonthlyPrice: 385,
    popular: true,
    idealFor: 'Full-time Remote Engineers & Designers',
    accessHours: '24/7 Unlimited Access',
    creditsIncluded: '6 Hrs Conference Room Credits/mo',
    features: [
      'Dedicated personal desk with key-lock cabinet',
      'Dual 27" 4K LG monitor dock option',
      '24/7 App-keyless door & elevator access',
      '6 hours meeting room credits monthly',
      'Business address & mail/package receipt',
      'Guest passes (4 passes per month)',
      'Ergonomic Herman Miller Aeron chair'
    ],
    ctaText: 'Reserve Dedicated Desk'
  },
  {
    id: 'private-studio',
    name: 'Private Studio Suite',
    tagline: 'Lockable glass-front office suites for growing teams of 4 to 12.',
    monthlyPrice: 1450,
    annualMonthlyPrice: 1230,
    idealFor: 'Startups, Agencies & Boutique Firms',
    accessHours: '24/7 Dedicated Wing Access',
    creditsIncluded: '15 Hrs Conference Room Credits/mo',
    features: [
      'Fully furnished lockable private suite',
      'Electric sit-stand desks & ergonomic seating',
      'Custom company plaque at suite entry',
      '15 hours meeting room credits monthly',
      'Dedicated private VLAN & Wi-Fi SSID',
      'Daily housekeeping & waste removal',
      'Unlimited guest sign-in passes'
    ],
    ctaText: 'Inquire Studio Availability'
  },
  {
    id: 'enterprise-floor',
    name: 'Custom Floor Wing',
    tagline: 'Bespoke corporate wings for teams up to 35 with dedicated boardroom.',
    monthlyPrice: 3800,
    annualMonthlyPrice: 3230,
    idealFor: 'Established Companies & Regional Hubs',
    accessHours: '24/7 Priority Floor Access',
    creditsIncluded: 'Unlimited Meeting Room Access',
    features: [
      'Entire private mezzanine wing with internal lounge',
      'Dedicated executive boardroom & kitchen',
      'Custom acoustic acoustic baffling & brand interior',
      'Dedicated community manager support',
      'Full IT rack space & fiber backup line',
      'Flexible month-to-month or custom agreements'
    ],
    ctaText: 'Book Enterprise Tour'
  }
];
