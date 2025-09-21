'use client';

import { Plus, Heart, Star, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { usePlacesStore } from '@/stores/placesStore';


interface PlacesToVisitProps {
  className?: string;
}

export const PlacesToVisit = ({ className = '' }: PlacesToVisitProps) => {
  const { 
    categories, 
    expandedCategories, 
    toggleCategoryExpanded, 
    toggleSaved 
  } = usePlacesStore();

  return (
    <div className={`bg-white border-b ${className}`}>
      <div className="px-6 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Places to visit</h2>
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add place
          </Button>
        </div>

        <div className="space-y-4">
          {categories.map((category) => {
            const isExpanded = expandedCategories.includes(category.id);
            
            return (
              <Card key={category.id}>
                <div
                  className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
                  onClick={() => toggleCategoryExpanded(category.id)}
                >
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-gray-400 mr-3" />
                    <h3 className="font-medium text-gray-900">{category.name}</h3>
                    <Badge variant="secondary" className="ml-2">
                      {category.places.length}
                    </Badge>
                  </div>
                  
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </div>

                {isExpanded && (
                  <CardContent className="pt-0 pb-4">
                    <div className="space-y-3">
                      {category.places.map((place) => (
                        <div
                          key={place.id}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50"
                        >
                          {/* Place Image */}
                          <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                              <span className="text-white text-xs font-medium text-center px-1">
                                {place.name.split(' ')[0]}
                              </span>
                            </div>
                          </div>

                          {/* Place Info */}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-gray-900 truncate">
                              {place.name}
                            </h4>
                            <p className="text-sm text-gray-600 truncate">
                              {place.location}
                            </p>
                            {place.rating && (
                              <div className="flex items-center mt-1">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400 mr-1" />
                                <span className="text-xs text-gray-600">{place.rating}</span>
                              </div>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSaved(place.id);
                              }}
                              className="p-1 hover:bg-gray-200 rounded"
                            >
                              <Heart
                                className={`w-4 h-4 ${
                                  place.saved
                                    ? 'fill-red-500 text-red-500'
                                    : 'text-gray-400'
                                }`}
                              />
                            </button>
                            
                            <Button variant="outline" size="sm">
                              Add to day
                            </Button>
                          </div>
                        </div>
                      ))}
                      
                      {/* Add New Place Button */}
                      <button className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-center">
                        <Plus className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                        <span className="text-sm text-gray-600">Add a place to {category.name.toLowerCase()}</span>
                      </button>
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
