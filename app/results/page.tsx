'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Header } from '../components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import Link from 'next/link';

function ResultsContent() {
  const searchParams = useSearchParams();
  const destination = searchParams.get('destination') || '';
  const startDate = searchParams.get('startDate') || '';
  const endDate = searchParams.get('endDate') || '';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to planning
            </Button>
          </Link>
        </div>

        {/* Trip Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <MapPin className="w-6 h-6 mr-2 text-indigo-600" />
              {destination}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-6 text-gray-600">
              {startDate && (
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>
                    {new Date(startDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
              {endDate && startDate && (
                <span className="text-gray-400">to</span>
              )}
              {endDate && (
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>
                    {new Date(endDate).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Itinerary Placeholder */}
        <div className="space-y-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Your itinerary is being created
            </h2>
            <p className="text-gray-600 mb-6">
              We&apos;re working on creating the perfect itinerary for your trip to {destination}.
              This will be populated with your personalized travel plan.
            </p>
            <div className="flex justify-center space-x-4">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                View Sample Itinerary
              </Button>
              <Button variant="outline">
                Edit Trip Details
              </Button>
            </div>
          </div>

          {/* Placeholder for future itinerary content */}
          <div className="grid gap-6">
            {/* This will be replaced with actual itinerary components */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Day 1 - Arrival</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500">Itinerary content will be displayed here</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-indigo-600 animate-pulse" />
          </div>
          <p className="text-gray-600">Loading your trip results...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}
