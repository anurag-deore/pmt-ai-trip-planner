export interface TripFormData {
  destination: string;
  startDate?: string;
  endDate?: string;
  tripmates?: string[];
  friends?: string[];
}

export interface TripItinerary {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  days: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  activities: Activity[];
  accommodation?: Accommodation;
  transportation?: Transportation[];
  timeline?: TimelineItem[];
}

export interface TimelineItem {
  id: string;
  type: 'place' | 'transportation';
  place?: Place;
  transportation?: Transportation;
  order: number;
}

export interface Place {
  id: string;
  name: string;
  description?: string;
  location: string;
  coordinates?: [number, number]; // [latitude, longitude]
  startTime?: string;
  endTime?: string;
  duration?: number; // in minutes
  cost?: number;
  category: ActivityCategory | string;
  rating?: number;
  imageUrl?: string;
  isStartingPoint?: boolean; // for hotels/accommodations
}

export interface Activity {
  id: string;
  name: string;
  description?: string;
  location: string;
  startTime?: string;
  endTime?: string;
  duration?: number; // in minutes
  cost?: number;
  category: ActivityCategory | string;
  rating?: number;
  imageUrl?: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: AccommodationType;
  location: string;
  checkIn: string;
  checkOut: string;
  cost?: number;
  rating?: number;
  imageUrl?: string;
}

export interface Transportation {
  id: string;
  type: TransportationType;
  from: string;
  to: string;
  departureTime?: string;
  arrivalTime?: string;
  cost?: number;
  duration?: number; // in minutes
  label?: string; // e.g., "Bus M-10 (25 mins)"
}

export type ActivityCategory = 
  | 'sightseeing' 
  | 'dining' 
  | 'entertainment' 
  | 'shopping' 
  | 'outdoor' 
  | 'cultural' 
  | 'relaxation' 
  | 'adventure';

export type AccommodationType = 
  | 'hotel' 
  | 'hostel' 
  | 'apartment' 
  | 'resort' 
  | 'bed_and_breakfast' 
  | 'camping';

export type TransportationType = 
  | 'flight' 
  | 'train' 
  | 'bus' 
  | 'car' 
  | 'taxi' 
  | 'walking' 
  | 'public_transport';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface TripMate extends User {
  role: 'owner' | 'collaborator' | 'viewer';
  joinedAt: string;
}
