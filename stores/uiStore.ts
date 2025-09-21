import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface UIState {
  // Sidebar state
  sidebarActiveSection: string;
  sidebarCollapsed: boolean;
  
  // Map state
  mapCenter: [number, number];
  mapZoom: number;
  selectedLocation: string | null;
  
  // Carousel state
  exploreCarouselIndex: number;
  
  // Section collapse state
  exploreSectionCollapsed: boolean;
  
  // Modal/Dialog state
  modals: {
    addActivity: boolean;
    addPlace: boolean;
    addExpense: boolean;
    editTrip: boolean;
  };
  
  // Loading states
  loadingStates: {
    itinerary: boolean;
    places: boolean;
    budget: boolean;
  };
  
  // Notifications
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    timestamp: number;
  }>;
  
  // Actions
  setSidebarActiveSection: (section: string) => void;
  toggleSidebarCollapsed: () => void;
  
  setMapCenter: (center: [number, number]) => void;
  setMapZoom: (zoom: number) => void;
  setSelectedLocation: (locationId: string | null) => void;
  
  setExploreCarouselIndex: (index: number) => void;
  
  toggleExploreSectionCollapsed: () => void;
  
  openModal: (modal: keyof UIState['modals']) => void;
  closeModal: (modal: keyof UIState['modals']) => void;
  closeAllModals: () => void;
  
  setLoadingState: (key: keyof UIState['loadingStates'], loading: boolean) => void;
  
  addNotification: (notification: Omit<UIState['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIState>()(
  immer((set) => ({
    // Initial state
    sidebarActiveSection: 'overview',
    sidebarCollapsed: false,
    
    mapCenter: [50.0755, 14.4378], // Prague, Czech Republic
    mapZoom: 5,
    selectedLocation: null,
    
    exploreCarouselIndex: 0,
    
    exploreSectionCollapsed: false,
    
    modals: {
      addActivity: false,
      addPlace: false,
      addExpense: false,
      editTrip: false,
    },
    
    loadingStates: {
      itinerary: false,
      places: false,
      budget: false,
    },
    
    notifications: [],

    // Actions
    setSidebarActiveSection: (section) =>
      set((state) => {
        state.sidebarActiveSection = section;
      }),

    toggleSidebarCollapsed: () =>
      set((state) => {
        state.sidebarCollapsed = !state.sidebarCollapsed;
      }),

    setMapCenter: (center) =>
      set((state) => {
        state.mapCenter = center;
      }),

    setMapZoom: (zoom) =>
      set((state) => {
        state.mapZoom = zoom;
      }),

    setSelectedLocation: (locationId) =>
      set((state) => {
        state.selectedLocation = locationId;
      }),

    setExploreCarouselIndex: (index) =>
      set((state) => {
        state.exploreCarouselIndex = index;
      }),

    toggleExploreSectionCollapsed: () =>
      set((state) => {
        state.exploreSectionCollapsed = !state.exploreSectionCollapsed;
      }),

    openModal: (modal) =>
      set((state) => {
        state.modals[modal] = true;
      }),

    closeModal: (modal) =>
      set((state) => {
        state.modals[modal] = false;
      }),

    closeAllModals: () =>
      set((state) => {
        Object.keys(state.modals).forEach(key => {
          state.modals[key as keyof UIState['modals']] = false;
        });
      }),

    setLoadingState: (key, loading) =>
      set((state) => {
        state.loadingStates[key] = loading;
      }),

    addNotification: (notification) =>
      set((state) => {
        const id = Date.now().toString();
        state.notifications.push({
          ...notification,
          id,
          timestamp: Date.now(),
        });
      }),

    removeNotification: (id) =>
      set((state) => {
        const index = state.notifications.findIndex(n => n.id === id);
        if (index > -1) {
          state.notifications.splice(index, 1);
        }
      }),

    clearNotifications: () =>
      set((state) => {
        state.notifications = [];
      }),
  }))
);
