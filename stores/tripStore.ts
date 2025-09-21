import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist } from 'zustand/middleware';
import { TripFormData, TripItinerary, Activity, Accommodation, Transportation } from '@/types/trip';

interface TripState {
  // Form state
  formData: TripFormData;
  formErrors: Partial<Record<keyof TripFormData, string>>;
  isSubmitting: boolean;
  
  // Current itinerary
  currentItinerary: TripItinerary | null;
  isLoading: boolean;
  
  // UI state
  expandedDays: string[];
  activeSection: string;
  
  // Actions
  updateFormField: (field: keyof TripFormData, value: string | string[]) => void;
  setFormErrors: (errors: Partial<Record<keyof TripFormData, string>>) => void;
  setSubmitting: (isSubmitting: boolean) => void;
  resetForm: () => void;
  
  setCurrentItinerary: (itinerary: TripItinerary | null) => void;
  setLoading: (isLoading: boolean) => void;
  
  toggleDay: (dayId: string) => void;
  setActiveSection: (section: string) => void;
  
  addActivity: (dayNumber: number, activity: Activity) => void;
  updateActivity: (dayNumber: number, activityId: string, updates: Partial<Activity>) => void;
  removeActivity: (dayNumber: number, activityId: string) => void;
  
  addAccommodation: (accommodation: Accommodation) => void;
  updateAccommodation: (accommodationId: string, updates: Partial<Accommodation>) => void;
  removeAccommodation: (accommodationId: string) => void;
  
  addTransportation: (transportation: Transportation) => void;
  updateTransportation: (transportationId: string, updates: Partial<Transportation>) => void;
  removeTransportation: (transportationId: string) => void;
}

const initialFormData: TripFormData = {
  destination: '',
  startDate: '',
  endDate: '',
  tripmates: [],
  friends: [],
};

export const useTripStore = create<TripState>()(
  persist(
    immer((set) => ({
      // Initial state
      formData: initialFormData,
      formErrors: {},
      isSubmitting: false,
      currentItinerary: null,
      isLoading: false,
      expandedDays: ['day-1'],
      activeSection: 'overview',

      // Form actions
      updateFormField: (field, value) =>
        set((state) => {
          (state.formData[field] as typeof value) = value;
          // Clear error when user starts typing
          if (state.formErrors[field]) {
            delete state.formErrors[field];
          }
        }),

      setFormErrors: (errors) =>
        set((state) => {
          state.formErrors = errors;
        }),

      setSubmitting: (isSubmitting) =>
        set((state) => {
          state.isSubmitting = isSubmitting;
        }),

      resetForm: () =>
        set((state) => {
          state.formData = initialFormData;
          state.formErrors = {};
          state.isSubmitting = false;
        }),

      // Itinerary actions
      setCurrentItinerary: (itinerary) =>
        set((state) => {
          state.currentItinerary = itinerary;
        }),

      setLoading: (isLoading) =>
        set((state) => {
          state.isLoading = isLoading;
        }),

      // UI actions
      toggleDay: (dayId) =>
        set((state) => {
          const index = state.expandedDays.indexOf(dayId);
          if (index > -1) {
            state.expandedDays.splice(index, 1);
          } else {
            state.expandedDays.push(dayId);
          }
        }),

      setActiveSection: (section) =>
        set((state) => {
          state.activeSection = section;
        }),

      // Activity actions
      addActivity: (dayNumber, activity) =>
        set((state) => {
          if (state.currentItinerary) {
            const day = state.currentItinerary.days.find(d => d.day === dayNumber);
            if (day) {
              day.activities.push(activity);
            }
          }
        }),

      updateActivity: (dayNumber, activityId, updates) =>
        set((state) => {
          if (state.currentItinerary) {
            const day = state.currentItinerary.days.find(d => d.day === dayNumber);
            if (day) {
              const activity = day.activities.find(a => a.id === activityId);
              if (activity) {
                Object.assign(activity, updates);
              }
            }
          }
        }),

      removeActivity: (dayNumber, activityId) =>
        set((state) => {
          if (state.currentItinerary) {
            const day = state.currentItinerary.days.find(d => d.day === dayNumber);
            if (day) {
              const index = day.activities.findIndex(a => a.id === activityId);
              if (index > -1) {
                day.activities.splice(index, 1);
              }
            }
          }
        }),

      // Accommodation actions
      addAccommodation: (accommodation) =>
        set((state) => {
          if (state.currentItinerary) {
            // Add to the first day or create accommodations array
            const firstDay = state.currentItinerary.days[0];
            if (firstDay) {
              if (!firstDay.accommodation) {
                firstDay.accommodation = accommodation;
              }
            }
          }
        }),

      updateAccommodation: (accommodationId, updates) =>
        set((state) => {
          if (state.currentItinerary) {
            state.currentItinerary.days.forEach(day => {
              if (day.accommodation?.id === accommodationId) {
                Object.assign(day.accommodation, updates);
              }
            });
          }
        }),

      removeAccommodation: (accommodationId) =>
        set((state) => {
          if (state.currentItinerary) {
            state.currentItinerary.days.forEach(day => {
              if (day.accommodation?.id === accommodationId) {
                day.accommodation = undefined;
              }
            });
          }
        }),

      // Transportation actions
      addTransportation: (transportation) =>
        set((state) => {
          if (state.currentItinerary) {
            const firstDay = state.currentItinerary.days[0];
            if (firstDay) {
              if (!firstDay.transportation) {
                firstDay.transportation = [];
              }
              firstDay.transportation.push(transportation);
            }
          }
        }),

      updateTransportation: (transportationId, updates) =>
        set((state) => {
          if (state.currentItinerary) {
            state.currentItinerary.days.forEach(day => {
              if (day.transportation) {
                const transport = day.transportation.find(t => t.id === transportationId);
                if (transport) {
                  Object.assign(transport, updates);
                }
              }
            });
          }
        }),

      removeTransportation: (transportationId) =>
        set((state) => {
          if (state.currentItinerary) {
            state.currentItinerary.days.forEach(day => {
              if (day.transportation) {
                const index = day.transportation.findIndex(t => t.id === transportationId);
                if (index > -1) {
                  day.transportation.splice(index, 1);
                }
              }
            });
          }
        }),
    })),
    {
      name: 'trip-store',
      partialize: (state) => ({
        formData: state.formData,
        currentItinerary: state.currentItinerary,
        expandedDays: state.expandedDays,
        activeSection: state.activeSection,
      }),
    }
  )
);
