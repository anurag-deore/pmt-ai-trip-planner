'use client';

import Link from 'next/link';
import { Search, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Header = () => {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center -ml-2">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <span className="text-xl font-bold text-gray-900">PlanMyTrip</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/guides" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Travel guides
            </Link>
            <Link 
              href="/hotels" 
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              Hotels
            </Link>
          </nav>

          {/* Search and Auth */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Explore by destination"
                className="pl-10 w-64"
              />
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="text-gray-700">
                <LogIn className="w-4 h-4 mr-2" />
                Log in
              </Button>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Sign up
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
