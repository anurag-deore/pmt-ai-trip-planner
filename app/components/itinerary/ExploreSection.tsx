'use client';

import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useUIStore } from '@/stores/uiStore';


interface ExploreSectionProps {
  className?: string;
}

export const ExploreSection = ({ className = '' }: ExploreSectionProps) => {
  const { 
    exploreCarouselIndex, 
    setExploreCarouselIndex, 
    exploreSectionCollapsed, 
    toggleExploreSectionCollapsed 
  } = useUIStore();

  // Japan photos data
  const japanPhotos = [
    {
      id: 1,
      title: 'Mount Fuji',
      description: 'Iconic symbol of Japan with cherry blossoms in spring',
      image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&h=600&fit=crop',
      location: 'Honshu, Japan'
    },
    {
      id: 2,
      title: 'Tokyo Skyline',
      description: 'Modern metropolis with traditional temples',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
      location: 'Tokyo, Japan'
    },
    {
      id: 3,
      title: 'Kyoto Bamboo Forest',
      description: 'Serene bamboo groves in ancient Kyoto',
      image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&h=600&fit=crop',
      location: 'Kyoto, Japan'
    },
    {
      id: 4,
      title: 'Cherry Blossoms',
      description: 'Beautiful sakura season across Japan',
      image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&h=600&fit=crop',
      location: 'Various locations'
    },
    {
      id: 5,
      title: 'Traditional Temple',
      description: 'Historic temples showcasing Japanese architecture',
      image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&h=600&fit=crop',
      location: 'Kyoto, Japan'
    }
  ];

  const nextSlide = () => {
    setExploreCarouselIndex((exploreCarouselIndex + 1) % japanPhotos.length);
  };

  const prevSlide = () => {
    setExploreCarouselIndex((exploreCarouselIndex - 1 + japanPhotos.length) % japanPhotos.length);
  };

  return (
    <div className={`bg-white ${className}`}>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Explore Japan</h2>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={toggleExploreSectionCollapsed}
            className="text-indigo-600 border-indigo-200 hover:bg-indigo-50"
          >
            {exploreSectionCollapsed ? (
              <>
                <ChevronDown className="w-4 h-4 mr-1" />
                Expand
              </>
            ) : (
              <>
                <ChevronUp className="w-4 h-4 mr-1" />
                Collapse
              </>
            )}
          </Button>
        </div>

        {!exploreSectionCollapsed && (
          <div className="relative">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${exploreCarouselIndex * 100}%)` }}
              >
                {japanPhotos.map((photo) => (
                  <div key={photo.id} className="w-full flex-shrink-0 px-2">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <div className="aspect-video bg-gray-200 relative">
                          <img 
                            src={photo.image} 
                            alt={photo.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20"></div>
                        </div>
                      </div>
                      
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-xs text-indigo-600 font-medium">
                            {photo.location}
                          </span>
                        </div>
                        
                        <h3 className="font-medium text-gray-900 mb-1 line-clamp-1">
                          {photo.title}
                        </h3>
                        
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {photo.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
              disabled={exploreCarouselIndex === 0}
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
              disabled={exploreCarouselIndex === japanPhotos.length - 1}
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {japanPhotos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setExploreCarouselIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === exploreCarouselIndex ? 'bg-indigo-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
