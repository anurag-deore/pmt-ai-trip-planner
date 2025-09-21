'use client';

import { Plus, Bed, Plane, Car, Calendar, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface ReservationsSectionProps {
  className?: string;
}

export const ReservationsSection = ({ className = '' }: ReservationsSectionProps) => {
  const accommodations = [
    {
      id: '1',
      type: 'Add accommodation',
      isPlaceholder: true
    }
  ];

  const reservationStats = [
    { icon: Bed, label: 'Accommodation', count: 0, color: 'text-blue-600' },
    { icon: Plane, label: 'Flights', count: 0, color: 'text-green-600' },
    { icon: Car, label: 'Transport', count: 0, color: 'text-purple-600' },
  ];

  return (
    <div className={`bg-white border-b ${className}`}>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Reservations and Accommodations
          </h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add booking
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {reservationStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-dashed border-2">
                <CardContent className="p-4 text-center">
                  <Icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {stat.count}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Accommodations */}
        <div className="space-y-4">
          <h3 className="font-medium text-gray-900">Accommodations</h3>
          
          {accommodations.map((accommodation) => (
            <Card key={accommodation.id} className="border-dashed border-2 hover:border-solid hover:border-indigo-200 transition-colors cursor-pointer">
              <CardContent className="p-6">
                {accommodation.isPlaceholder ? (
                  <div className="text-center">
                    <Bed className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                    <h4 className="font-medium text-gray-900 mb-2">
                      Add accommodation
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Find and book places to stay for your trip
                    </p>
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                      <Plus className="w-4 h-4 mr-2" />
                      Add accommodation
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Bed className="w-5 h-5 text-gray-400 mr-2" />
                        <h4 className="font-medium text-gray-900">Hotel Name</h4>
                        <Badge variant="secondary" className="ml-2">Hotel</Badge>
                      </div>
                      
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>Location</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Check-in - Check-out</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-2" />
                          <span>Guests</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-semibold text-gray-900">€0</div>
                      <div className="text-sm text-gray-600">per night</div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Separator className="my-6" />

        {/* Quick Add Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="justify-start">
            <Plane className="w-4 h-4 mr-2" />
            Add flight
          </Button>
          <Button variant="outline" className="justify-start">
            <Car className="w-4 h-4 mr-2" />
            Add transport
          </Button>
        </div>
      </div>
    </div>
  );
};
