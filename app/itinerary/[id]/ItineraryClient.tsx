'use client';

import { useEffect } from 'react';
import { SimpleHeader } from '../../components/layout/SimpleHeader';
import { Sidebar } from '../../components/itinerary/Sidebar';
import { HeroSection } from '../../components/itinerary/HeroSection';
import { ExploreSection } from '../../components/itinerary/ExploreSection';
import { ItineraryDays } from '../../components/itinerary/ItineraryDays';
import { BudgetingSection } from '../../components/itinerary/BudgetingSection';
import { getMockItineraryData } from '@/lib/api/mockData';
import { useTripStore } from '@/stores/tripStore';
import { useUIStore } from '@/stores/uiStore';
import { Notifications } from '../../components/ui/Notifications';

interface ItineraryClientProps {
  id: string;
}

export function ItineraryClient({ id }: ItineraryClientProps) {
  const { currentItinerary, isLoading, setCurrentItinerary, setLoading } = useTripStore();
  const { setLoadingState } = useUIStore();

  useEffect(() => {
    const fetchItinerary = async () => {
      setLoading(true);
      setLoadingState('itinerary', true);
      
      try {
        const data = await getMockItineraryData(id);
        setCurrentItinerary(data);
      } catch (error) {
        console.error('Error fetching itinerary:', error);
      } finally {
        setLoading(false);
        setLoadingState('itinerary', false);
      }
    };

    if (id) {
      fetchItinerary();
    }
  }, [id, setCurrentItinerary, setLoading, setLoadingState]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SimpleHeader />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your itinerary...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!currentItinerary) {
    return (
      <div className="min-h-screen bg-gray-50">
        <SimpleHeader />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Itinerary not found
            </h2>
            <p className="text-gray-600">
              The itinerary you&apos;re looking for doesn&apos;t exist.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SimpleHeader />
      
      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar */}
        <div className="w-80 flex-shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl">
            {/* Hero Section */}
            <HeroSection
              destination={currentItinerary.destination}
              startDate={currentItinerary.startDate}
              endDate={currentItinerary.endDate}
            />

            {/* Explore Section */}
            <ExploreSection />

            {/* Itinerary Days */}
            <ItineraryDays days={currentItinerary.days} />

            {/* Budgeting Section */}
            <BudgetingSection />
          </div>
        </div>
      </div>
      
      {/* Notifications */}
      <Notifications />
    </div>
  );
}
