'use client';

import { useState } from 'react';
import { Calendar, Users, Share, MoreHorizontal, Map } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/utils/date';
import { MapOverlay } from './MapOverlay';

interface HeroSectionProps {
  destination: string;
  startDate: string;
  endDate: string;
  className?: string;
}

export const HeroSection = ({ 
  destination, 
  startDate, 
  endDate, 
  className = '' 
}: HeroSectionProps) => {
  const [isMapOpen, setIsMapOpen] = useState(false);

  const getDuration = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className={`bg-white border-b ${className}`}>
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900">
                Trip to {destination}
              </h1>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {getDuration()} days
              </Badge>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>
                  {formatDate(startDate)} - {formatDate(endDate)}
                </span>
              </div>
              
              <div className="flex items-center">
                <Users className="w-4 h-4 mr-2" />
                <span>1 traveler</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setIsMapOpen(true)}
            >
              <Map className="w-4 h-4 mr-2" />
              Show on map
            </Button>
            
            <Button variant="outline" size="sm">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
            
            <Button variant="outline" size="sm">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      
      <MapOverlay 
        isOpen={isMapOpen} 
        onClose={() => setIsMapOpen(false)} 
      />
    </div>
  );
};
