export type ProjectCategory =
  | 'Live Concerts'
  | 'Music Festivals'
  | 'College Fests'
  | 'Corporate Events'
  | 'Brand Activations'
  | 'Weddings & Celebrations'
  | 'Themed Social Gatherings';

export interface CapabilityItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  typicalScope: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const HERO_IMAGE = '/src/assets/images/nexus_hero_stage_1798293281498.jpg';

export const EVENT_FORMATS: ProjectCategory[] = [
  'Live Concerts',
  'Music Festivals',
  'College Fests',
  'Corporate Events',
  'Brand Activations',
  'Weddings & Celebrations',
  'Themed Social Gatherings',
];

export const CORE_SERVICES: string[] = [
  'End-to-End Event Management',
  'Artist Coordination',
  'Sponsorship Acquisition',
  'Brand Partnerships',
  'Experiential Marketing',
  'Event Promotions',
  'Ticketing',
  'Production & On-Ground Execution',
];

export const ABOUT_PARAGRAPHS: string[] = [
  'Nexus Entertainments is a dynamic event management and entertainment company specialising in conceptualising, planning, promoting and executing diverse events and experiences.',
  'We operate across live concerts, music festivals, college fests, corporate events, brand activations, weddings, private celebrations and themed social gatherings. Our services include end-to-end event management, artist coordination, sponsorship acquisition, brand partnerships, experiential marketing, event promotions, ticketing, production and on-ground execution.',
  'At Nexus, we bring together brands, artists and audiences to create engaging experiences, meaningful partnerships and memorable events.',
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'End-to-End Event Management & Execution',
    summary:
      'Complete concept development, budgeting, scheduling, vendor coordination, production, and on-ground execution from first brief to final strike.',
    deliverables: [
      'Concept design, run-of-show & scheduling',
      'Venue scouting & local logistics',
      'Stage, sound, lighting & AV production',
      'Dedicated on-ground execution team',
    ],
    typicalScope: 'Concerts, fests, corporate & private events',
  },
  {
    number: '02.',
    title: 'Artist Coordination & Live Programming',
    summary:
      'End-to-end artist booking coordination, hospitality, technical rider advancing, and stage changeover management for live concerts, festivals, and college fests.',
    deliverables: [
      'Artist scheduling & hospitality logistics',
      'Technical rider advancing & soundcheck slots',
      'Backstage & green-room management',
      'Curated lineups for diverse audiences',
    ],
    typicalScope: 'Live concerts, music & college festivals',
  },
  {
    number: '03.',
    title: 'Sponsorship Acquisition & Brand Partnerships',
    summary:
      'Structured sponsorship decks, outreach, partner negotiation, and on-site deliverable fulfilment connecting commercial brands with high-engagement audiences.',
    deliverables: [
      'Sponsor tier packaging & pitch decks',
      'Brand outreach & partnership negotiation',
      'On-ground sponsor branding & visibility',
      'Post-event partnership wrap reports',
    ],
    typicalScope: 'Festivals, concerts & campus properties',
  },
  {
    number: '04.',
    title: 'Experiential Marketing, Promotions & Ticketing',
    summary:
      'Integrated campaign rollouts, audience promotions, ticketing workflows, and interactive brand activations built to drive footfall and engagement.',
    deliverables: [
      'Promotional strategy & digital rollouts',
      'Ticketing setup & entry-gate coordination',
      'Interactive stalls & brand activation zones',
      'Audience engagement & check-in operations',
    ],
    typicalScope: 'Public ticketed shows & brand launches',
  },
  {
    number: '05.',
    title: 'Weddings, Celebrations & Themed Gatherings',
    summary:
      'Thoughtfully planned weddings, private celebrations, and themed social gatherings pairing strong creative direction with dependable event management.',
    deliverables: [
      'Theme direction, decor & lighting ambiance',
      'Entertainment curation & artist scheduling',
      'Guest flow & hospitality coordination',
      'Timeline management across multi-day functions',
    ],
    typicalScope: 'Weddings, private & themed social events',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Conceptualise & Plan',
    duration: 'Discovery',
    description:
      'We define the event concept, audience format, venue requirements, and realistic budget before locking the roadmap.',
  },
  {
    number: '02.',
    title: 'Partnerships & Promotion',
    duration: 'Pre-Production',
    description:
      'Coordinating artists, sponsorship acquisition, brand partnerships, promotional rollouts, and ticketing channels.',
  },
  {
    number: '03.',
    title: 'Production & Show Day',
    duration: 'Execution',
    description:
      'Full technical setup, rehearsals, entry operations, and hands-on on-ground execution from doors to close.',
  },
  {
    number: '04.',
    title: 'Wrap & Follow-Through',
    duration: 'Post-Event',
    description:
      'Clean load-out, partner deliverable check-ins, and a clear wrap-up to build lasting relationships for future editions.',
  },
];
