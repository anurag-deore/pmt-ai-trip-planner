'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Users, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useTripStore } from '@/stores/tripStore';
import { validateTripForm } from '@/utils/validation';

export const TripPlanningForm = () => {
  const router = useRouter();
  const { 
    formData, 
    formErrors, 
    isSubmitting, 
    updateFormField, 
    setFormErrors, 
    setSubmitting, 
    resetForm 
  } = useTripStore();
  const [showTripmates, setShowTripmates] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const validation = validateTripForm(formData);
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to itinerary page with a mock ID
      const itineraryId = 'japan-tokyo-kyoto';
      router.push(`/itinerary/${itineraryId}`);
      
      // Reset form after successful submission
      resetForm();
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormErrors({ destination: 'Failed to create trip. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Plan a new trip
              </h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Destination Input */}
              <div className="space-y-2">
                <Label htmlFor="destination" className="text-gray-700 font-medium">
                  Where to?
                </Label>
                <Input
                  id="destination"
                  type="text"
                  placeholder="e.g. Paris, Hawaii, Japan"
                  value={formData.destination}
                  onChange={(e) => updateFormField('destination', e.target.value)}
                  className={formErrors.destination ? 'border-red-500' : ''}
                />
                {formErrors.destination && (
                  <p className="text-sm text-red-500">{formErrors.destination}</p>
                )}
              </div>

              {/* Date Inputs */}
              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">
                  Dates (optional)
                </Label>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        type="date"
                        placeholder="Start date"
                        value={formData.startDate}
                        onChange={(e) => updateFormField('startDate', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        type="date"
                        placeholder="End date"
                        value={formData.endDate}
                        onChange={(e) => updateFormField('endDate', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>
                {formErrors.endDate && (
                  <p className="text-sm text-red-500">{formErrors.endDate}</p>
                )}
              </div>

              {/* Tripmates and Friends */}
              <div className="flex items-center justify-between text-sm">
                <button
                  type="button"
                  onClick={() => setShowTripmates(!showTripmates)}
                  className="text-gray-700 hover:text-gray-900 transition-colors flex items-center"
                >
                  + Invite tripmates
                </button>
                <button
                  type="button"
                  className="text-gray-700 hover:text-gray-900 transition-colors flex items-center"
                >
                  <Users className="w-4 h-4 mr-1" />
                  Friends
                  <ChevronDown className="w-3 h-3 ml-1" />
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-lg font-medium"
              >
                {isSubmitting ? 'Planning...' : 'Start planning'}
              </Button>

              {/* Alternative Action */}
              <div className="text-center">
                <button
                  type="button"
                  className="text-gray-700 hover:text-gray-900 transition-colors text-sm"
                >
                  Or write a new guide
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
