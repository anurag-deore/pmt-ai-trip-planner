import { useTripStore } from '@/stores/tripStore';
import { useBudgetStore } from '@/stores/budgetStore';
import { usePlacesStore } from '@/stores/placesStore';
import { useUIStore } from '@/stores/uiStore';
import { Activity, Accommodation, Transportation } from '@/types/trip';

// Trip management actions
export const createNewTrip = async (formData: { destination: string; startDate?: string; endDate?: string }) => {
  const { setSubmitting, setCurrentItinerary, resetForm } = useTripStore.getState();
  const { addNotification } = useUIStore.getState();
  
  setSubmitting(true);
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create mock itinerary
    const newItinerary = {
      id: `trip-${Date.now()}`,
      destination: formData.destination,
      startDate: formData.startDate || new Date().toISOString().split('T')[0],
      endDate: formData.endDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      days: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setCurrentItinerary(newItinerary);
    resetForm();
    
    addNotification({
      type: 'success',
      message: `Trip to ${formData.destination} created successfully!`,
    });
    
    return newItinerary.id;
  } catch (error) {
    addNotification({
      type: 'error',
      message: 'Failed to create trip. Please try again.',
    });
    throw error;
  } finally {
    setSubmitting(false);
  }
};

// Activity management actions
export const addActivityToDay = (dayNumber: number, activityData: Partial<Activity>) => {
  const { addActivity } = useTripStore.getState();
  const { addNotification } = useUIStore.getState();
  
  const newActivity: Activity = {
    id: `activity-${Date.now()}`,
    name: activityData.name || 'New Activity',
    location: activityData.location || '',
    category: activityData.category || 'sightseeing',
    cost: activityData.cost || 0,
    ...activityData,
  };
  
  addActivity(dayNumber, newActivity);
  
  addNotification({
    type: 'success',
    message: `Activity "${newActivity.name}" added to day ${dayNumber}`,
  });
};

// Budget management actions
export const addExpenseToTrip = (expenseData: {
  name: string;
  amount: number;
  category: string;
  description?: string;
}) => {
  const { addExpense } = useBudgetStore.getState();
  const { addNotification } = useUIStore.getState();
  
  const newExpense = {
    id: `expense-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    ...expenseData,
  };
  
  addExpense(newExpense);
  
  addNotification({
    type: 'success',
    message: `Expense "${newExpense.name}" added successfully`,
  });
};

// Place management actions
export const addPlaceToCategory = (categoryId: string, placeData: {
  name: string;
  location: string;
  description?: string;
  rating?: number;
}) => {
  const { addPlace } = usePlacesStore.getState();
  const { addNotification } = useUIStore.getState();
  
  const newPlace = {
    id: `place-${Date.now()}`,
    saved: false,
    category: categoryId,
    imageUrl: '/api/placeholder/80/80',
    ...placeData,
  };
  
  addPlace(categoryId, newPlace);
  
  addNotification({
    type: 'success',
    message: `"${newPlace.name}" added to places`,
  });
};

// Accommodation management actions
export const addAccommodationToTrip = (accommodationData: Partial<Accommodation>) => {
  const { addAccommodation } = useTripStore.getState();
  const { addNotification } = useUIStore.getState();
  
  const newAccommodation: Accommodation = {
    id: `accommodation-${Date.now()}`,
    name: accommodationData.name || 'New Accommodation',
    type: accommodationData.type || 'hotel',
    location: accommodationData.location || '',
    checkIn: accommodationData.checkIn || '',
    checkOut: accommodationData.checkOut || '',
    cost: accommodationData.cost || 0,
    ...accommodationData,
  };
  
  addAccommodation(newAccommodation);
  
  addNotification({
    type: 'success',
    message: `Accommodation "${newAccommodation.name}" added`,
  });
};

// Transportation management actions
export const addTransportationToTrip = (transportationData: Partial<Transportation>) => {
  const { addTransportation } = useTripStore.getState();
  const { addNotification } = useUIStore.getState();
  
  const newTransportation: Transportation = {
    id: `transport-${Date.now()}`,
    type: transportationData.type || 'flight',
    from: transportationData.from || '',
    to: transportationData.to || '',
    cost: transportationData.cost || 0,
    ...transportationData,
  };
  
  addTransportation(newTransportation);
  
  addNotification({
    type: 'success',
    message: `${newTransportation.type} from ${newTransportation.from} to ${newTransportation.to} added`,
  });
};
