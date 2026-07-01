export interface Review {
  id: string;
  userName: string;
  userInitials: string;
  rating: number;
  timeAgo: string;
  content: string;
}

export type FacilityCategory = 'restroom' | 'fountain' | 'bench' | 'smoking' | 'period' | 'family' | 'trash';

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  distance: number; // in meters
  rating: number;
  ratingCount: number;
  locationName: string; // e.g., "Main Entrance, South Wing"
  address: string;
  latitude: number; // Y-percent on the custom map image (0-100)
  longitude: number; // X-percent on the custom map image (0-100)
  features: string[]; // e.g., ["Accessible", "Baby Care", "Filtered"]
  openStatus: string; // e.g., "Open now until 10 PM"
  isOpen: boolean;
  isClosingSoon?: boolean;
  imageUrl: string;
  phone?: string;
  reviews: Review[];
}

export interface UserPreferences {
  wheelchairFriendly: boolean;
  brailleHighContrast: boolean;
  allGender: boolean;
}
