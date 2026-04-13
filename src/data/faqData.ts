export interface FAQItem {
  question: string;
  answer: string;
  category: 'Access' | 'Amenities' | 'Billing' | 'Acoustics';
}

export const FAQS: FAQItem[] = [
  {
    question: 'How does keyless app access work for 24/7 members?',
    answer: 'Once your membership or studio lease is active, you receive a secure digital key link for the Kisi Mobile App on your iOS or Android phone. Tap your phone against the brass reader at the main entrance or suite doors for instantaneous Bluetooth unlock.',
    category: 'Access'
  },
  {
    question: 'What internet speeds and redundancy specs are installed?',
    answer: 'We operate a primary 1Gbps symmetrical enterprise fiber line via Wave Broadband, backed up by a secondary automatic-failover Starlink Satellite business link. Network jacks at dedicated desks deliver sub-4ms ping latency.',
    category: 'Amenities'
  },
  {
    question: 'Can I bring clients or guests for meetings?',
    answer: 'Yes! Dedicated Desk members receive 4 guest passes per month, and Private Studio members have unlimited guest passes. Guests simply scan the QR code at the reception desk to sign in.',
    category: 'Access'
  },
  {
    question: 'How quiet are the phone booths and meeting rooms?',
    answer: 'Every phone booth is built with triple-pane laminated glass and dense acoustic wool felt rated STC 54. Inside noise levels stay below 35 dB, meaning confidential investor calls or high-stakes pitches will never leak.',
    category: 'Acoustics'
  },
  {
    question: 'What is your coffee bar setup?',
    answer: 'We host a dual-group La Marzocco Linea PB espresso machine stocked with single-origin beans roasted weekly by Heart Coffee Roasters in Portland, alongside Oatly, whole milk, and cold brew on tap.',
    category: 'Amenities'
  },
  {
    question: 'Are memberships month-to-month or long-term contract?',
    answer: 'All memberships operate on simple month-to-month terms with a 30-day notice period. Annual billing is optional and grants a 15% discount across all tiers.',
    category: 'Billing'
  }
];
