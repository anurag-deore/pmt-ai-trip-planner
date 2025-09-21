import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';

export interface Place {
  id: string;
  name: string;
  location: string;
  description?: string;
  imageUrl?: string;
  rating?: number;
  saved: boolean;
  category: string;
  coordinates?: [number, number];
  cost?: number;
  website?: string;
  phone?: string;
}

export interface PlaceCategory {
  id: string;
  name: string;
  icon: string;
  places: Place[];
}

export interface ExploreItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  rating?: number;
  saved?: boolean;
}

interface PlacesState {
  categories: PlaceCategory[];
  exploreItems: ExploreItem[];
  expandedCategories: string[];
  
  // Actions
  addPlace: (categoryId: string, place: Place) => void;
  updatePlace: (placeId: string, updates: Partial<Place>) => void;
  removePlace: (placeId: string) => void;
  toggleSaved: (placeId: string) => void;
  
  addCategory: (category: PlaceCategory) => void;
  updateCategory: (categoryId: string, updates: Partial<PlaceCategory>) => void;
  removeCategory: (categoryId: string) => void;
  
  toggleCategoryExpanded: (categoryId: string) => void;
  
  updateExploreItem: (itemId: string, updates: Partial<ExploreItem>) => void;
  toggleExploreItemSaved: (itemId: string) => void;
  
  // Getters
  getSavedPlaces: () => Place[];
  getPlacesByCategory: (categoryId: string) => Place[];
  searchPlaces: (query: string) => Place[];
}

const defaultCategories: PlaceCategory[] = [
  {
    id: 'landmarks',
    name: 'Landmarks',
    icon: 'MapPin',
    places: [
      {
        id: '1',
        name: 'Sagrada Familia',
        location: 'Barcelona, Spain',
        imageUrl: '/api/placeholder/80/80',
        saved: true,
        rating: 4.8,
        category: 'landmarks',
        coordinates: [41.4036, 2.1744],
        description: 'Iconic basilica designed by Antoni Gaudí'
      },
      {
        id: '2',
        name: 'Colosseum',
        location: 'Rome, Italy',
        imageUrl: '/api/placeholder/80/80',
        saved: false,
        rating: 4.9,
        category: 'landmarks',
        coordinates: [41.8902, 12.4922],
        description: 'Ancient Roman amphitheater'
      },
      {
        id: '3',
        name: 'Eiffel Tower',
        location: 'Paris, France',
        imageUrl: '/api/placeholder/80/80',
        saved: true,
        rating: 4.7,
        category: 'landmarks',
        coordinates: [48.8584, 2.2945],
        description: 'Iconic iron lattice tower'
      }
    ]
  },
  {
    id: 'restaurants',
    name: 'Restaurants',
    icon: 'Utensils',
    places: []
  },
  {
    id: 'museums',
    name: 'Museums',
    icon: 'Building',
    places: []
  }
];

const defaultExploreItems: ExploreItem[] = [
  {
    id: '1',
    title: 'European Christmas Markets',
    description: 'Festive markets for holiday shopping and seasonal treats',
    imageUrl: '/api/placeholder/280/160',
    category: 'Seasonal',
    rating: 4.8,
    saved: false
  },
  {
    id: '2',
    title: 'Bucket list recommendations',
    description: 'Popular spots for first-time visitors to Europe',
    imageUrl: '/api/placeholder/280/160',
    category: 'Popular',
    rating: 4.9,
    saved: true
  },
  {
    id: '3',
    title: 'Instagrammable places',
    description: 'Perfect spots for social media photos',
    imageUrl: '/api/placeholder/280/160',
    category: 'Photography',
    rating: 4.7,
    saved: false
  }
];

export const usePlacesStore = create<PlacesState>()(
  persist(
    immer((set, get) => ({
      categories: defaultCategories,
      exploreItems: defaultExploreItems,
      expandedCategories: ['landmarks'],

      addPlace: (categoryId, place) =>
        set((state) => {
          const category = state.categories.find(c => c.id === categoryId);
          if (category) {
            category.places.push(place);
          }
        }),

      updatePlace: (placeId, updates) =>
        set((state) => {
          state.categories.forEach(category => {
            const place = category.places.find(p => p.id === placeId);
            if (place) {
              Object.assign(place, updates);
            }
          });
        }),

      removePlace: (placeId) =>
        set((state) => {
          state.categories.forEach(category => {
            const index = category.places.findIndex(p => p.id === placeId);
            if (index > -1) {
              category.places.splice(index, 1);
            }
          });
        }),

      toggleSaved: (placeId) =>
        set((state) => {
          state.categories.forEach(category => {
            const place = category.places.find(p => p.id === placeId);
            if (place) {
              place.saved = !place.saved;
            }
          });
        }),

      addCategory: (category) =>
        set((state) => {
          state.categories.push(category);
        }),

      updateCategory: (categoryId, updates) =>
        set((state) => {
          const category = state.categories.find(c => c.id === categoryId);
          if (category) {
            Object.assign(category, updates);
          }
        }),

      removeCategory: (categoryId) =>
        set((state) => {
          const index = state.categories.findIndex(c => c.id === categoryId);
          if (index > -1) {
            state.categories.splice(index, 1);
          }
        }),

      toggleCategoryExpanded: (categoryId) =>
        set((state) => {
          const index = state.expandedCategories.indexOf(categoryId);
          if (index > -1) {
            state.expandedCategories.splice(index, 1);
          } else {
            state.expandedCategories.push(categoryId);
          }
        }),

      updateExploreItem: (itemId, updates) =>
        set((state) => {
          const item = state.exploreItems.find(i => i.id === itemId);
          if (item) {
            Object.assign(item, updates);
          }
        }),

      toggleExploreItemSaved: (itemId) =>
        set((state) => {
          const item = state.exploreItems.find(i => i.id === itemId);
          if (item) {
            item.saved = !item.saved;
          }
        }),

      getSavedPlaces: () => {
        const state = get();
        const savedPlaces: Place[] = [];
        state.categories.forEach(category => {
          category.places.forEach(place => {
            if (place.saved) {
              savedPlaces.push(place);
            }
          });
        });
        return savedPlaces;
      },

      getPlacesByCategory: (categoryId) => {
        const state = get();
        const category = state.categories.find(c => c.id === categoryId);
        return category ? category.places : [];
      },

      searchPlaces: (query) => {
        const state = get();
        const results: Place[] = [];
        const lowerQuery = query.toLowerCase();
        
        state.categories.forEach(category => {
          category.places.forEach(place => {
            if (
              place.name.toLowerCase().includes(lowerQuery) ||
              place.location.toLowerCase().includes(lowerQuery) ||
              place.description?.toLowerCase().includes(lowerQuery)
            ) {
              results.push(place);
            }
          });
        });
        
        return results;
      },
    })),
    {
      name: 'places-store',
    }
  )
);
