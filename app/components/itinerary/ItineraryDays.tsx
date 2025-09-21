'use client';

import { 
  ChevronDown, 
  Plus, 
  Clock, 
  MapPin, 
  Bed,
  Calendar,
  MoreHorizontal,
  Car,
  Train,
  Bus,
  Plane,
  Navigation
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { formatDateShort } from '@/utils/date';
import { ItineraryDay, Place, TransportationType } from '@/types/trip';
import { useTripStore } from '@/stores/tripStore';

interface ItineraryDaysProps {
  days: ItineraryDay[];
  className?: string;
}

export const ItineraryDays = ({ days, className = '' }: ItineraryDaysProps) => {
  const { expandedDays, toggleDay } = useTripStore();

  const getDayOfWeek = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getTransportationIcon = (type: TransportationType) => {
    switch (type) {
      case 'bus':
        return <Bus className="w-3 h-3" />;
      case 'train':
        return <Train className="w-3 h-3" />;
      case 'car':
      case 'taxi':
        return <Car className="w-3 h-3" />;
      case 'flight':
        return <Plane className="w-3 h-3" />;
      case 'walking':
        return <Navigation className="w-3 h-3" />;
      default:
        return <MapPin className="w-3 h-3" />;
    }
  };

  const getPlaceIcon = (place: Place) => {
    if (place.isStartingPoint || place.category === 'accommodation') {
      return <Bed className="w-4 h-4 text-blue-600" />;
    }
    return <MapPin className="w-4 h-4 text-indigo-600" />;
  };

  const getPlacesCount = (day: ItineraryDay) => {
    if (day.timeline) {
      return day.timeline.filter(item => item.type === 'place').length;
    }
    return day.activities?.length || 0;
  };

  const generateDaysList = () => {
    const daysList = [];
    const startDate = new Date('2024-10-01');
    
    for (let i = 0; i < 5; i++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + i);
      
      const dayData = days.find(day => day.day === i + 1) || {
        day: i + 1,
        date: currentDate.toISOString().split('T')[0],
        activities: []
      };

      daysList.push(dayData);
    }
    
    return daysList;
  };

  const daysList = generateDaysList();

  return (
    <div className={`bg-white ${className}`}>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Itinerary</h2>
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Edit dates
          </Button>
        </div>

        <Accordion type="multiple" value={expandedDays} onValueChange={(value) => {
          // Handle accordion value changes by toggling individual days
          const currentExpanded = new Set(expandedDays);
          const newExpanded = new Set(value);
          
          // Find which day was toggled
          for (const dayId of [...currentExpanded, ...newExpanded]) {
            if (currentExpanded.has(dayId) !== newExpanded.has(dayId)) {
              toggleDay(dayId);
            }
          }
        }}>
          {daysList.map((day) => {
            const dayId = `day-${day.day}`;
            const placesCount = getPlacesCount(day);
            const hasPlaces = placesCount > 0;
            
            return (
              <AccordionItem key={dayId} value={dayId} className="border-none">
                <Card className="mb-4">
                  <AccordionTrigger className="hover:no-underline p-0">
                    <div className="flex items-center justify-between w-full p-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                            hasPlaces 
                              ? 'bg-indigo-600 text-white' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {day.day}
                          </div>
                        </div>
                        
                        <div className="text-left">
                          <h3 className="font-medium text-gray-900">
                            {getDayOfWeek(day.date)}, {formatDateShort(day.date)}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {hasPlaces 
                              ? `${placesCount} ${placesCount === 1 ? 'place' : 'places'}`
                              : 'No places planned'
                            }
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        {hasPlaces && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            Planned
                          </Badge>
                        )}
                        <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-200" />
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent className="p-0">
                    <div className="px-4 pb-4">
                      {day.timeline && day.timeline.length > 0 ? (
                        <div className="relative">
                          {[...day.timeline]
                            .sort((a, b) => a.order - b.order)
                            .map((item, index) => {
                              const isLast = index === day.timeline!.length - 1;
                              
                              if (item.type === 'place' && item.place) {
                                return (
                                  <div key={item.id} className="relative">
                                    {/* Place Card */}
                                    <div className="flex items-start space-x-3 mb-4">
                                      <div className="flex flex-col items-center">
                                        <div className="flex-shrink-0 mt-1">
                                          {getPlaceIcon(item.place)}
                                        </div>
                                        {!isLast && (
                                          <div className="w-px h-8 bg-gray-200 mt-2"></div>
                                        )}
                                      </div>
                                      
                                      <Card className="flex-1 p-4 bg-white border border-gray-200 hover:shadow-sm transition-shadow">
                                        <div className="flex items-start justify-between">
                                          <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-gray-900 mb-1">
                                              {item.place.name}
                                            </h4>
                                            {item.place.description && (
                                              <p className="text-sm text-gray-600 mb-2">
                                                {item.place.description}
                                              </p>
                                            )}
                                            
                                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                                              {item.place.startTime && (
                                                <div className="flex items-center">
                                                  <Clock className="w-3 h-3 mr-1" />
                                                  <span>{item.place.startTime}</span>
                                                  {item.place.endTime && <span> - {item.place.endTime}</span>}
                                                </div>
                                              )}
                                              <div className="flex items-center">
                                                <MapPin className="w-3 h-3 mr-1" />
                                                <span>{item.place.location}</span>
                                              </div>
                                              {item.place.cost !== undefined && item.place.cost > 0 && (
                                                <span className="text-green-600 font-medium">
                                                  ${item.place.cost}
                                                </span>
                                              )}
                                            </div>
                                          </div>
                                          
                                          <Button variant="ghost" size="sm">
                                            <MoreHorizontal className="w-4 h-4" />
                                          </Button>
                                        </div>
                                      </Card>
                                    </div>
                                  </div>
                                );
                              }
                              
                              if (item.type === 'transportation' && item.transportation && !isLast) {
                                return (
                                  <div key={item.id} className="relative mb-4">
                                    {/* Transportation Line */}
                                    <div className="flex items-center space-x-3">
                                      <div className="flex flex-col items-center">
                                        <div className="w-px h-2 bg-gray-200"></div>
                                        <div className="w-6 h-6 bg-blue-50 border border-blue-200 rounded-full flex items-center justify-center">
                                          {getTransportationIcon(item.transportation.type)}
                                        </div>
                                        <div className="w-px h-2 bg-gray-200"></div>
                                      </div>
                                      
                                      <div className="flex-1 py-2">
                                        <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 inline-block">
                                          <span className="text-sm font-medium text-blue-800">
                                            {item.transportation.label || `${item.transportation.type} (${item.transportation.duration} mins)`}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              }
                              
                              return null;
                            })}
                        </div>
                      ) : hasPlaces ? (
                        // Fallback to activities if no timeline
                        <div className="space-y-3">
                          {day.activities?.map((activity) => (
                            <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                              <div className="flex-shrink-0 mt-1">
                                {activity.category === 'accommodation' ? (
                                  <Bed className="w-4 h-4 text-blue-600" />
                                ) : (
                                  <MapPin className="w-4 h-4 text-indigo-600" />
                                )}
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-gray-900 mb-1">
                                  {activity.name}
                                </h4>
                                {activity.description && (
                                  <p className="text-sm text-gray-600 mb-2">
                                    {activity.description}
                                  </p>
                                )}
                                
                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                  {activity.startTime && (
                                    <div className="flex items-center">
                                      <Clock className="w-3 h-3 mr-1" />
                                      <span>{activity.startTime}</span>
                                    </div>
                                  )}
                                  {activity.location && (
                                    <div className="flex items-center">
                                      <MapPin className="w-3 h-3 mr-1" />
                                      <span>{activity.location}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                              
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Plus className="w-6 h-6 text-gray-400" />
                          </div>
                          <h4 className="font-medium text-gray-900 mb-2">
                            No places planned
                          </h4>
                          <p className="text-sm text-gray-600 mb-4">
                            Add places to visit, restaurants, or activities for this day
                          </p>
                          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                            <Plus className="w-4 h-4 mr-2" />
                            Add place
                          </Button>
                        </div>
                      )}
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
};
