import { Milestone, LeadershipStop, TravelEssential, PlaceIExplore } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: 'hapur',
    location: 'Hapur, Uttar Pradesh',
    coordinates: '28.7306° N, 77.7818° E',
    title: 'Hapur (Journey Begins)',
    subtitle: 'Where the Roots Were Planted',
    period: 'Early Years',
    description: 'My adventure started here. Born and raised in Hapur, a vibrant town near India\'s capital. Growing up in a cultural and trading hub sparked my early fascination with storytelling, local commerce, and the diverse journeys of people.',
    accomplishments: [
      'Developed lifelong curiosity about brand narratives and consumer habits',
      'Built early foundations in creative writing and graphic design',
      'Learned the art of connecting with individuals from various walks of life'
    ],
    stampText: 'HAPUR DEPARTURE',
    themeColor: 'coral'
  },
  {
    id: 'iit-bbs',
    location: 'IIT Bhubaneswar',
    coordinates: '20.1484° N, 85.6712° E',
    title: 'IIT Bhubaneswar',
    subtitle: 'B.Tech – Civil Engineering',
    period: '2019 – 2023',
    description: 'Stepping into an Institute of National Importance honed my rigorous analytical toolkit. Beyond structures and concrete, I discovered my passion for human systems: creative design, student coordination, and corporate relations.',
    accomplishments: [
      'Graduated with a solid foundation in complex analytical problem solving and data modeling',
      'Elected/appointed to multiple major campus leadership positions',
      'Pioneered campus-wide digital initiatives and designed cross-channel promotion systems'
    ],
    stampText: 'IIT BBS ENTRY',
    themeColor: 'teal'
  },
  {
    id: 'bpcl',
    location: 'Bharat Petroleum (BPCL)',
    coordinates: 'Various Locations, India',
    title: 'Bharat Petroleum Corp. Ltd.',
    subtitle: 'Territory Engineering Manager',
    period: '2023 – 2024',
    description: 'Stepped into the field as Territory Engineering Manager at BPCL (a Fortune 500 PSU). This was on-the-ground training in logistics, retail operation management, and B2B strategy. I managed complex retail channels, coordinated diverse field teams, and drove sales growth.',
    accomplishments: [
      'Managed extensive retail infrastructure and distribution channels across the territory',
      'Led on-ground teams and successfully negotiated with local vendors and stakeholders',
      'Optimized fuel station layouts and operational flows, driving a noticeable rise in customer throughput'
    ],
    stampText: 'BPCL DEPARTURE',
    themeColor: 'mustard'
  },
  {
    id: 'mdi',
    location: 'MDI Gurgaon',
    coordinates: '28.4682° N, 77.0818° E',
    title: 'MDI Gurgaon',
    subtitle: 'PGDM – International Business',
    period: '2024 – 2026',
    description: 'Channeled my analytical engineering background and territory operations experience into a PGDM in International Business at a premier management institute. Focused heavily on marketing management, buyer behavior, global brand strategy, and commercial storytelling.',
    accomplishments: [
      'Consistently ranked top-tier in marketing case competitions and marketing campaigns',
      'Deepened analytical expertise in brand positioning, consumer psychology, and market research',
      'Equipped with cutting-edge tools to decode market trends and formulate global brand strategies'
    ],
    stampText: 'MDI GURGAON',
    themeColor: 'teal'
  },
  {
    id: 'destination',
    location: 'Global Marketing Frontier',
    coordinates: '0.0000° N, 0.0000° E',
    title: 'Brand / Product Marketing',
    subtitle: 'The Ultimate Port of Call',
    period: 'Immediate Future',
    description: 'This is where all my tracks converge. Combining engineering analytics (IIT) with field operations leadership (BPCL) and business strategy (MDI), I am embarking on a career in Brand and Product Marketing to build and grow unforgettable customer experiences.',
    accomplishments: [
      'Ready to craft compelling consumer stories backed by robust quantitative research',
      'Eager to lead cross-functional launch teams from ideation to campaign execution',
      'Poised to turn complex market insights into actionable growth strategies'
    ],
    stampText: 'DESTINATION: MARKETING',
    themeColor: 'dark'
  }
];

export const LEADERSHIP_STOPS: LeadershipStop[] = [
  {
    id: 'lead-1',
    role: 'Student Placement Coordinator',
    organization: 'IIT Bhubaneswar',
    period: '2022 – 2023',
    description: 'Liaised with major national and global conglomerates. Directed student-employer relationships, designed the annual placement brochure, and managed logistic operations for campus recruitments.',
    highlight: 'Facilitated drives securing placements for a batch of 200+ engineering graduates.',
    iconName: 'Award'
  },
  {
    id: 'lead-2',
    role: 'Governor – Web & Design Society',
    organization: 'IIT Bhubaneswar',
    period: '2021 – 2022',
    description: 'Led a creative guild of designers and developers. Reimagined the visual identity of the institution\'s web portals and coordinated graphics for all major student initiatives.',
    highlight: 'Standardized visual assets and digital branding across student bodies.',
    iconName: 'Palette'
  },
  {
    id: 'lead-3',
    role: 'Sponsorship Core Head – Alma Fiesta',
    organization: 'IIT Bhubaneswar Annual Socio-Cultural Fest',
    period: '2021 – 2022',
    description: 'Headed corporate relations and pitches. Conducted market studies to frame high-value corporate sponsorship tiers and led a negotiations team.',
    highlight: 'Secured critical national sponsorships, exceeding previous collection benchmarks.',
    iconName: 'TrendingUp'
  },
  {
    id: 'lead-4',
    role: 'Publicity Coordinator – Civil Engineering Society',
    organization: 'IIT Bhubaneswar',
    period: '2020 – 2021',
    description: 'Managed public relations, online campaigns, and social media outreach. Organized webinars and panel discussions with industry captains to bridge academic-industry gaps.',
    highlight: 'Grew active social media follower engagement by over 45% during the academic year.',
    iconName: 'Megaphone'
  }
];

export const TRAVEL_ESSENTIALS: TravelEssential[] = [
  {
    name: 'Storytelling',
    tagColor: 'bg-vintage-coral text-white border-vintage-coral',
    stickerShape: 'tag',
    description: 'The ability to find the emotional core of any product or data point and weave it into a resonant, human-centric narrative.',
    lessonLearned: 'Learned in Hapur\'s marketplace and refined through campus marketing campaigns.'
  },
  {
    name: 'Communication',
    tagColor: 'bg-vintage-teal text-white border-vintage-teal',
    stickerShape: 'badge',
    description: 'Clear, concise, and persuasive articulation across teams, stakeholders, and cultures. Effective at translating complex metrics into strategic value.',
    lessonLearned: 'Honed through placements coordination and high-stakes corporate recruitment pitches.'
  },
  {
    name: 'Leadership',
    tagColor: 'bg-vintage-dark text-vintage-cream border-vintage-dark',
    stickerShape: 'circle',
    description: 'Empathetic team building, delegation, and inspiring cross-functional groups towards a unified vision with calm direction.',
    lessonLearned: 'Tested in rugged BPCL field operations and corporate negotiations.'
  },
  {
    name: 'Problem Solving',
    tagColor: 'bg-vintage-mustard text-vintage-dark border-vintage-mustard',
    stickerShape: 'oval',
    description: 'Structured analytical thinking. Breaking down intricate problems into manageable vectors, testing solutions, and executing data-driven fixes.',
    lessonLearned: 'Forged in IIT Civil Engineering structural designs and supply-chain logistics.'
  },
  {
    name: 'Creativity',
    tagColor: 'bg-[#89a894] text-vintage-dark border-[#89a894]',
    stickerShape: 'tag',
    description: 'Approaching market campaigns and strategy from unique angles, producing distinctive visual designs and campaign blueprints.',
    lessonLearned: 'Cultivated as the Web & Design Society Governor and graphic strategist.'
  },
  {
    name: 'Strategic Thinking',
    tagColor: 'bg-[#b68973] text-white border-[#b68973]',
    stickerShape: 'badge',
    description: 'Connecting macro consumer trends with company capabilities to map out multi-step campaigns that capture market share.',
    lessonLearned: 'Mastered through PGDM case analyses at MDI Gurgaon.'
  }
];

export const PLACES_I_LOVE: PlaceIExplore[] = [
  {
    name: 'Badminton',
    description: 'Fast-paced, strategic rallies that demand sharp focus and rapid reflexes.',
    iconName: 'Activity',
    stampStyle: 'rotate-3 border-dashed hover:rotate-0'
  },
  {
    name: 'Reading',
    description: 'Journeying through non-fiction, biographies, and marketing casebooks to gain new perspectives.',
    iconName: 'BookOpen',
    stampStyle: '-rotate-2 border-double hover:rotate-0'
  },
  {
    name: 'Travelling',
    description: 'Collecting footprints across historical sites and dynamic transit hubs.',
    iconName: 'Compass',
    stampStyle: 'rotate-6 border-solid hover:rotate-0'
  },
  {
    name: 'Exploring New Cities',
    description: 'Observing localized street advertising, micro-retail patterns, and urban cultures.',
    iconName: 'Milestone',
    stampStyle: '-rotate-6 border-dotted hover:rotate-0'
  },
  {
    name: 'Meeting New People',
    description: 'Listening to personal narratives and discovering the unique mental maps we each carry.',
    iconName: 'Users',
    stampStyle: 'rotate-1 border-solid hover:rotate-0'
  }
];

export const PASSPORT_CONTACT = {
  surname: 'GARG',
  givenNames: 'CHIRAG',
  nationality: 'INDIAN',
  passportNo: 'E9847102A',
  dateOfBirth: '26 JUN 2002',
  sex: 'M',
  placeOfBirth: 'HAPUR',
  issuingAuthority: 'IIT / MDI GURGAON',
  dateOfIssue: '01 AUG 2019',
  dateOfExpiry: 'NEVER-EXPIRED',
  email: 'chiraggarg2662002@gmail.com',
  phone: '+91 99538 41240', // Representative professional number format or exact if desired
  location: 'Gurugram, Haryana, India',
  linkedinUrl: 'https://www.linkedin.com/in/chirag-garg-mdi/',
  githubUrl: 'https://github.com/chiraggarg26',
  
  // STATIC PHOTO PATH CONFIGURATION
  // Place your static photo path here! You can use:
  // 1. A local asset path (e.g. "/my_photo.jpg" after putting it in the public folder)
  // 2. An external image link (e.g., "https://images.unsplash.com/photo-...")
  // 3. Or leave it as "" to use the default silhouette vector or your uploaded photo.
  photoUrl: '', 
};
