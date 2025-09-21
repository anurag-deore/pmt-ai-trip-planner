export const APP_CONFIG = {
  name: 'PlanMyTrip',
  description: 'Plan amazing trips with personalized itineraries',
  version: '1.0.0',
} as const;

export const ROUTES = {
  HOME: '/',
  RESULTS: '/results',
  GUIDES: '/guides',
  HOTELS: '/hotels',
} as const;

export const FORM_CONFIG = {
  MIN_DESTINATION_LENGTH: 2,
  MAX_DESTINATION_LENGTH: 100,
  MAX_TRIPMATES: 10,
} as const;

export const ACTIVITY_CATEGORIES = [
  'sightseeing',
  'dining',
  'entertainment',
  'shopping',
  'outdoor',
  'cultural',
  'relaxation',
  'adventure',
] as const;

export const ACCOMMODATION_TYPES = [
  'hotel',
  'hostel',
  'apartment',
  'resort',
  'bed_and_breakfast',
  'camping',
] as const;

export const TRANSPORTATION_TYPES = [
  'flight',
  'train',
  'bus',
  'car',
  'taxi',
  'walking',
  'public_transport',
] as const;
