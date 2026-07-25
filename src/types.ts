export interface Milestone {
  id: string;
  location: string;
  coordinates: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  accomplishments: string[];
  stampText: string;
  themeColor: 'teal' | 'mustard' | 'coral' | 'dark';
}

export interface LeadershipStop {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlight: string;
  iconName: string;
}

export interface TravelEssential {
  name: string;
  tagColor: string;
  stickerShape: 'circle' | 'badge' | 'tag' | 'oval';
  description: string;
  lessonLearned: string;
}

export interface PlaceIExplore {
  name: string;
  description: string;
  iconName: string;
  stampStyle: string; // Tailwind rotation, border classes
}

export interface BoardingPassData {
  companyName: string;
  role: string;
  seatNumber: string;
  gate: string;
  departureDate: string;
}

